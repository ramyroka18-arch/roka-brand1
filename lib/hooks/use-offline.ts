'use client';

import { useEffect, useState } from 'react';

/**
 * Offline detection hook.
 *
 * Tracks the browser's online/offline status and re-renders on
 * changes. Returns `true` when the user is offline.
 */
export function useOffline(): boolean {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);

  return offline;
}
