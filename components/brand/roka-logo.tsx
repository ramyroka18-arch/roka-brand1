import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * ROKA BRAND logo component.
 *
 * Uses the official uploaded ROKA BRAND logo (roka-logo.png, 1024x1024 RGBA).
 * Renders as an optimized Next.js Image with configurable size.
 *
 * Variants:
 *  - 'full' — logo image only (for splash, install, auth)
 *  - 'text' — logo + "ROKA BRAND" text (for headers, sidebars)
 */

export function RokaLogo({
  size = 40,
  variant = 'full',
  className,
  showText = false,
  textClassName,
}: {
  size?: number;
  variant?: 'full' | 'text';
  className?: string;
  showText?: boolean;
  textClassName?: string;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <Image
        src="/roka-logo.png"
        alt="ROKA BRAND"
        width={size}
        height={size}
        className="shrink-0 rounded-lg"
        priority
      />
      {(showText || variant === 'text') && (
        <span className={cn('font-display font-bold tracking-tight', textClassName)}>
          <span className="gold-text">ROKA</span>{' '}
          <span className="text-foreground">BRAND</span>
        </span>
      )}
    </span>
  );
}
