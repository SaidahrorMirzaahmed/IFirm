# Troubleshooting: getItemAnnotations Query Error

## Error Message
```
Query data cannot be undefined. Please make sure to return a value other than undefined from your query function. 
Affected query key: ["getItemAnnotations","ea9d2651-badb-490c-9882-35166a99e885"]
```

## What This Means
The Expy SDK is trying to fetch annotation data (likely for a QA/document annotation feature), but the backend is returning `undefined` instead of valid data.

## Possible Causes

### 1. Agent Configuration Mismatch
The `expyId` and `source` might not match what your agent expects.

**Current Configuration:**
```typescript
agent: {
  persistenceType: PersistenceType.BROWSER,
  source: 'ifirm-orders',
  expyId: 'ifirm-chat',
}
```

**Solution:** Verify these values with your Expy agent configuration. They should match exactly what's configured in the FAB platform.

### 2. Agent Type Mismatch
Your agent might be configured for chat-only, but the SDK is trying to use QA/annotation features.

**Solution:** Check if your agent `a-ifirm-fab-expy-chat-agent` supports annotations. If not, you may need to configure it in the FAB platform or use a chat-only configuration.

### 3. Missing Agent Features
The agent might not have annotation features enabled.

## Quick Fixes to Try

### Option 1: Adjust Source and ExpyId (Recommended)

The agent path in your backend is:
```
/agent/a-ifirm-fab-expy-chat-agent
```

This suggests the expyId should match. Try updating `src/components/ExpyChat.ts`:

```typescript
agent: {
  persistenceType: PersistenceType.BROWSER,
  source: 'ifirm-poc-tiger',  // Match workspace ID
  expyId: 'a-ifirm-fab-expy-chat-agent',  // Match agent ID
}
```

### Option 2: Disable Persistence (Testing)

Try using `PersistenceType.NONE` to see if it's a persistence issue:

```typescript
agent: {
  persistenceType: PersistenceType.NONE,  // No persistence
  source: 'ifirm-orders',
  expyId: 'ifirm-chat',
}
```

### Option 3: Check Backend Logs

1. **Check what requests are being made:**
   - Open browser DevTools → Network tab
   - Filter by "expy-api-proxy"
   - Look for failed requests or 404s

2. **Check backend console output:**
   - Look for any YARP proxy errors
   - Check if requests are being forwarded correctly

3. **Test the proxy directly:**
   ```bash
   # Test if the agent endpoint is accessible
   curl -k -X POST https://localhost:7117/expy-api-proxy/init \
     -H "Content-Type: application/json" \
     -d '{}'
   ```

## Verification Steps

### Step 1: Check Network Requests

Open DevTools → Network tab and look for:
- Request to `/expy-api-proxy/...`
- Status code (should be 200)
- Response body (should not be empty)

### Step 2: Check Agent Configuration

Contact your Expy administrator to verify:
- Agent ID: `a-ifirm-fab-expy-chat-agent`
- Workspace ID: `iifirm-poc-tiger`
- What features are enabled (chat, QA, annotations)

### Step 3: Try Minimal Configuration

Create a test file to isolate the issue:

```typescript
// Test with minimal config
const testChat = new ExpyChat({
  proxy: {
    baseUrl: 'https://localhost:7117/expy-api-proxy',
  },
  agent: {
    persistenceType: PersistenceType.NONE,
    source: 'test-source',
    expyId: 'test-expy',
  },
  chat: {} as any,
});
```

If this works, the issue is with the agent configuration values.

## Recommended Solution

Based on your backend configuration, try this in `src/components/ExpyChat.ts`:

```typescript
agent: {
  persistenceType: PersistenceType.BROWSER,
  source: 'iifirm-poc-tiger',  // Use workspace ID
  expyId: 'a-ifirm-fab-expy-chat-agent',  // Use full agent ID
}
```

## Still Not Working?

### Check if Agent Supports Chat

The agent might be configured for QA (question-answering) instead of Chat. In that case, you should use `ExpyQa` instead of `ExpyChat`:

```typescript
import { ExpyQa } from '@wk/fab-expy-sdk';

const qa = new ExpyQa({
  proxy: { baseUrl: '...' },
  agent: { ... },
  qa: {} as any,
});
```

### Contact Expy Support

If the issue persists, you'll need to verify:
1. The agent is properly configured in the FAB platform
2. The agent supports the features the SDK is trying to use
3. The API key has the correct permissions

## Backend Changes Applied

I've updated the backend proxy to:
- ✅ Not override content-type if already set
- ✅ Respect SDK's Accept header
- ✅ Prevent double path prepending

Restart your backend to apply these changes:
```bash
cd IFirmTigerBackend/IFirmTiger
dotnet run
```

Then refresh your frontend.


