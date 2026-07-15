'use client';

import { Suspense, lazy, ComponentType } from 'react';
import { Skeleton } from '@/components/ui/skeleton-loader';

/**
 * Lazy load a component with a skeleton fallback.
 * Used for code splitting and reducing initial bundle size.
 */
export function lazyLoad<T extends ComponentType<any>>(
  loader: () => Promise<{ default: T }>,
  fallback?: React.ReactNode,
) {
  const LazyComponent = lazy(loader);

  return function LazyWrapper(props: ComponentProps<T>) {
    return (
      <Suspense fallback={fallback ?? <Skeleton className="h-64 w-full rounded-2xl" />}>
        <LazyComponent {...props} />
      </Suspense>
    );
  };
}

type ComponentProps<T> = T extends ComponentType<infer P> ? P : never;
