import { Metadata } from 'next';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://roka-brand1.vercel.app').replace(/\/$/, '');

/**
 * Generate SEO metadata for product pages.
 */
export function generateProductMetadata(product: {
  name: string;
  description?: string;
  images: string[];
  slug: string;
  price: number;
  category: string;
  brand: string;
}): Metadata {
  const title = `${product.name} · ${product.brand}`;
  const description = product.description ?? `Buy ${product.name} by ${product.brand} at ROKA BRAND. Premium quality, fast delivery across Egypt.`;
  const image = product.images[0] ?? '/roka-logo.png';

  return {
    title,
    description,
    openGraph: {
      type: 'website',
      title,
      description,
      images: [{ url: image, width: 800, height: 1067, alt: product.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    alternates: {
      canonical: `/products/${product.slug}`,
    },
  };
}

/**
 * Generate SEO metadata for category pages.
 */
export function generateCategoryMetadata(category: {
  name: string;
  description?: string;
  slug: string;
}): Metadata {
  const title = `${category.name} Collection`;
  const description = category.description ?? `Shop ${category.name} at ROKA BRAND. Premium quality, fast delivery across Egypt.`;

  return {
    title,
    description,
    openGraph: {
      type: 'website',
      title: `${title} · ROKA BRAND`,
      description,
    },
    alternates: {
      canonical: `/categories/${category.slug}`,
    },
  };
}

/**
 * Generate Schema.org JSON-LD for a product.
 */
export function generateProductSchema(product: {
  name: string;
  description?: string;
  images: string[];
  slug: string;
  price: number;
  brand: string;
  category: string;
  rating?: number;
  reviewCount?: number;
  inStock: boolean;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description ?? `Buy ${product.name} by ${product.brand} at ROKA BRAND.`,
    image: product.images,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    category: product.category,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'EGP',
      availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `${siteUrl}/products/${product.slug}`,
      seller: {
        '@type': 'Organization',
        name: 'ROKA BRAND',
      },
    },
    ...(product.rating
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviewCount ?? 1,
          },
        }
      : {}),
  };
}

/**
 * Generate Schema.org JSON-LD for breadcrumbs.
 */
export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.url}`,
    })),
  };
}
