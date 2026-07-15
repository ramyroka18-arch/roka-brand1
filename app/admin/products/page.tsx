'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import {
  Plus, Search, Filter, MoreVertical, Edit, Copy, Trash2, Eye, EyeOff,
  Archive, Package, Star, Tag, AlertTriangle, X, Upload, GripVertical,
} from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { products as allProducts } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';
import type { Product } from '@/lib/types';

type ProductStatus = 'published' | 'hidden' | 'archived';

export default function AdminProductsPage() {
  const { toast } = useToast();
  const [productList, setProductList] = useState<Product[]>(allProducts);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [editOpen, setEditOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return productList.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.id.includes(search);
      const matchStatus = statusFilter === 'all' || (statusFilter === 'published' && !p.isHidden) || (statusFilter === 'hidden' && p.isHidden);
      const matchCategory = categoryFilter === 'all' || p.category === categoryFilter;
      return matchSearch && matchStatus && matchCategory;
    });
  }, [productList, search, statusFilter, categoryFilter]);

  const handleAction = (product: Product, action: string) => {
    setOpenMenu(null);
    switch (action) {
      case 'edit':
        setEditingProduct(product);
        setEditOpen(true);
        break;
      case 'duplicate':
        const dup = { ...product, id: `p${Date.now()}`, name: `${product.name} (Copy)`, slug: `${product.slug}-copy` };
        setProductList((prev) => [dup, ...prev]);
        toast({ title: 'Product duplicated', description: `${dup.name} created.` });
        break;
      case 'hide':
        setProductList((prev) => prev.map((p) => p.id === product.id ? { ...p, isHidden: true } : p));
        toast({ title: 'Product hidden', description: product.name });
        break;
      case 'publish':
        setProductList((prev) => prev.map((p) => p.id === product.id ? { ...p, isHidden: false } : p));
        toast({ title: 'Product published', description: product.name });
        break;
      case 'archive':
        setProductList((prev) => prev.map((p) => p.id === product.id ? { ...p, isArchived: true } : p));
        toast({ title: 'Product archived', description: product.name });
        break;
      case 'delete':
        setProductList((prev) => prev.filter((p) => p.id !== product.id));
        toast({ title: 'Product deleted', description: product.name, variant: 'destructive' });
        break;
    }
  };

  const toggleFlag = (product: Product, flag: keyof Product) => {
    setProductList((prev) => prev.map((p) => p.id === product.id ? { ...p, [flag]: !p[flag] } : p));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-white lg:text-3xl">Products</h1>
          <p className="mt-1 text-sm text-white/50">{productList.length} products · {productList.filter(p => !p.isHidden).length} published</p>
        </div>
        <Button onClick={() => { setEditingProduct(null); setEditOpen(true); }} className="bg-gold text-gold-foreground hover:bg-gold/90">
          <Plus className="mr-1.5 h-4 w-4" /> Add Product
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="border-white/10 bg-white/5 pl-10 text-white placeholder:text-white/40" />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[160px] border-white/10 bg-white/5 text-white"><Filter className="mr-2 h-4 w-4 text-white/40" /><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((c) => <SelectItem key={c.id} value={c.slug}>{c.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px] border-white/10 bg-white/5 text-white"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="hidden">Hidden</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Product Table */}
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-white/40">
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Stock</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Flags</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product) => (
              <tr key={product.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-white/5">
                      <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="40px" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate max-w-[200px]">{product.name}</p>
                      <p className="text-xs text-white/40">{product.brand}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-white/70 capitalize">{product.category}</span>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm font-medium text-white">{formatPrice(product.price)}</p>
                  {product.oldPrice && <p className="text-xs text-white/40 line-through">{formatPrice(product.oldPrice)}</p>}
                </td>
                <td className="px-4 py-3">
                  {product.stockCount === 0 ? (
                    <span className="inline-flex items-center gap-1 text-xs text-red-400"><AlertTriangle className="h-3 w-3" /> Out</span>
                  ) : product.stockCount <= 5 ? (
                    <span className="inline-flex items-center gap-1 text-xs text-amber-400"><AlertTriangle className="h-3 w-3" /> {product.stockCount} left</span>
                  ) : (
                    <span className="text-sm text-white/70">{product.stockCount}</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {product.isHidden ? (
                    <Badge variant="outline" className="border-white/20 text-white/50">Hidden</Badge>
                  ) : product.isArchived ? (
                    <Badge variant="outline" className="border-white/20 text-white/50">Archived</Badge>
                  ) : (
                    <Badge className="border-emerald-500/30 bg-emerald-500/15 text-emerald-400">Published</Badge>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {product.isBestSeller && <span title="Best Seller" className="rounded bg-yellow-500/15 px-1.5 py-0.5 text-xs text-yellow-400"><Star className="h-3 w-3" /></span>}
                    {product.isNewArrival && <span title="New Arrival" className="rounded bg-blue-500/15 px-1.5 py-0.5 text-xs text-blue-400">New</span>}
                    {product.isTrending && <span title="Trending" className="rounded bg-pink-500/15 px-1.5 py-0.5 text-xs text-pink-400">Trend</span>}
                    {product.isFeatured && <span title="Featured" className="rounded bg-violet-500/15 px-1.5 py-0.5 text-xs text-violet-400">Feat</span>}
                    {product.isOnOffer && <span title="On Offer" className="rounded bg-red-500/15 px-1.5 py-0.5 text-xs text-red-400">Sale</span>}
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="relative inline-block">
                    <button
                      onClick={() => setOpenMenu(openMenu === product.id ? null : product.id)}
                      className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                    {openMenu === product.id && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setOpenMenu(null)} />
                        <div className="absolute right-0 top-8 z-50 w-44 rounded-xl border border-white/10 bg-[#1a0f2e] py-1 shadow-xl">
                          <MenuItem icon={Edit} label="Edit" onClick={() => handleAction(product, 'edit')} />
                          <MenuItem icon={Copy} label="Duplicate" onClick={() => handleAction(product, 'duplicate')} />
                          {product.isHidden ? (
                            <MenuItem icon={Eye} label="Publish" onClick={() => handleAction(product, 'publish')} />
                          ) : (
                            <MenuItem icon={EyeOff} label="Hide" onClick={() => handleAction(product, 'hide')} />
                          )}
                          <MenuItem icon={Archive} label="Archive" onClick={() => handleAction(product, 'archive')} />
                          <div className="my-1 border-t border-white/10" />
                          <MenuItem icon={Trash2} label="Delete" onClick={() => handleAction(product, 'delete')} danger />
                        </div>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center">
            <Package className="h-10 w-10 text-white/30" />
            <p className="mt-3 text-sm text-white/50">No products found</p>
          </div>
        )}
      </div>

      {/* Edit Dialog */}
      {editOpen && (
        <ProductEditDialog
          product={editingProduct}
          onClose={() => { setEditOpen(false); setEditingProduct(null); }}
          onSave={(p) => {
            if (editingProduct) {
              setProductList((prev) => prev.map((x) => x.id === p.id ? p : x));
              toast({ title: 'Product updated', description: p.name });
            } else {
              setProductList((prev) => [{ ...p, id: `p${Date.now()}` }, ...prev]);
              toast({ title: 'Product created', description: p.name });
            }
            setEditOpen(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
}

function MenuItem({ icon: Icon, label, onClick, danger }: { icon: typeof Edit; label: string; onClick: () => void; danger?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={cn('flex w-full items-center gap-2.5 px-3 py-2 text-sm transition-colors', danger ? 'text-red-400 hover:bg-red-500/10' : 'text-white/80 hover:bg-white/5')}
    >
      <Icon className="h-3.5 w-3.5" /> {label}
    </button>
  );
}

function ProductEditDialog({ product, onClose, onSave }: { product: Product | null; onClose: () => void; onSave: (p: Product) => void }) {
  const [form, setForm] = useState<Product>(
    product ?? {
      id: '', name: '', slug: '', brand: 'ROKA Couture', category: 'dresses',
      price: 0, oldPrice: undefined, currency: 'EGP', rating: 0, reviewCount: 0,
      images: [], colors: [], sizes: [], description: '', details: [],
      inStock: true, stockCount: 0, tags: [],
      isBestSeller: false, isNewArrival: false, isOnOffer: false, isTrending: false, isFeatured: false,
      discount: 0, isHidden: false, isArchived: false,
    } as Product,
  );

  const update = (field: keyof Product, value: unknown) => setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-white/10 bg-[#1a0f2e] text-white">
        <DialogHeader>
          <DialogTitle className="text-white">{product ? 'Edit Product' : 'Add New Product'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Images */}
          <div>
            <Label className="text-white/80">Product Images</Label>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {form.images.map((img, i) => (
                <div key={i} className="group relative aspect-square overflow-hidden rounded-lg border border-white/10 bg-white/5">
                  <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                  <button onClick={() => update('images', form.images.filter((_, idx) => idx !== i))} className="absolute right-1 top-1 rounded-full bg-black/60 p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="h-3 w-3 text-white" />
                  </button>
                  {i === 0 && <span className="absolute bottom-1 left-1 rounded bg-gold/80 px-1 text-[10px] font-medium text-black">Main</span>}
                </div>
              ))}
              <button className="flex aspect-square items-center justify-center rounded-lg border border-dashed border-white/20 text-white/40 hover:border-gold/40 hover:text-gold/60 transition-colors">
                <Upload className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-1 text-xs text-white/40">First image is the main image. Drag to reorder.</p>
          </div>

          {/* Name + Slug */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label className="text-white/80">Product Name</Label>
              <Input value={form.name} onChange={(e) => update('name', e.target.value)} className="mt-1.5 border-white/10 bg-white/5 text-white" />
            </div>
            <div>
              <Label className="text-white/80">Slug</Label>
              <Input value={form.slug} onChange={(e) => update('slug', e.target.value)} className="mt-1.5 border-white/10 bg-white/5 text-white" />
            </div>
          </div>

          {/* Brand + Category */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label className="text-white/80">Brand</Label>
              <Input value={form.brand} onChange={(e) => update('brand', e.target.value)} className="mt-1.5 border-white/10 bg-white/5 text-white" />
            </div>
            <div>
              <Label className="text-white/80">Category</Label>
              <Select value={form.category} onValueChange={(v) => update('category', v)}>
                <SelectTrigger className="mt-1.5 border-white/10 bg-white/5 text-white"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => <SelectItem key={c.id} value={c.slug}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Price + Old Price */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <Label className="text-white/80">Price (EGP)</Label>
              <Input type="number" value={form.price} onChange={(e) => update('price', Number(e.target.value))} className="mt-1.5 border-white/10 bg-white/5 text-white" />
            </div>
            <div>
              <Label className="text-white/80">Old Price (EGP)</Label>
              <Input type="number" value={form.oldPrice ?? ''} onChange={(e) => update('oldPrice', e.target.value ? Number(e.target.value) : undefined)} className="mt-1.5 border-white/10 bg-white/5 text-white" />
            </div>
            <div>
              <Label className="text-white/80">Stock Count</Label>
              <Input type="number" value={form.stockCount} onChange={(e) => update('stockCount', Number(e.target.value))} className="mt-1.5 border-white/10 bg-white/5 text-white" />
            </div>
          </div>

          {/* Colors + Sizes */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label className="text-white/80">Colors (comma-separated hex)</Label>
              <Input value={form.colors.join(', ')} onChange={(e) => update('colors', e.target.value.split(',').map(c => c.trim()).filter(Boolean))} className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="#4a1d6e, #0d0d0d" />
            </div>
            <div>
              <Label className="text-white/80">Sizes (comma-separated)</Label>
              <Input value={form.sizes.join(', ')} onChange={(e) => update('sizes', e.target.value.split(',').map(s => s.trim()).filter(Boolean))} className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="XS, S, M, L, XL" />
            </div>
          </div>

          {/* Description */}
          <div>
            <Label className="text-white/80">Description</Label>
            <Textarea value={form.description} onChange={(e) => update('description', e.target.value)} rows={3} className="mt-1.5 border-white/10 bg-white/5 text-white" />
          </div>

          {/* Tags */}
          <div>
            <Label className="text-white/80">Tags (comma-separated)</Label>
            <Input value={form.tags.join(', ')} onChange={(e) => update('tags', e.target.value.split(',').map(t => t.trim()).filter(Boolean))} className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="evening, luxury, velvet" />
          </div>

          {/* Flags */}
          <div>
            <Label className="text-white/80">Product Flags</Label>
            <div className="mt-2 flex flex-wrap gap-2">
              {([
                { key: 'isBestSeller', label: 'Best Seller' },
                { key: 'isNewArrival', label: 'New Arrival' },
                { key: 'isTrending', label: 'Trending' },
                { key: 'isFeatured', label: 'Featured' },
                { key: 'isOnOffer', label: 'On Offer' },
              ] as const).map((flag) => (
                <button
                  key={flag.key}
                  onClick={() => update(flag.key, !form[flag.key])}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                    form[flag.key]
                      ? 'border-gold/40 bg-gold/15 text-gold'
                      : 'border-white/15 text-white/50 hover:text-white/80',
                  )}
                >
                  {flag.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="border-white/15 text-white/70">Cancel</Button>
          <Button onClick={() => onSave(form)} className="bg-gold text-gold-foreground hover:bg-gold/90">
            {product ? 'Save Changes' : 'Create Product'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
