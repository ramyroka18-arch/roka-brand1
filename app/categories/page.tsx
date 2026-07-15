import Link from 'next/link';
import Image from 'next/image';
import { PageShell } from '@/components/layout/page-shell';
import { categories } from '@/lib/data/categories';
import { getProductsByCategory } from '@/lib/data/products';

export const metadata = {
  title: 'Categories',
  description: 'Browse all ROKA BRAND categories — fashion, beauty, perfumes, abayas, hijabs, and more.',
};

export default function CategoriesPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-[1600px] px-4 lg:px-8 py-10">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="font-display text-3xl font-bold lg:text-4xl">All Categories</h1>
          <p className="mt-3 text-muted-foreground">
            Everything a woman needs, beautifully organized.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat, i) => {
            const count = getProductsByCategory(cat.slug).length;
            return (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border/60 animate-fade-up"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-2xl">{cat.icon}</p>
                  <h3 className="mt-1.5 text-lg font-semibold text-white">{cat.name}</h3>
                  <p className="mt-0.5 text-xs text-white/70 line-clamp-1">{cat.description}</p>
                  <p className="mt-2 text-[11px] font-medium text-gold">{count} products</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
