'use client';

import { useState } from 'react';
import { Plus, Tag, Clock, Sparkles, Edit, Trash2, Calendar, Percent, DollarSign, Zap } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  maxUses: number;
  used: number;
  expiry: string;
  active: boolean;
}

interface FlashSale {
  id: string;
  name: string;
  discount: number;
  start: string;
  end: string;
  products: number;
  active: boolean;
}

interface Campaign {
  id: string;
  name: string;
  type: 'seasonal' | 'featured';
  banner: string;
  active: boolean;
}

const initialCoupons: Coupon[] = [
  { id: 'cp1', code: 'WELCOME10', type: 'percentage', value: 10, minOrder: 0, maxUses: 100, used: 34, expiry: '2024-12-31', active: true },
  { id: 'cp2', code: 'SUMMER500', type: 'fixed', value: 500, minOrder: 2000, maxUses: 50, used: 12, expiry: '2024-08-31', active: true },
  { id: 'cp3', code: 'VIP15', type: 'percentage', value: 15, minOrder: 1000, maxUses: 200, used: 87, expiry: '2024-12-31', active: true },
  { id: 'cp4', code: 'FLASH20', type: 'percentage', value: 20, minOrder: 500, maxUses: 30, used: 30, expiry: '2024-07-15', active: false },
];

const initialFlashSales: FlashSale[] = [
  { id: 'fs1', name: 'Summer Flash Sale', discount: 40, start: '2024-07-01', end: '2024-07-10', products: 12, active: true },
  { id: 'fs2', name: 'Eid Special', discount: 25, start: '2024-06-15', end: '2024-06-20', products: 8, active: false },
];

const initialCampaigns: Campaign[] = [
  { id: 'ca1', name: 'Summer Collection 2024', type: 'seasonal', banner: 'Summer Banner', active: true },
  { id: 'ca2', name: 'Featured: Luxury Perfumes', type: 'featured', banner: 'Perfume Spotlight', active: true },
];

type Tab = 'coupons' | 'flash' | 'campaigns';

