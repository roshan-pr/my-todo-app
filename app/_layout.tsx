import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { useServiceWorker } from '@/hooks/use-service-worker';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  useServiceWorker();

  // Add PWA meta tags for web
  useEffect(() => {
    if (Platform.OS === 'web') {
      // Force mobile app-like display
      // Hide browser UI elements
      if (typeof document !== 'undefined') {
        // Add CSS to make it look like a mobile app
        const style = document.createElement('style');
        style.textContent = `
          /* Mobile app-like styling */
          html {
            height: 100%;
            width: 100%;
            margin: 0;
            padding: 0;
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
          }
          
          body {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            position: fixed;
            overflow: hidden;
            -webkit-overflow-scrolling: touch;
            -webkit-tap-highlight-color: transparent;
            -webkit-touch-callout: none;
          }
          
          /* Full screen app-like experience */
          #root, [data-reactroot] {
            height: 100%;
            width: 100%;
            overflow: auto;
            -webkit-overflow-scrolling: touch;
          }
          
          /* Hide scrollbars but allow scrolling */
          ::-webkit-scrollbar {
            width: 0px;
            background: transparent;
          }
          
          /* Prevent text selection on UI elements (but allow in inputs) */
          button, div, span, p, h1, h2, h3, h4, h5, h6 {
            -webkit-touch-callout: none;
            -webkit-user-select: none;
            -khtml-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
          }
          
          /* Allow text selection in input fields and text areas */
          input, textarea, [contenteditable="true"] {
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
            user-select: text !important;
          }
          
          /* Prevent pull-to-refresh on mobile */
          body {
            overscroll-behavior-y: none;
          }
        `;
        document.head.appendChild(style);

        // Prevent default browser behaviors
        document.addEventListener('touchmove', (e) => {
          // Allow scrolling in scrollable containers
          const target = e.target as HTMLElement;
          if (target && (target.scrollHeight > target.clientHeight || target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
            return;
          }
          // Prevent overscroll bounce effect
          if (e.target === document.body || e.target === document.documentElement) {
            e.preventDefault();
          }
        }, { passive: false });

        // Prevent zoom on double tap
        let lastTouchEnd = 0;
        document.addEventListener('touchend', (e) => {
          const now = Date.now();
          if (now - lastTouchEnd <= 300) {
            e.preventDefault();
          }
          lastTouchEnd = now;
        }, false);
      }

      // Add theme-color meta tag
      let themeColorMeta = document.querySelector('meta[name="theme-color"]');
      if (!themeColorMeta) {
        themeColorMeta = document.createElement('meta');
        themeColorMeta.setAttribute('name', 'theme-color');
        document.head.appendChild(themeColorMeta);
      }
      themeColorMeta.setAttribute('content', '#007AFF');

      // Add viewport meta tag if not present - optimized for mobile app
      let viewportMeta = document.querySelector('meta[name="viewport"]');
      if (!viewportMeta) {
        viewportMeta = document.createElement('meta');
        viewportMeta.setAttribute('name', 'viewport');
        document.head.appendChild(viewportMeta);
      }
      // Mobile app-like viewport settings
      viewportMeta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover, shrink-to-fit=no');

      // Check for existing manifest links (Expo might generate one)
      const existingManifestLinks = document.querySelectorAll('link[rel="manifest"]');
      if (existingManifestLinks.length > 0) {
        console.log(`[PWA] Found ${existingManifestLinks.length} existing manifest link(s)`);
        // Remove all existing manifest links
        existingManifestLinks.forEach(link => link.remove());
      }
      
      // Add our custom manifest link - ensure it's loaded first and early
      const manifestLink = document.createElement('link');
      manifestLink.setAttribute('rel', 'manifest');
      manifestLink.setAttribute('href', '/manifest.json');
      // Insert at the beginning of head to ensure it loads early
      document.head.insertBefore(manifestLink, document.head.firstChild);
      console.log('[PWA] Custom manifest link added:', manifestLink.href);
      
      // Verify manifest is loaded correctly and has standalone mode
      fetch('/manifest.json')
        .then(response => {
          if (!response.ok) {
            throw new Error(`Manifest fetch failed: ${response.status}`);
          }
          return response.json();
        })
        .then(manifest => {
          console.log('[PWA] Manifest loaded:', manifest);
          if (manifest.display !== 'standalone') {
            console.error('[PWA] ❌ ERROR: Manifest display mode is NOT standalone! Current:', manifest.display);
            console.error('[PWA] This will cause the app to open in browser mode!');
          } else {
            console.log('[PWA] ✅ Manifest has standalone display mode');
          }
          
          // Check display_override
          if (manifest.display_override && manifest.display_override.includes('browser')) {
            console.warn('[PWA] ⚠️ WARNING: display_override includes "browser" - this may cause fallback to browser mode');
          }
        })
        .catch(error => {
          console.error('[PWA] ❌ Failed to load manifest:', error);
          console.error('[PWA] Make sure /manifest.json is accessible and properly configured');
        });

      // Add apple-touch-icon for iOS
      let appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
      if (!appleIcon) {
        appleIcon = document.createElement('link');
        appleIcon.setAttribute('rel', 'apple-touch-icon');
        document.head.appendChild(appleIcon);
      }
      appleIcon.setAttribute('href', '/icon.png');

      // Add mobile-web-app-capable for iOS
      let mobileWebAppCapable = document.querySelector('meta[name="apple-mobile-web-app-capable"]');
      if (!mobileWebAppCapable) {
        mobileWebAppCapable = document.createElement('meta');
        mobileWebAppCapable.setAttribute('name', 'apple-mobile-web-app-capable');
        document.head.appendChild(mobileWebAppCapable);
      }
      mobileWebAppCapable.setAttribute('content', 'yes');

      // Add apple-mobile-web-app-status-bar-style for iOS - black-translucent for immersive experience
      let statusBarStyle = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
      if (!statusBarStyle) {
        statusBarStyle = document.createElement('meta');
        statusBarStyle.setAttribute('name', 'apple-mobile-web-app-status-bar-style');
        document.head.appendChild(statusBarStyle);
      }
      statusBarStyle.setAttribute('content', 'black-translucent');

      // Add apple-mobile-web-app-title for iOS
      let appTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
      if (!appTitle) {
        appTitle = document.createElement('meta');
        appTitle.setAttribute('name', 'apple-mobile-web-app-title');
        document.head.appendChild(appTitle);
      }
      appTitle.setAttribute('content', 'Todo App');

      // Add mobile-web-app-capable for Android/Chrome
      let mobileCapable = document.querySelector('meta[name="mobile-web-app-capable"]');
      if (!mobileCapable) {
        mobileCapable = document.createElement('meta');
        mobileCapable.setAttribute('name', 'mobile-web-app-capable');
        document.head.appendChild(mobileCapable);
      }
      mobileCapable.setAttribute('content', 'yes');

      // Force fullscreen on mobile devices
      if (typeof window !== 'undefined' && window.navigator && /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        // Add fullscreen meta for Android
        let fullscreenMeta = document.querySelector('meta[name="full-screen"]');
        if (!fullscreenMeta) {
          fullscreenMeta = document.createElement('meta');
          fullscreenMeta.setAttribute('name', 'full-screen');
          document.head.appendChild(fullscreenMeta);
        }
        fullscreenMeta.setAttribute('content', 'yes');

        // Add browsermode meta for Android
        let browserMode = document.querySelector('meta[name="browsermode"]');
        if (!browserMode) {
          browserMode = document.createElement('meta');
          browserMode.setAttribute('name', 'browsermode');
          document.head.appendChild(browserMode);
        }
        browserMode.setAttribute('content', 'fullscreen');
      }

      // Detect if running in standalone mode and apply additional styling
      if (typeof window !== 'undefined') {
        const isStandalone = window.matchMedia('(display-mode: standalone)').matches || 
                           (window.navigator as any).standalone === true ||
                           document.referrer.includes('android-app://');
        
        console.log('[PWA] Display mode check:', {
          mediaQuery: window.matchMedia('(display-mode: standalone)').matches,
          navigatorStandalone: (window.navigator as any).standalone,
          referrer: document.referrer,
          isStandalone: isStandalone
        });
        
        if (isStandalone) {
          console.log('[PWA] ✅ Running in standalone mode!');
          document.documentElement.classList.add('standalone-mode');
          // Add additional styling for standalone mode
          const standaloneStyle = document.createElement('style');
          standaloneStyle.textContent = `
            .standalone-mode {
              /* Additional styles for installed PWA */
            }
          `;
          document.head.appendChild(standaloneStyle);
        } else {
          console.warn('[PWA] ⚠️ NOT running in standalone mode - app is opening in browser');
          console.log('[PWA] To fix: Uninstall the PWA, clear cache, and reinstall');
        }
      }
    }
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
