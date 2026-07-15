'use client';

import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISSAL_KEY = 'roka-install-dismissed';
const DISMISSAL_DAYS = 7; // Re-show after 7 days

/**
 * PWA install prompt hook.
 *
 * Captures the `beforeinstallprompt` event and exposes a `promptInstall`
 * function. Tracks dismissal in localStorage so the popup isn't shown
 * again for `DISMISSAL_DAYS` days after the user presses "Maybe Later".
 *
 * Also detects if the app is already running in standalone mode
 * (installed) and never shows the prompt in that case.
 */
export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [canInstall, setCanInstall] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Check if already installed (standalone mode)
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsStandalone(standalone);

    if (standalone) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);

      // Check if dismissed recently
      try {
        const dismissed = localStorage.getItem(DISMISSAL_KEY);
        if (dismissed) {
          const daysSince = (Date.now() - parseInt(dismissed, 10)) / (1000 * 60 * 60 * 24);
          if (daysSince < DISMISSAL_DAYS) return;
        }
      } catch {
        /* ignore */
      }
      setCanInstall(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    // If app was installed, clear state
    const installedHandler = () => {
      setCanInstall(false);
      setDeferredPrompt(null);
      try {
        localStorage.removeItem(DISMISSAL_KEY);
      } catch {
        /* ignore */
      }
    };
    window.addEventListener('appinstalled', installedHandler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', installedHandler);
    };
  }, []);

  const promptInstall = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setCanInstall(false);
    return choice.outcome === 'accepted';
  };

  const dismiss = () => {
    setCanInstall(false);
    try {
      localStorage.setItem(DISMISSAL_KEY, Date.now().toString());
    } catch {
      /* ignore */
    }
  };

  return { canInstall, isStandalone, promptInstall, dismiss };
}
