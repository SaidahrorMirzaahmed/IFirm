# Expy Experience Integration Guide

This document describes how the Expy Experience chat has been integrated into the IFirmTiger application.

## Overview

The application now features an AI-powered chat assistant that can help users with order-related queries. The integration consists of:

1. **Backend Proxy** (Already configured in `IFirmTigerBackend/IFirmTiger/Program.cs`)
2. **Frontend Chat Component** (New in `IFirmTigerFrontEnd/src/components/ExpyChat.ts`)
3. **Split Layout UI** (Orders table + Chat sidebar)

## Architecture

```
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐
│  Frontend Chat  │─────▶│  Backend Proxy   │─────▶│  Expy Agent     │
│  Component      │      │  /expy-api-proxy │      │  (AWS Lambda)   │
└─────────────────┘      └──────────────────┘      └─────────────────┘
```

The backend proxy handles:
- Secret API key management
- Adding required headers (`x-authentication`, `x-workspace-id`, `x-agnt-user-id`)
- Path transformation
- CORS handling

## Files Modified/Created

### Backend (No changes needed - already configured!)
- ✅ `Program.cs` - YARP reverse proxy configured
- ✅ `appsettings.json` - Expy configuration present

### Frontend (New files)
- ✅ `src/config.ts` - Configuration management
- ✅ `src/components/ExpyChat.ts` - Chat component wrapper
- ✅ `src/main.ts` - Updated to include chat
- ✅ `src/style.css` - Added chat layout styles
- ✅ `index.html` - Updated title

### Frontend (Modified files)
- ✅ `src/services/api.ts` - Now uses config for API URL

## Configuration

### Environment Variables

You can configure the backend URL using environment variables:

```bash
# .env or .env.local
VITE_API_BASE_URL=https://localhost:7117
```

If not set, it defaults to `https://localhost:7117`.

### Backend Configuration

The backend proxy settings are in `appsettings.json`:

```json
{
  "ExpyProxy": {
    "ApiUrl": "https://wskbvmhrpkewlwlu7fqydtq6a40sungu.lambda-url.us-east-1.on.aws",
    "AgentPath": "/agent/a-ifirm-fab-expy-chat-agent",
    "ApiKey": "YOUR_API_KEY",
    "WorkspaceId": "iifirm-poc-tiger",
    "UserId": "test"
  }
}
```

## How to Run

### Development

1. **Start the Backend:**
```bash
cd IFirmTigerBackend/IFirmTiger
dotnet run
```

2. **Start the Frontend:**
```bash
cd IFirmTigerFrontEnd
npm install  # if you haven't already
npm run dev
```

3. Open your browser to `http://localhost:5173`

### Production

1. Build the frontend:
```bash
cd IFirmTigerFrontEnd
npm run build
```

2. Set the production API URL:
```bash
export VITE_API_BASE_URL=https://your-production-api.com
```

3. Deploy the backend and frontend to your hosting provider.

## Features

### Chat Component Features
- ✅ AI-powered chat assistant
- ✅ Streaming responses
- ✅ Custom theming (matches your app's color scheme)
- ✅ Error handling with retry mechanism
- ✅ Responsive design (split view on desktop, stacked on mobile)

### UI Layout
- **Desktop (>1200px)**: Split view with orders table on left, chat on right
- **Mobile (<1200px)**: Stacked layout with orders on top, chat below

## Customization

### Chat Configuration

The `ExpyChat` constructor requires this structure:

```typescript
new ExpyChat({
  proxy: {
    baseUrl: string  // Backend proxy URL
  },
  agent: {
    persistenceType: PersistenceType,  // BROWSER, NONE, or SERVER
    source: string,                     // Unique source identifier
    expyId: string,                     // Unique experience identifier
  },
  chat: {
    // ChatProps configuration (see SDK docs)
  }
})
```

Our implementation uses:
- `persistenceType: PersistenceType.BROWSER` - Conversations saved in browser
- `source: 'ifirm-orders'` - Identifies this chat instance
- `expyId: 'ifirm-chat'` - Experience identifier

## API Endpoints

### Backend Proxy
- **Endpoint:** `/expy-api-proxy/{**catch-all}`
- **Method:** All methods proxied
- **Headers:** Automatically injected by backend

### Orders API (existing)
- **Endpoint:** `/api/Orders`
- **Method:** GET
- **Query Params:** `page`, `pageSize`, `searchTerm`

## Troubleshooting

### Chat not loading
1. Check browser console for errors
2. Verify backend is running on `https://localhost:7117`
3. Check CORS settings in `Program.cs`
4. Verify Expy proxy configuration in `appsettings.json`

### Backend proxy errors
1. Check API key in `appsettings.json`
2. Verify the agent path is correct
3. Check network connectivity to AWS Lambda

### CORS issues
The backend is configured to allow requests from `http://localhost:5173`. If using a different port, update the CORS policy in `Program.cs`:

```csharp
policy.WithOrigins("http://localhost:YOUR_PORT")
```

## Security Notes

⚠️ **IMPORTANT:**
- Never expose the Expy API key in the frontend
- Always use the backend proxy
- The proxy adds the authentication headers server-side
- In production, update CORS to allow only your production domain

## Additional Resources

- [FAB Expy SDK Documentation](https://www.npmjs.com/package/@wk/fab-expy-sdk)
- [YARP Reverse Proxy Documentation](https://microsoft.github.io/reverse-proxy/)
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)

## Support

For issues or questions:
1. Check the browser console for errors
2. Review the backend logs
3. Verify all configuration settings
4. Check this integration guide

Happy chatting! 🤖

