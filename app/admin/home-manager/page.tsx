'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Home, Plus, Edit, Trash2, Eye, EyeOff, GripVertical, Image as ImageIcon, Star, Zap, Sparkles, TrendingUp, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { products } from '@/lib/data/products';

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
  active: boolean;
}

interface HomeSection {
  id: string;
  type: 'flash-sale' | 'best-sellers' | 'trending' | 'new-arrivals' | 'featured' | 'recommended' | 'brands' | 'newsletter';
  title: string;
  enabled: boolean;
  icon: typeof Star;
}

const initialSlides: HeroSlide[] = [
  { id: 'h1', title: 'Summer Collection 2024', subtitle: 'Discover the latest in luxury fashion', image: 'https://images.pexels.com/photos/33366460/pexels-photo-33366460/free-photo-of-elegant-woman-in-red-velvet-dress-smiling.jpeg?auto=compress&cs=tinysrgb&w=1200', link: '/products', active: true },
  { id: 'h2', title: 'Original Perfumes', subtitle: '100% authentic fragrances', image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=1200', link: '/categories/perfumes', active: true },
  { id: 'h3', title: 'Beauty Essentials', subtitle: 'Skincare, makeup & more', image: 'https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg?auto=compress&cs=tinysrgb&w=1200', link: '/categories/makeup', active: true },
  { id: 'h4', title: 'Modest Fashion', subtitle: 'Elegant abayas & hijabs', image: 'https://images.pexels.com/photos/9880858/pexels-photo-9880858.jpeg?auto=compress&cs=tinysrgb&w=1200', link: '/categories/abayas', active: false },
];

const initialSections: HomeSection[] = [
  { id: 's1', type: 'flash-sale', title: 'Flash Sale', enabled: true, icon: Zap },
  { id: 's2', type: 'best-sellers', title: 'Best Sellers', enabled: true, icon: Star },
  { id: 's3', type: 'trending', title: 'Trending Now', enabled: true, icon: TrendingUp },
  { id: 's4', type: 'new-arrivals', title: 'New Arrivals', enabled: true, icon: Sparkles },
  { id: 's5', type: 'featured', title: 'Featured Collections', enabled: true, icon: Home },
  { id: 's6', type: 'recommended', title: 'Recommended For You', enabled: true, icon: Star },
  { id: 's7', type: 'brands', title: 'Shop By Brand', enabled: false, icon: Star },
  { id: 's8', type: 'newsletter', title: 'Newsletter Signup', enabled: true, icon: Sparkles },
];

type Tab = 'hero' | 'sections' | 'products';

export default function AdminHomeManagerPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState<Tab>('hero');
  const [slides, setSlides] = useState(initialSlides);
  const [sections, setSections] = useState(initialSections);
  const [dialogOpen, setDialogOpen] = useState(false);

  const toggleSlide = (id: string) => setSlides((prev) => prev.map((s) => s.id === id ? { ...s, active: !s.active } : s));
  const deleteSlide = (id: string) => { setSlides((prev) => prev.filter((s) => s.id !== id)); toast({ title: 'Slide deleted', variant: 'destructive' }); };
  const toggleSection = (id: string) => setSections((prev) => prev.map((s) => s.id === id ? { ...s, enabled: !s.enabled } : s));
  const moveSection = (index: number, dir: 'up' | 'down') => {
    if (dir === 'up' && index === 0) return;
    if (dir === 'down' && index === sections.length - 1) return;
    const newList = [...sections];
    const swap = dir === 'up' ? index - 1 : index + 1;
    [newList[index], newList[swap]] = [newList[swap], newList[index]];
    setSections(newList);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-white lg:text-3xl">Home Page Manager</h1>
          <p className="mt-1 text-sm text-white/50">Edit your homepage without touching code</p>
        </div>
        <Button onClick={() => setDialogOpen(true)} className="bg-gold text-gold-foreground hover:bg-gold/90">
          <Plus className="mr-1.5 h-4 w-4" /> Add {tab === 'hero' ? 'Slide' : 'Section'}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl border border-white/10 bg-white/[0.02] p-1">
        {([
          { key: 'hero', label: 'Hero Slider', icon: ImageIcon },
          { key: 'sections', label: 'Page Sections', icon: Home },
          { key: 'products', label: 'Featured Products', icon: Star },
        ] as const).map((t) => {
          const Icon = t.icon;
          return (
            <button key={t.key} onClick={() => setTab(t.key)} className={cn('flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors', tab === t.key ? 'bg-gold/15 text-gold' : 'text-white/50 hover:text-white')}>
              <Icon className="h-4 w-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* Hero Slides */}
      {tab === 'hero' && (
        <div className="space-y-3">
          {slides.map((slide, i) => (
            <div key={slide.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-white/5">
                <Image src={slide.image} alt={slide.title} fill className="object-cover" sizes="96px" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">{slide.title}</p>
                <p className="text-xs text-white/50 truncate">{slide.subtitle}</p>
                <p className="text-xs text-gold/60 mt-0.5">→ {slide.link}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-white/40">#{i + 1}</span>
                {slide.active ? <Badge className="border-emerald-500/30 bg-emerald-500/15 text-emerald-400">Active</Badge> : <Badge variant="outline" className="border-white/15 text-white/40">Hidden</Badge>}
                <button onClick={() => toggleSlide(slide.id)} className="rounded-lg p-1.5 text-white/60 hover:bg-white/5 hover:text-white">{slide.active ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}</button>
                <button onClick={() => deleteSlide(slide.id)} className="rounded-lg p-1.5 text-red-400/60 hover:bg-red-500/10"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sections */}
      {tab === 'sections' && (
        <div className="space-y-2">
          {sections.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex flex-col gap-0.5">
                  <button onClick={() => moveSection(i, 'up')} className="text-white/30 hover:text-white/60"><GripVertical className="h-3.5 w-3.5 rotate-180" /></button>
                  <button onClick={() => moveSection(i, 'down')} className="text-white/30 hover:text-white/60"><GripVertical className="h-3.5 w-3.5" /></button>
                </div>
                <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', s.enabled ? 'bg-gold/15 text-gold' : 'bg-white/5 text-white/30')}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{s.title}</p>
                  <p className="text-xs text-white/40 capitalize">{s.type.replace(/-/g, ' ')}</p>
                </div>
                <span className="text-xs text-white/40">Position {i + 1}</span>
                <button onClick={() => toggleSection(s.id)} className={cn('rounded-full border px-3 py-1 text-xs font-medium transition-colors', s.enabled ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400' : 'border-white/15 text-white/40')}>
                  {s.enabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Featured Products */}
      {tab === 'products' && (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-white/40">
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Flags</th>
                <th className="px-4 py-3 font-medium text-right">Toggle</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(0, 12).map((p) => (
                <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-8 shrink-0 overflow-hidden rounded bg-white/5">
                        <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="32px" />
                      </div>
                      <p className="text-sm text-white/80 truncate max-w-[200px]">{p.name}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {p.isFeatured && <span className="rounded bg-violet-500/15 px-1.5 py-0.5 text-xs text-violet-400">Featured</span>}
                      {p.isBestSeller && <span className="rounded bg-yellow-500/15 px-1.5 py-0.5 text-xs text-yellow-400">Best</span>}
                      {p.isTrending && <span className="rounded bg-pink-500/15 px-1.5 py-0.5 text-xs text-pink-400">Trending</span>}
                      {p.isNewArrival && <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-xs text-blue-400">New</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="rounded-lg bg-white/5 px-3 py-1 text-xs text-white/70 hover:bg-white/10">Toggle</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Dialog */}
      {dialogOpen && (
        <Dialog open onOpenChange={() => setDialogOpen(false)}>
          <DialogContent className="max-w-lg border-white/10 bg-[#1a0f2e] text-white">
            <DialogHeader><DialogTitle className="text-white">Add {tab === 'hero' ? 'Hero Slide' : 'Section'}</DialogTitle></DialogHeader>
            {tab === 'hero' && (
              <div className="space-y-4">
                <div><Label className="text-white/80">Title</Label><Input className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="Summer Collection" /></div>
                <div><Label className="text-white/80">Subtitle</Label><Input className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="Discover the latest" /></div>
                <div><Label className="text-white/80">Image URL</Label><Input className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="https://..." /></div>
                <div><Label className="text-white/80">Link</Label><Input className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="/products" /></div>
              </div>
            )}
            {tab === 'sections' && (
              <div className="space-y-4">
                <div><Label className="text-white/80">Section Title</Label><Input className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="Best Sellers" /></div>
                <div><Label className="text-white/80">Section Type</Label><Select><SelectTrigger className="mt-1.5 border-white/10 bg-white/5 text-white"><SelectValue placeholder="Select type" /></SelectTrigger><SelectContent>{initialSections.map((s) => <SelectItem key={s.type} value={s.type}>{s.title}</SelectItem>)}</SelectContent></Select></div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-white/15 text-white/70">Cancel</Button>
              <Button onClick={() => { setDialogOpen(false); toast({ title: 'Added successfully' }); }} className="bg-gold text-gold-foreground hover:bg-gold/90">Add</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
