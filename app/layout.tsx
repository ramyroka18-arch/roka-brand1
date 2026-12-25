import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-sans' });
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://roka-brand1.vercel.app').replace(/\/$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ROKA BRAND — Egypt\'s Premium Fashion & Beauty Destination',
    template: '%s · ROKA BRAND',
  },
  description:
    'ROKA BRAND is Egypt\'s premium shopping platform for women\'s fashion, beauty, skincare, perfumes, and luxury accessories. Discover dresses, abayas, hijabs, original makeup and more.',
  keywords: [
    'ROKA BRAND',
    'Egypt fashion',
    'women fashion Egypt',
    'beauty Egypt',
    'luxury fashion',
    'abayas',
    'hijabs',
    'perfumes',
    'makeup',
    'skincare',
    'أزياء مصر',
    'موضة مصر',
    'عبايات',
    'حجابات',
    'عطور',
    'مكياج',
    'ROKA',
    'روكا براند',
  ],
  authors: [{ name: 'ROKA BRAND' }],
  creator: 'ROKA BRAND',
  publisher: 'ROKA BRAND',
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    alternateLocale: 'en_EG',
    title: 'ROKA BRAND — Egypt\'s Premium Fashion & Beauty Destination',
    description:
      'Premium fashion, beauty, skincare, perfumes and luxury accessories for the modern woman.',
    siteName: 'ROKA BRAND',
    images: [
      {
        url: '/roka-logo.png',
        width: 1024,
        height: 1024,
        alt: 'ROKA BRAND Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ROKA BRAND',
    description: 'Egypt\'s premium fashion & beauty destination.',
    images: ['/roka-logo.png'],
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'ROKA BRAND',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/icon-192.png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico',
  },
  formatDetection: {
    telephone: true,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
    languages: {
      'ar': '/',
      'en': '/',
    },
  },
  verification: {
    google: 'agd4SjP1hMoji17BBWN-FDWWWOQLNgvihky2i6Gv5y4',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover' as const,
  themeColor: '#1a0b2e',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="application-name" content="ROKA BRAND" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="ROKA BRAND" />
        <meta name="format-detection" content="telephone=yes" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'ROKA BRAND',
              url: siteUrl,
              logo: `${siteUrl}/roka-logo.png`,
              description: "Egypt's premium shopping platform for women's fashion, beauty, skincare, perfumes, and luxury accessories.",
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'EG',
              },
              sameAs: [
                'https://www.facebook.com/profile.php?id=61588715636950',
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans min-h-screen bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
