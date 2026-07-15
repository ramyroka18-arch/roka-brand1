import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/checkout', '/profile', '/orders', '/settings', '/wishlist', '/cart'],
    },
    sitemap: 'https://roka-brand.com/sitemap.xml',
    host: 'https://roka-brand.com',
  };
}
