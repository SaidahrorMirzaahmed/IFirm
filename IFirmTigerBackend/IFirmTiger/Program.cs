using IFirmTiger.Data;
using Microsoft.EntityFrameworkCore;
using Yarp.ReverseProxy;
using Yarp.ReverseProxy.Transforms;
using Microsoft.Extensions.Primitives;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
    {
        Title = "IFirmTiger API",
        Version = "v1",
        Description = "API for managing orders with pagination"
    });
});

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowViteDevServer", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

var expySettings = builder.Configuration.GetSection("ExpyProxy");

var expyApiUrl = expySettings.GetValue<string>("ApiUrl");
var expyAgentPath = expySettings.GetValue<string>("AgentPath");
var expyApiKey = expySettings.GetValue<string>("ApiKey");
var expyWorkspaceId = expySettings.GetValue<string>("WorkspaceId");
var expyUserId = expySettings.GetValue<string>("UserId");
var expyCookie = expySettings.GetValue<string>("Cookie");
var expyCsrfToken = expySettings.GetValue<string>("CsrfToken");

builder.Services
    .AddReverseProxy()
    .LoadFromConfig(builder.Configuration.GetSection("ReverseProxy"))
    .AddTransforms(builderContext =>
    {
        builderContext.AddRequestTransform(async transformContext =>
        {
            if (transformContext.HttpContext.Request.Path.StartsWithSegments("/expy-api-proxy"))
            {
                var originalPath = transformContext.Path.Value ?? string.Empty;
                
                if (!originalPath.StartsWith(expyAgentPath) && !originalPath.StartsWith("/agent/"))
                {
                    transformContext.Path = expyAgentPath + originalPath;
                }

                void SetHeader(string name, string? value)
                {
                    transformContext.ProxyRequest.Headers.Remove(name);
                    if (!string.IsNullOrEmpty(value))
                        transformContext.ProxyRequest.Headers.TryAddWithoutValidation(name, value);
                }

                SetHeader("x-agnt-user-id", expyUserId);
                SetHeader("x-authentication", $"api-key {expyApiKey}");
                SetHeader("x-workspace-id", expyWorkspaceId);
                //SetHeader("Cookie", expyCookie);
                //SetHeader("X-Csrf-Token", expyCsrfToken);

                if (string.IsNullOrEmpty(transformContext.HttpContext.Request.ContentType))
                {
                    SetHeader("content-type", "application/json");
                }
                
                if (!transformContext.HttpContext.Request.Headers.ContainsKey("Accept"))
                {
                    SetHeader("accept", "application/json");
                }

                await Task.CompletedTask;
            }
        });
    });

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "IFirmTiger API v1");
        c.RoutePrefix = string.Empty;
    });
}

app.UseHttpsRedirection();
app.UseCors("AllowViteDevServer");
app.UseAuthorization();
app.MapControllers();
app.MapReverseProxy();

app.Run();
