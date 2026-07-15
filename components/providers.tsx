'use client';

import { ReactNode } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/lib/context/auth-context';
import { CartProvider } from '@/lib/context/cart-context';
import { WishlistProvider } from '@/lib/context/wishlist-context';
import { BuyNowProvider } from '@/lib/context/buy-now-context';
import { I18nProvider } from '@/lib/context/i18n-context';
import { useServiceWorker } from '@/lib/hooks/use-service-worker';
import { InstallPrompt } from '@/components/pwa/install-prompt';
import { SplashScreen } from '@/components/pwa/splash-screen';

function ToastProvider({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster />
    </>
  );
}

function PwaProvider({ children }: { children: ReactNode }) {
  useServiceWorker();
  return (
    <>
      <SplashScreen />
      {children}
      <InstallPrompt />
    </>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <I18nProvider>
        <AuthProvider>
          <BuyNowProvider>
            <WishlistProvider>
              <CartProvider>
                <PwaProvider>{children}</PwaProvider>
              </CartProvider>
            </WishlistProvider>
          </BuyNowProvider>
        </AuthProvider>
      </I18nProvider>
    </ToastProvider>
  );
}
