import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { ProductCard } from '@/components/product/product-card';
import { categories, getCategoryBySlug } from '@/lib/data/categories';
import { getProductsByCategory } from '@/lib/data/products';

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) return { title: 'Category Not Found' };
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) notFound();
  const items = getProductsByCategory(params.slug);

  return (
    <PageShell>
      <div className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/categories" className="hover:text-primary">Categories</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">{category.name}</span>
        </nav>

        {/* Hero */}
        <div className="relative mt-6 overflow-hidden rounded-3xl border border-border/60">
          <div className="relative h-48 lg:h-64">
            <img src={category.image} alt={category.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center p-8 lg:p-12">
              <p className="text-3xl">{category.icon}</p>
              <h1 className="mt-2 font-display text-3xl font-bold lg:text-4xl">{category.name}</h1>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">{category.description}</p>
            </div>
          </div>
        </div>

        {/* Products */}
        {items.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="mt-16 text-center">
            <p className="text-lg font-medium">No products in this category yet.</p>
            <p className="mt-2 text-sm text-muted-foreground">Check back soon — new arrivals added weekly.</p>
            <Link href="/products" className="mt-6 inline-block text-primary hover:underline">
              Browse all products
            </Link>
          </div>
        )}
      </div>
    </PageShell>
  );
}
