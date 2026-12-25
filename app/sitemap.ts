import type { MetadataRoute } from 'next';
import { products } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://roka-brand1.vercel.app').replace(/\/$/, '');
  const lastModified = new Date();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/products`, lastModified, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/categories`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/offers`, lastModified, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/faq`, lastModified, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/ai-assistant`, lastModified, changeFrequency: 'weekly', priority: 0.7 },
  ];

  // Category pages
  const categoryPages: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${baseUrl}/categories/${c.slug}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Product pages
  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}
