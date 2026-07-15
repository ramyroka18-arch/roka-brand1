import { Sparkles, Heart, Shield, Award } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';

export const metadata = { title: 'About Us' };

const values = [
  { icon: Heart, title: 'Customer Obsessed', desc: 'Every decision starts with what\'s best for the women we serve.' },
  { icon: Shield, title: 'Authentic Always', desc: 'We guarantee 100% original products, every single time.' },
  { icon: Award, title: 'Premium Quality', desc: 'We curate only the finest fashion, beauty, and accessories.' },
  { icon: Sparkles, title: 'Elegance First', desc: 'Luxury isn\'t a price tag — it\'s an experience we deliver.' },
];

export default function AboutPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-4xl px-4 lg:px-8 py-12">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium text-gold">
            <Sparkles className="h-3.5 w-3.5" /> Our Story
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold lg:text-5xl">
            Where every woman finds her <span className="gold-text">signature</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
            ROKA BRAND was born from a simple belief: every woman deserves access to premium fashion, beauty, and luxury — all in one place, all authentically curated.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div key={v.title} className="rounded-2xl border border-border/60 bg-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold text-lg">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 rounded-3xl luxury-gradient p-8 lg:p-12 text-center">
          <div className="absolute inset-0 bg-luxury-radial opacity-50 rounded-3xl" />
          <div className="relative">
            <h2 className="font-display text-2xl font-bold lg:text-3xl">Egypt&apos;s Premium Shopping Platform</h2>
            <p className="mt-4 max-w-2xl mx-auto text-foreground/75">
              From Cairo to Alexandria, we deliver luxury to women across Egypt. With 16+ categories, 500+ products, and a commitment to authenticity, ROKA BRAND is redefining how Egypt shops for fashion and beauty.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-8">
              <div><p className="font-display text-3xl font-bold gold-text">10K+</p><p className="text-xs text-muted-foreground">Happy customers</p></div>
              <div><p className="font-display text-3xl font-bold gold-text">500+</p><p className="text-xs text-muted-foreground">Products</p></div>
              <div><p className="font-display text-3xl font-bold gold-text">16+</p><p className="text-xs text-muted-foreground">Categories</p></div>
              <div><p className="font-display text-3xl font-bold gold-text">4.8</p><p className="text-xs text-muted-foreground">Avg rating</p></div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
