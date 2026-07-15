import { cn } from '@/lib/utils';

/** Base skeleton with shimmer animation. */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-md bg-muted', className)} />;
}

/** Product card skeleton. */
export function ProductCardSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="aspect-[3/4] w-full rounded-2xl" />
      <Skeleton className="h-3 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <Skeleton className="h-4 w-1/3" />
    </div>
  );
}

/** Product grid skeleton. */
export function ProductGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 3xl:grid-cols-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

/** Section heading skeleton. */
export function SectionHeadingSkeleton() {
  return (
    <div className="flex items-end justify-between">
      <div className="space-y-2">
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-4 w-64" />
      </div>
      <Skeleton className="h-4 w-16" />
    </div>
  );
}

/** Full page loading skeleton. */
export function PageSkeleton() {
  return (
    <div className="space-y-8 px-4 py-8 lg:px-8">
      <Skeleton className="h-64 w-full rounded-3xl" />
      <div className="space-y-4">
        <SectionHeadingSkeleton />
        <ProductGridSkeleton count={6} />
      </div>
      <div className="space-y-4">
        <SectionHeadingSkeleton />
        <ProductGridSkeleton count={6} />
      </div>
    </div>
  );
}
