# Ad Blocker Configuration for Lovable Analytics

## ✅ Custom Filter Rules for uBlock Origin & AdBlock Plus

Add the following rules to your ad blocker's **My Filters / Custom Filters** section:

```
@@||lovable.dev/ingest^
@@||sentry.io/api^$domain=lovable.dev
```

---

## 🔧 Setup Instructions

### For **uBlock Origin**:

1. Click the **uBlock Origin** icon in your browser toolbar
2. Click the **gear icon (Dashboard)** to open settings
3. Navigate to the **"My filters"** tab
4. Paste the filter rules above
5. Click **"Apply changes"**
6. Refresh your Lovable project page

### For **AdBlock Plus**:

1. Go to **AdBlock Plus Settings** → **Advanced**
2. Scroll down to **My Filter List** section
3. Add the filter rules above
4. Save the changes
5. Refresh your Lovable project page

### For **Ghostery**:

1. Click the **Ghostery** extension icon
2. Go to **Settings** → **Trust & Restrict**
3. Add `lovable.dev` and `sentry.io` to the **Trusted Sites** list
4. Save changes and refresh the page

### For **Brave Shields**:

1. Click the **Brave Shield** icon on your Lovable project page
2. Toggle **Shields** to **Down** for `lovable.dev`
3. Or click **Advanced controls** and allow scripts from `lovable.dev` and `sentry.io`

### For **Privacy Badger**:

1. Click the **Privacy Badger** icon
2. Set sliders for `lovable.dev` and `sentry.io` to **Green (Allow)**
3. Refresh the page

---

## 🎯 What These Rules Do

- **`@@||lovable.dev/ingest^`** - Allows analytics data collection for project insights
- **`@@||sentry.io/api^$domain=lovable.dev`** - Enables error reporting for better debugging

These exceptions ensure that:
- ✅ Project analytics work correctly
- ✅ Error reporting helps improve your app
- ✅ All other ad blocking remains active
- ✅ Your privacy is still protected on other sites

---

## 🔍 Verification

After adding these rules:
1. Refresh your Lovable project
2. Check the browser console for any remaining blocked requests
3. Project analytics should now function properly

Need help with a different ad blocker? Let me know which one you're using!