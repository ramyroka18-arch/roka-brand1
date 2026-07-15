import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <Image src="/roka-logo.png" alt="ROKA BRAND" width={48} height={48} className="rounded-lg mb-6" priority />
      <p className="font-display text-7xl font-bold gold-text">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold">Page Not Found</h1>
      <p className="mt-2 text-sm text-muted-foreground max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Button asChild className="mt-6 rounded-full">
        <Link href="/">Back to Home</Link>
      </Button>
    </div>
  );
}
