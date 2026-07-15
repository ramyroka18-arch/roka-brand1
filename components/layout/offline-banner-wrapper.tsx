'use client';

import { useOffline } from '@/lib/hooks/use-offline';
import { OfflineBanner } from '@/components/ui/states';

export function OfflineBannerWrapper() {
  const offline = useOffline();
  return <OfflineBanner show={offline} />;
}
