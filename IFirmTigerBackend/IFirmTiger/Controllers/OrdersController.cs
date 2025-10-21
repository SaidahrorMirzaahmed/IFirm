using IFirmTiger.Data;
using IFirmTiger.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace IFirmTiger.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public OrdersController(ApplicationDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Gets a paginated list of orders
    /// </summary>
    /// <param name="page">Page number (default: 1)</param>
    /// <param name="pageSize">Number of items per page (default: 10, max: 100)</param>
    /// <param name="searchTerm">Optional search term to filter by ShipName, ShipCity, ShipCountry, or CustomerID</param>
    /// <returns>A paginated result containing orders</returns>
    [HttpGet]
    public async Task<ActionResult<PagedResult<Order>>> GetOrders(
        [FromQuery] int page = 1, 
        [FromQuery] int pageSize = 10,
        [FromQuery] string? searchTerm = null)
    {
        if (page < 1) page = 1;
        if (pageSize < 1 || pageSize > 100) pageSize = 10;

        var query = _context.Orders.AsQueryable();

        // Apply search filter if provided
        if (!string.IsNullOrEmpty(searchTerm))
        {
            query = query.Where(o => 
                o.ShipName!.Contains(searchTerm) ||
                o.ShipCity!.Contains(searchTerm) ||
                o.ShipCountry!.Contains(searchTerm) ||
                o.CustomerID!.Contains(searchTerm));
        }

        var totalCount = await query.CountAsync();
        var totalPages = (int)Math.Ceiling((double)totalCount / pageSize);

        var orders = await query
            .OrderBy(o => o.OrderID)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        var result = new PagedResult<Order>
        {
            Data = orders,
            Page = page,
            PageSize = pageSize,
            TotalCount = totalCount,
            TotalPages = totalPages,
            HasNextPage = page < totalPages,
            HasPreviousPage = page > 1
        };

        return Ok(result);
    }

    /// <summary>
    /// Gets a specific order by ID
    /// </summary>
    /// <param name="id">The order ID</param>
    /// <returns>The order if found, otherwise 404 Not Found</returns>
    [HttpGet("{id}")]
    public async Task<ActionResult<Order>> GetOrder(int id)
    {
        var order = await _context.Orders.FindAsync(id);

        if (order == null)
        {
            return NotFound();
        }

        return Ok(order);
    }
}

/// <summary>
/// Represents a paginated result
/// </summary>
/// <typeparam name="T">The type of data being paginated</typeparam>
public class PagedResult<T>
{
    /// <summary>
    /// The data items for the current page
    /// </summary>
    public List<T> Data { get; set; } = new();
    
    /// <summary>
    /// Current page number
    /// </summary>
    public int Page { get; set; }
    
    /// <summary>
    /// Number of items per page
    /// </summary>
    public int PageSize { get; set; }
    
    /// <summary>
    /// Total number of items across all pages
    /// </summary>
    public int TotalCount { get; set; }
    
    /// <summary>
    /// Total number of pages
    /// </summary>
    public int TotalPages { get; set; }
    
    /// <summary>
    /// Indicates if there is a next page
    /// </summary>
    public bool HasNextPage { get; set; }
    
    /// <summary>
    /// Indicates if there is a previous page
    /// </summary>
    public bool HasPreviousPage { get; set; }
}
