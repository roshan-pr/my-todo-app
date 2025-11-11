# PWA Setup Guide

This Todo App has been configured as a Progressive Web App (PWA) following the [web.dev PWA Getting Started guide](https://web.dev/learn/pwa/getting-started).

## Features Implemented

### ✅ Core PWA Requirements

1. **Web App Manifest** (`/public/manifest.json`)
   - App name, icons, theme colors
   - Installable configuration
   - Standalone display mode

2. **Service Worker** (`/public/sw.js`)
   - Offline support
   - Asset caching
   - Custom offline page fallback

3. **Custom Offline Page** (`/public/offline.html`)
   - User-friendly offline experience
   - Responsive design

4. **Install Prompt**
   - Custom install prompt component
   - Detects when app can be installed
   - Shows install button when available

5. **Responsive Design**
   - Works on all screen sizes
   - Mobile-first approach
   - Desktop-friendly layout

## File Structure

```
my-todo-app/
├── public/
│   ├── manifest.json      # Web app manifest
│   ├── sw.js              # Service worker
│   └── offline.html       # Custom offline page
├── hooks/
│   └── use-service-worker.ts  # Service worker registration hook
├── components/
│   └── install-prompt.tsx     # Install prompt component
└── app.json               # Expo config with PWA settings
```

## Testing PWA Features

### 1. Test Service Worker

1. Start the app: `npm run web`
2. Open Chrome DevTools → Application tab
3. Check "Service Workers" section
4. Verify the service worker is registered and active

### 2. Test Offline Mode

1. Open Chrome DevTools → Network tab
2. Enable "Offline" mode
3. Refresh the page
4. You should see the custom offline page

### 3. Test Installation

1. Visit the app in a supported browser (Chrome, Edge, Safari)
2. Look for the install prompt or browser's install button
3. Click "Install" to add to home screen
4. The app should open in standalone mode

### 4. Test Caching

1. Load the app normally
2. Go offline
3. The app should still work with cached resources
4. Todos stored in WatermelonDB will be available offline

## Browser Support

- ✅ Chrome/Edge (Desktop & Mobile)
- ✅ Safari (iOS 11.3+, macOS)
- ✅ Firefox (Limited PWA support)
- ✅ Samsung Internet

## PWA Checklist Compliance

### Core Requirements ✅
- [x] Starts fast, stays fast
- [x] Works in any browser
- [x] Responsive to any screen size
- [x] Provides a custom offline page
- [x] Is installable

### Optimal Characteristics ✅
- [x] Provides an offline experience (via WatermelonDB + Service Worker)
- [x] Uses powerful capabilities where available
- [x] Works with any input type
- [x] Follows best practices for healthy code

## Notes

- The service worker caches static assets and provides offline fallback
- Todos are stored locally using WatermelonDB, so they work offline
- The app uses Expo's static output for optimal PWA performance
- All PWA features are web-only (service worker registration is platform-gated)

## Troubleshooting

### Service Worker Not Registering
- Ensure you're running on HTTPS or localhost
- Check browser console for errors
- Verify `/sw.js` is accessible

### Manifest Not Loading
- Check that `manifest.json` is in the `public` folder
- Verify the path in `app.json` is correct
- Check browser console for manifest errors

### Install Prompt Not Showing
- Ensure all PWA criteria are met (HTTPS, manifest, service worker)
- Some browsers require user interaction before showing prompt
- Check if app is already installed

## References

- [PWA Getting Started Guide](https://web.dev/learn/pwa/getting-started)
- [PWA Checklist](https://web.dev/pwa-checklist/)
- [Expo Web Documentation](https://docs.expo.dev/workflow/web/)

