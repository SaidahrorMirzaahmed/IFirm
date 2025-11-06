# Expy Integration Verification Steps

## Pre-Flight Checklist

Before running the application, verify these items:

### Backend Configuration ✓

1. **Check `appsettings.json` has Expy settings:**
```bash
cd IFirmTigerBackend/IFirmTiger
cat appsettings.json | grep -A 6 "ExpyProxy"
```

Expected output should show:
- `ApiUrl`
- `AgentPath`
- `ApiKey`
- `WorkspaceId`
- `UserId`

2. **Verify YARP configuration:**
Check that `ReverseProxy` section exists in `appsettings.json` with `/expy-api-proxy` route.

3. **Check Program.cs:**
Verify YARP is configured with transforms for Expy headers.

### Frontend Configuration ✓

1. **Verify SDK is installed:**
```bash
cd IFirmTigerFrontEnd
npm list @wk/fab-expy-sdk
```

If not installed:
```bash
npm install @wk/fab-expy-sdk
```

2. **Check configuration files exist:**
```bash
ls -la src/config.ts
ls -la src/components/ExpyChat.ts
```

## Running the Application

### Step 1: Start Backend

```bash
cd IFirmTigerBackend/IFirmTiger
dotnet run
```

**Expected output:**
```
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: https://localhost:7117
      ...
```

**Verify backend is running:**
```bash
curl -k https://localhost:7117/api/Orders?page=1&pageSize=5
```

### Step 2: Start Frontend

```bash
cd IFirmTigerFrontEnd
npm run dev
```

**Expected output:**
```
  VITE v7.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 3: Open Browser

Navigate to: `http://localhost:5173`

## Visual Verification

### What You Should See:

1. **Page Layout:**
   - Left side: Orders table with data
   - Right side: Chat interface with "🤖 AI Assistant" header

2. **Orders Section:**
   - Header with "📦 Orders Management"
   - Table with order data
   - Pagination controls at bottom
   - Status badges with colors

3. **Chat Section:**
   - Header: "🤖 AI Assistant"
   - Subtext: "Ask questions about orders, get insights, and more"
   - Chat interface (ExpyChat component)
   - Input field at bottom

## Functional Testing

### Test 1: Orders Table
- [ ] Data loads successfully
- [ ] Pagination works (Next/Previous buttons)
- [ ] No console errors related to orders
- [ ] Hover effects work on table rows

### Test 2: Chat Interface
- [ ] Chat component renders
- [ ] Can type in the input field
- [ ] Can send a message
- [ ] Receives a response from the agent
- [ ] Streaming works (text appears gradually)

### Test 3: Responsive Design
- [ ] Resize browser to < 1200px width
- [ ] Layout switches to stacked (orders on top, chat below)
- [ ] Both sections remain functional

## Troubleshooting

### Issue: "Failed to load chat" error

**Possible Causes:**
1. Backend not running
2. CORS issue
3. Expy proxy misconfigured
4. Invalid API credentials

**Debug Steps:**

1. **Check browser console:**
```javascript
// Open DevTools (F12), check Console tab
// Look for errors related to "expy-api-proxy" or fetch
```

2. **Verify backend proxy is accessible:**
```bash
curl -k https://localhost:7117/expy-api-proxy/
```

3. **Check network tab:**
   - Open DevTools → Network tab
   - Send a chat message
   - Look for request to `/expy-api-proxy/`
   - Check response status (should be 200 or streaming)

4. **Verify CORS headers:**
   - In Network tab, check response headers
   - Should include `access-control-allow-origin: http://localhost:5173`

### Issue: Orders table not loading

**Debug Steps:**

1. **Check backend API:**
```bash
curl -k https://localhost:7117/api/Orders
```

2. **Check browser console for errors**

3. **Verify config.ts is using correct URL:**
```typescript
// Should be:
apiBaseUrl: 'https://localhost:7117'
```

### Issue: Chat shows but doesn't respond

**Possible Causes:**
1. Invalid Expy API key
2. Agent path incorrect
3. Network issues to AWS Lambda

**Debug Steps:**

1. **Check backend logs** for errors related to Expy proxy

2. **Verify Expy credentials** in `appsettings.json`

3. **Test agent directly** (if you have the credentials):
```bash
curl -X POST \
  https://wskbvmhrpkewlwlu7fqydtq6a40sungu.lambda-url.us-east-1.on.aws/agent/a-ifirm-fab-expy-chat-agent \
  -H "x-authentication: api-key YOUR_API_KEY" \
  -H "x-workspace-id: iifirm-poc-tiger" \
  -H "x-agnt-user-id: test" \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello"}'
```

## Console Checks

### Expected Console Output (Frontend)

```
Initializing Expy Chat with proxy: https://localhost:7117/expy-api-proxy
Expy Chat initialized successfully
```

### Expected Console Output (Backend)

No errors. Look for:
```
info: Microsoft.AspNetCore.Hosting.Diagnostics[1]
      Request starting ...
info: Microsoft.AspNetCore.Routing.EndpointMiddleware[0]
      Executing endpoint '...'
```

## SDK-Specific Notes

### ExpyChat SDK API

The integration uses these SDK features:

```typescript
new ExpyChat({
  apiUrl: string,          // Backend proxy URL
  containerId: string,     // HTML element ID
  theme?: {                // Optional theme customization
    primaryColor: string,
    backgroundColor: string,
    textColor: string,
  },
  streaming?: boolean,     // Enable streaming responses
  placeholder?: string,    // Input placeholder
  welcomeMessage?: string, // Initial greeting
})
```

**Note:** If the SDK API differs from the above, you may need to adjust `src/components/ExpyChat.ts` based on the official documentation.

### Common SDK Issues

1. **Container ID not found:**
   - Ensure `#chat-container` exists in DOM before calling `new ExpyChat()`
   - Our code already handles this by setting innerHTML first

2. **API URL format:**
   - Must be full URL: `https://localhost:7117/expy-api-proxy`
   - No trailing slash (or check SDK docs if needed)

3. **Theme not applying:**
   - Check if SDK supports theme object
   - May need different format based on SDK version

## Testing Matrix

| Test Case | Expected Result | Status |
|-----------|----------------|--------|
| Backend starts | No errors, listening on 7117 | ⬜ |
| Frontend starts | No errors, running on 5173 | ⬜ |
| Orders load | Table shows data | ⬜ |
| Chat renders | Chat UI visible on right | ⬜ |
| Send message | Response received | ⬜ |
| Pagination | Next/Prev work | ⬜ |
| Responsive | Layout adapts < 1200px | ⬜ |
| No console errors | Clean console | ⬜ |

## Success Criteria

✅ **Integration is successful when:**
1. Both backend and frontend start without errors
2. Orders table displays data correctly
3. Chat interface is visible and accessible
4. Messages can be sent to the chat
5. Responses are received from the agent
6. No CORS or network errors in console
7. Responsive design works on different screen sizes

## Additional Resources

- **Integration Guide:** See `INTEGRATION_GUIDE.md` for detailed information
- **Summary:** See `INTEGRATION_SUMMARY.md` for architecture overview
- **README:** Updated `README.md` with new features

## Support Contacts

If issues persist:
1. Check all documentation files
2. Review browser console and backend logs
3. Verify all configuration settings match
4. Check Expy SDK documentation for version-specific changes

---

**Last Updated:** Integration completed
**Status:** Ready for testing ✅

