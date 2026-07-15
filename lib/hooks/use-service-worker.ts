'use client';

import { useEffect } from 'react';

/**
 * Service worker registration hook.
 *
 * Registers the service worker on mount. Only runs in production
 * to avoid caching issues during development.
 */
export function useServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (!('serviceWorker' in navigator)) return;

    const register = async () => {
      try {
        const reg = await navigator.serviceWorker.register('/sw.js', {
          scope: '/',
          updateViaCache: 'none',
        });
        // Check for updates every 10 minutes
        setInterval(() => reg.update().catch(() => {}), 10 * 60 * 1000);
      } catch {
        // SW registration failed — app still works online
      }
    };

    register();
  }, []);
}
