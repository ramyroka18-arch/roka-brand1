'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Plus, Edit, Trash2, Eye, EyeOff, GripVertical, FolderTree, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { categories as initialCategories } from '@/lib/data/categories';
import type { Category } from '@/lib/types';

export default function AdminCategoriesPage() {
  const { toast } = useToast();
  const [catList, setCatList] = useState<Category[]>(initialCategories);
  const [editOpen, setEditOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);

  const handleSave = (cat: Category) => {
    if (editingCat) {
      setCatList((prev) => prev.map((c) => c.id === cat.id ? cat : c));
      toast({ title: 'Category updated', description: cat.name });
    } else {
      setCatList((prev) => [...prev, { ...cat, id: `c${Date.now()}` }]);
      toast({ title: 'Category created', description: cat.name });
    }
    setEditOpen(false);
    setEditingCat(null);
  };

  const handleDelete = (cat: Category) => {
    setCatList((prev) => prev.filter((c) => c.id !== cat.id));
    toast({ title: 'Category deleted', description: cat.name, variant: 'destructive' });
  };

  const toggleFeatured = (cat: Category) => {
    setCatList((prev) => prev.map((c) => c.id === cat.id ? { ...c, featured: !c.featured } : c));
  };

  const moveCategory = (index: number, dir: 'up' | 'down') => {
    if (dir === 'up' && index === 0) return;
    if (dir === 'down' && index === catList.length - 1) return;
    const newList = [...catList];
    const swapIndex = dir === 'up' ? index - 1 : index + 1;
    [newList[index], newList[swapIndex]] = [newList[swapIndex], newList[index]];
    setCatList(newList);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-white lg:text-3xl">Categories</h1>
          <p className="mt-1 text-sm text-white/50">{catList.length} categories · {catList.filter(c => c.featured).length} featured</p>
        </div>
        <Button onClick={() => { setEditingCat(null); setEditOpen(true); }} className="bg-gold text-gold-foreground hover:bg-gold/90">
          <Plus className="mr-1.5 h-4 w-4" /> Add Category
        </Button>
      </div>

      {/* Category Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {catList.map((cat, i) => (
          <div key={cat.id} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <div className="flex items-start gap-3">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white/5">
                {cat.image && <Image src={cat.image} alt={cat.name} fill className="object-cover" sizes="64px" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{cat.icon}</span>
                  <p className="text-sm font-semibold text-white truncate">{cat.name}</p>
                </div>
                <p className="mt-0.5 text-xs text-white/40 truncate">{cat.description}</p>
                <div className="mt-2 flex items-center gap-2">
                  {cat.featured ? (
                    <Badge className="border-gold/30 bg-gold/15 text-gold">Featured</Badge>
                  ) : (
                    <Badge variant="outline" className="border-white/15 text-white/40">Hidden</Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-3 flex items-center gap-1.5 border-t border-white/5 pt-3">
              <button onClick={() => moveCategory(i, 'up')} className="rounded-lg p-1.5 text-white/40 hover:bg-white/5 hover:text-white" title="Move up">
                <GripVertical className="h-3.5 w-3.5 rotate-180" />
              </button>
              <button onClick={() => moveCategory(i, 'down')} className="rounded-lg p-1.5 text-white/40 hover:bg-white/5 hover:text-white" title="Move down">
                <GripVertical className="h-3.5 w-3.5" />
              </button>
              <div className="flex-1" />
              <button onClick={() => toggleFeatured(cat)} className="rounded-lg p-1.5 text-white/60 hover:bg-white/5 hover:text-white" title={cat.featured ? 'Disable' : 'Enable'}>
                {cat.featured ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              </button>
              <button onClick={() => { setEditingCat(cat); setEditOpen(true); }} className="rounded-lg p-1.5 text-white/60 hover:bg-white/5 hover:text-white" title="Edit">
                <Edit className="h-3.5 w-3.5" />
              </button>
              <button onClick={() => handleDelete(cat)} className="rounded-lg p-1.5 text-red-400/60 hover:bg-red-500/10 hover:text-red-400" title="Delete">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {catList.length === 0 && (
        <div className="flex flex-col items-center py-16 text-center">
          <FolderTree className="h-10 w-10 text-white/30" />
          <p className="mt-3 text-sm text-white/50">No categories yet</p>
        </div>
      )}

      {/* Edit Dialog */}
      {editOpen && (
        <CategoryEditDialog
          category={editingCat}
          onClose={() => { setEditOpen(false); setEditingCat(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

function CategoryEditDialog({ category, onClose, onSave }: { category: Category | null; onClose: () => void; onSave: (c: Category) => void }) {
  const [form, setForm] = useState<Category>(
    category ?? { id: '', name: '', slug: '', icon: '', image: '', description: '', featured: true },
  );

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg border-white/10 bg-[#1a0f2e] text-white">
        <DialogHeader>
          <DialogTitle className="text-white">{category ? 'Edit Category' : 'Add Category'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label className="text-white/80">Name</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 border-white/10 bg-white/5 text-white" />
            </div>
            <div>
              <Label className="text-white/80">Slug</Label>
              <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="mt-1.5 border-white/10 bg-white/5 text-white" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label className="text-white/80">Icon (emoji)</Label>
              <Input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="👗" />
            </div>
            <div>
              <Label className="text-white/80">Image URL</Label>
              <Input value={form.image ?? ''} onChange={(e) => setForm({ ...form, image: e.target.value })} className="mt-1.5 border-white/10 bg-white/5 text-white" />
            </div>
          </div>
          <div>
            <Label className="text-white/80">Description</Label>
            <Textarea value={form.description ?? ''} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="mt-1.5 border-white/10 bg-white/5 text-white" />
          </div>
          <label className="flex cursor-pointer items-center gap-3">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="h-4 w-4 rounded accent-gold" />
            <span className="text-sm text-white/80">Featured (visible on homepage)</span>
          </label>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="border-white/15 text-white/70">Cancel</Button>
          <Button onClick={() => onSave(form)} className="bg-gold text-gold-foreground hover:bg-gold/90">
            {category ? 'Save' : 'Create'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
