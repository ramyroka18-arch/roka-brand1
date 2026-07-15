'use client';

import { Loader2, RefreshCw, WifiOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/** Full-screen spinner for page-level loading. */
export function LoadingSpinner({ className }: { className?: string }) {
  return (
    <div className={cn('flex min-h-[40vh] items-center justify-center', className)}>
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}

/** Skeleton grid for product loading states. */
export function ProductGridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl border border-border/60">
          <div className="aspect-[3/4] animate-shimmer" />
          <div className="space-y-2 p-4">
            <div className="h-3 w-20 animate-shimmer rounded" />
            <div className="h-4 w-full animate-shimmer rounded" />
            <div className="h-4 w-2/3 animate-shimmer rounded" />
            <div className="h-5 w-1/3 animate-shimmer rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Empty state with icon, message, and optional action. */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  action?: { label: string; href?: string; onClick?: () => void };
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
        <Icon className="h-9 w-9 text-muted-foreground" />
      </div>
      <p className="mt-6 text-lg font-medium">{title}</p>
      {description && <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && (
        <Button
          asChild={Boolean(action.href)}
          onClick={action.onClick}
          className="mt-6 rounded-full"
        >
          {action.href ? <a href={action.href}>{action.label}</a> : action.label}
        </Button>
      )}
    </div>
  );
}

/** Error state with retry button. */
export function ErrorState({
  message = 'Something went wrong',
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
        <RefreshCw className="h-9 w-9 text-destructive" />
      </div>
      <p className="mt-6 text-lg font-medium">{message}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry} className="mt-6 rounded-full">
          <RefreshCw className="mr-2 h-4 w-4" /> Try Again
        </Button>
      )}
    </div>
  );
}

/** Offline banner shown when the user loses connectivity. */
export function OfflineBanner({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="fixed bottom-20 lg:bottom-4 left-1/2 z-50 -translate-x-1/2 animate-fade-up">
      <div className="flex items-center gap-2 rounded-full bg-destructive px-5 py-2.5 text-sm font-medium text-white shadow-lg">
        <WifiOff className="h-4 w-4" />
        You&apos;re offline. Some features may be unavailable.
      </div>
    </div>
  );
}