export default function AdminPromotionsPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState<Tab>('coupons');
  const [coupons, setCoupons] = useState(initialCoupons);
  const [flashSales, setFlashSales] = useState(initialFlashSales);
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [dialogOpen, setDialogOpen] = useState(false);

  const toggleCoupon = (id: string) => setCoupons((prev) => prev.map((c) => c.id === id ? { ...c, active: !c.active } : c));
  const deleteCoupon = (id: string) => { setCoupons((prev) => prev.filter((c) => c.id !== id)); toast({ title: 'Coupon deleted', variant: 'destructive' }); };
  const toggleFlash = (id: string) => setFlashSales((prev) => prev.map((f) => f.id === id ? { ...f, active: !f.active } : f));
  const deleteFlash = (id: string) => { setFlashSales((prev) => prev.filter((f) => f.id !== id)); toast({ title: 'Flash sale deleted', variant: 'destructive' }); };
  const toggleCampaign = (id: string) => setCampaigns((prev) => prev.map((c) => c.id === id ? { ...c, active: !c.active } : c));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-white lg:text-3xl">Promotions</h1>
          <p className="mt-1 text-sm text-white/50">Manage coupons, flash sales, and marketing campaigns</p>
        </div>
        <Button onClick={() => setDialogOpen(true)} className="bg-gold text-gold-foreground hover:bg-gold/90">
          <Plus className="mr-1.5 h-4 w-4" /> Create {tab === 'coupons' ? 'Coupon' : tab === 'flash' ? 'Flash Sale' : 'Campaign'}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl border border-white/10 bg-white/[0.02] p-1">
        {([
          { key: 'coupons', label: 'Coupons', icon: Tag },
          { key: 'flash', label: 'Flash Sales', icon: Zap },
          { key: 'campaigns', label: 'Campaigns', icon: Sparkles },
        ] as const).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                tab === t.key ? 'bg-gold/15 text-gold' : 'text-white/50 hover:text-white',
              )}
            >
              <Icon className="h-4 w-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* Coupons */}
      {tab === 'coupons' && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {coupons.map((c) => (
            <div key={c.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    {c.type === 'percentage' ? <Percent className="h-4 w-4 text-gold" /> : <DollarSign className="h-4 w-4 text-gold" />}
                    <p className="font-display text-lg font-bold text-white">{c.code}</p>
                  </div>
                  <p className="mt-1 text-sm text-gold">{c.type === 'percentage' ? `${c.value}% off` : `${formatPrice(c.value)} off`}</p>
                </div>
                {c.active ? <Badge className="border-emerald-500/30 bg-emerald-500/15 text-emerald-400">Active</Badge> : <Badge variant="outline" className="border-white/15 text-white/40">Inactive</Badge>}
              </div>
              <div className="mt-4 space-y-1.5 text-xs text-white/50">
                <div className="flex justify-between"><span>Min Order</span><span className="text-white/70">{formatPrice(c.minOrder)}</span></div>
                <div className="flex justify-between"><span>Used</span><span className="text-white/70">{c.used} / {c.maxUses}</span></div>
                <div className="flex justify-between"><span>Expires</span><span className="text-white/70">{new Date(c.expiry).toLocaleDateString('en-GB')}</span></div>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gold/60" style={{ width: `${(c.used / c.maxUses) * 100}%` }} />
              </div>
              <div className="mt-4 flex gap-2 border-t border-white/5 pt-3">
                <button onClick={() => toggleCoupon(c.id)} className="flex-1 rounded-lg bg-white/5 py-1.5 text-xs text-white/70 hover:bg-white/10">{c.active ? 'Deactivate' : 'Activate'}</button>
                <button onClick={() => deleteCoupon(c.id)} className="rounded-lg p-1.5 text-red-400/60 hover:bg-red-500/10"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Flash Sales */}
      {tab === 'flash' && (
        <div className="space-y-3">
          {flashSales.map((f) => (
            <div key={f.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-red-500/20 to-orange-500/10">
                  <Zap className="h-5 w-5 text-orange-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">{f.name}</p>
                  <p className="text-xs text-white/50">{f.products} products · {f.discount}% discount</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs text-white/50">{new Date(f.start).toLocaleDateString('en-GB')} → {new Date(f.end).toLocaleDateString('en-GB')}</p>
                </div>
                {f.active ? <Badge className="border-emerald-500/30 bg-emerald-500/15 text-emerald-400">Active</Badge> : <Badge variant="outline" className="border-white/15 text-white/40">Ended</Badge>}
                <button onClick={() => toggleFlash(f.id)} className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-white/70 hover:bg-white/10">{f.active ? 'End' : 'Restart'}</button>
                <button onClick={() => deleteFlash(f.id)} className="rounded-lg p-1.5 text-red-400/60 hover:bg-red-500/10"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Campaigns */}
      {tab === 'campaigns' && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((c) => (
            <div key={c.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-gold/10">
                    {c.type === 'seasonal' ? <Calendar className="h-5 w-5 text-violet-400" /> : <Sparkles className="h-5 w-5 text-gold" />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{c.name}</p>
                    <p className="text-xs text-white/40 capitalize">{c.type}</p>
                  </div>
                </div>
                {c.active ? <Badge className="border-emerald-500/30 bg-emerald-500/15 text-emerald-400">Active</Badge> : <Badge variant="outline" className="border-white/15 text-white/40">Inactive</Badge>}
              </div>
              <p className="mt-3 text-xs text-white/50">Banner: {c.banner}</p>
              <div className="mt-4 flex gap-2 border-t border-white/5 pt-3">
                <button onClick={() => toggleCampaign(c.id)} className="flex-1 rounded-lg bg-white/5 py-1.5 text-xs text-white/70 hover:bg-white/10">{c.active ? 'Deactivate' : 'Activate'}</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Dialog */}
      {dialogOpen && (
        <Dialog open onOpenChange={() => setDialogOpen(false)}>
          <DialogContent className="max-w-lg border-white/10 bg-[#1a0f2e] text-white">
            <DialogHeader>
              <DialogTitle className="text-white">Create {tab === 'coupons' ? 'Coupon' : tab === 'flash' ? 'Flash Sale' : 'Campaign'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {tab === 'coupons' && (
                <>
                  <div><Label className="text-white/80">Coupon Code</Label><Input className="mt-1.5 border-white/10 bg-white/5 text-white uppercase" placeholder="SUMMER20" /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><Label className="text-white/80">Type</Label><Select><SelectTrigger className="mt-1.5 border-white/10 bg-white/5 text-white"><SelectValue placeholder="Select type" /></SelectTrigger><SelectContent><SelectItem value="percentage">Percentage</SelectItem><SelectItem value="fixed">Fixed Amount</SelectItem></SelectContent></Select></div>
                    <div><Label className="text-white/80">Value</Label><Input type="number" className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="20" /></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><Label className="text-white/80">Min Order (EGP)</Label><Input type="number" className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="0" /></div>
                    <div><Label className="text-white/80">Max Uses</Label><Input type="number" className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="100" /></div>
                  </div>
                  <div><Label className="text-white/80">Expiry Date</Label><Input type="date" className="mt-1.5 border-white/10 bg-white/5 text-white" /></div>
                </>
              )}
              {tab === 'flash' && (
                <>
                  <div><Label className="text-white/80">Sale Name</Label><Input className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="Summer Flash Sale" /></div>
                  <div><Label className="text-white/80">Discount %</Label><Input type="number" className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="40" /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><Label className="text-white/80">Start Date</Label><Input type="date" className="mt-1.5 border-white/10 bg-white/5 text-white" /></div>
                    <div><Label className="text-white/80">End Date</Label><Input type="date" className="mt-1.5 border-white/10 bg-white/5 text-white" /></div>
                  </div>
                </>
              )}
              {tab === 'campaigns' && (
                <>
                  <div><Label className="text-white/80">Campaign Name</Label><Input className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="Summer Collection 2024" /></div>
                  <div><Label className="text-white/80">Type</Label><Select><SelectTrigger className="mt-1.5 border-white/10 bg-white/5 text-white"><SelectValue placeholder="Select type" /></SelectTrigger><SelectContent><SelectItem value="seasonal">Seasonal</SelectItem><SelectItem value="featured">Featured</SelectItem></SelectContent></Select></div>
                  <div><Label className="text-white/80">Banner URL</Label><Input className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="https://..." /></div>
                </>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-white/15 text-white/70">Cancel</Button>
              <Button onClick={() => { setDialogOpen(false); toast({ title: 'Created successfully' }); }} className="bg-gold text-gold-foreground hover:bg-gold/90">Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
