# 🚀 Quick Start Guide - Expy Integration

## TL;DR - Get Running in 2 Minutes

### 1️⃣ Start Backend (Terminal 1)
```bash
cd IFirmTigerBackend/IFirmTiger
dotnet run
```

### 2️⃣ Start Frontend (Terminal 2)
```bash
cd IFirmTigerFrontEnd
npm install  # Only needed first time
npm run dev
```

### 3️⃣ Open Browser
```
http://localhost:5173
```

**That's it! 🎉**

---

## What You'll See

### Desktop (Wide Screen)
```
┌──────────────────────────────┬────────────────┐
│                              │  🤖 AI Chat    │
│   Orders Table               │                │
│   (with pagination)          │  [Messages]    │
│                              │                │
│                              │  [Input]       │
└──────────────────────────────┴────────────────┘
```

### Mobile (Narrow Screen)
```
┌──────────────────────────────┐
│   Orders Table               │
│   (with pagination)          │
├──────────────────────────────┤
│  🤖 AI Chat                  │
│  [Messages]                  │
│  [Input]                     │
└──────────────────────────────┘
```

---

## What's New?

✅ **AI Chat Assistant** - Right sidebar with intelligent chat
✅ **Split Layout** - Orders + Chat side-by-side
✅ **Responsive** - Auto-adjusts for mobile
✅ **Streaming Responses** - Real-time chat replies
✅ **Secure** - API keys hidden in backend

---

## Files Changed

### New Files:
- ✅ `src/config.ts` - Configuration
- ✅ `src/components/ExpyChat.ts` - Chat component
- ✅ `INTEGRATION_GUIDE.md` - Full documentation
- ✅ `INTEGRATION_SUMMARY.md` - Architecture overview
- ✅ `VERIFICATION_STEPS.md` - Testing guide

### Modified Files:
- ✅ `src/main.ts` - Added chat integration
- ✅ `src/services/api.ts` - Configurable backend URL
- ✅ `src/style.css` - Chat layout styles
- ✅ `index.html` - Updated title
- ✅ `README.md` - Updated features

### Backend (No changes needed!):
- ✅ Already configured with Expy proxy
- ✅ CORS already enabled
- ✅ Headers injection ready

---

## Customization (Optional)

### Change Backend URL
Create `.env` file:
```bash
VITE_API_BASE_URL=https://your-backend.com
```

### Change Chat Theme
Edit `src/components/ExpyChat.ts`:
```typescript
theme: {
  primaryColor: '#YOUR_COLOR',
  backgroundColor: '#YOUR_BG',
  textColor: '#YOUR_TEXT',
}
```

---

## Troubleshooting

### Problem: Chat not loading
**Fix:** Make sure backend is running on `https://localhost:7117`

### Problem: Orders not loading
**Fix:** Check database connection in backend `appsettings.json`

### Problem: CORS error
**Fix:** Backend already configured for `http://localhost:5173`. If using different port, update `Program.cs`

---

## Need More Help?

📖 **Detailed Guide**: `INTEGRATION_GUIDE.md`
🧪 **Testing Steps**: `VERIFICATION_STEPS.md`
🏗️ **Architecture**: `INTEGRATION_SUMMARY.md`
📝 **Features**: `README.md`

---

## Status: ✅ READY

Everything is configured and ready to use!
No additional setup required.

**Happy coding! 🎉**

