'use client';

import { useState } from 'react';
import {
  Search, Users, Mail, Phone, MapPin, ShoppingBag, Star, Ban,
  Trash2, Eye, ChevronRight, Crown, Gift,
} from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  governorate: string;
  city: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  rewardPoints: number;
  membership: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  lastLogin: string;
  joined: string;
  blocked: boolean;
  wishlistCount: number;
}

const mockCustomers: AdminCustomer[] = [
  { id: 'u1', name: 'Sara Ahmed', email: 'sara.ahmed@email.com', phone: '01012345678', governorate: 'Cairo', city: 'Nasr City', address: '12 Abbas El-Akkad St', totalOrders: 24, totalSpent: 48500, rewardPoints: 485, membership: 'Gold', lastLogin: '2024-07-06', joined: '2023-11-15', blocked: false, wishlistCount: 8 },
  { id: 'u2', name: 'Mariam Hassan', email: 'mariam.h@email.com', phone: '01098765432', governorate: 'Giza', city: 'Dokki', address: '45 Tahrir St', totalOrders: 12, totalSpent: 18900, rewardPoints: 189, membership: 'Silver', lastLogin: '2024-07-05', joined: '2024-01-20', blocked: false, wishlistCount: 3 },
  { id: 'u3', name: 'Nour El-Din', email: 'nour.eldin@email.com', phone: '01155667788', governorate: 'Alexandria', city: 'Smouha', address: '78 El-Geish Rd', totalOrders: 5, totalSpent: 4200, rewardPoints: 42, membership: 'Bronze', lastLogin: '2024-07-03', joined: '2024-04-10', blocked: false, wishlistCount: 1 },
  { id: 'u4', name: 'Yasmin Omar', email: 'yasmin.omar@email.com', phone: '01233445566', governorate: 'Cairo', city: 'Maadi', address: '23 Road 9', totalOrders: 38, totalSpent: 92300, rewardPoints: 923, membership: 'Platinum', lastLogin: '2024-07-07', joined: '2023-08-05', blocked: false, wishlistCount: 15 },
  { id: 'u5', name: 'Fatma Ali', email: 'fatma.ali@email.com', phone: '01099887766', governorate: 'Dakahlia', city: 'Mansoura', address: '56 Gomhouria St', totalOrders: 2, totalSpent: 1299, rewardPoints: 13, membership: 'Bronze', lastLogin: '2024-06-28', joined: '2024-06-15', blocked: false, wishlistCount: 0 },
  { id: 'u6', name: 'Heba Mostafa', email: 'heba.m@email.com', phone: '01122334455', governorate: 'Cairo', city: 'Heliopolis', address: '90 El-Mirri St', totalOrders: 0, totalSpent: 0, rewardPoints: 0, membership: 'Bronze', lastLogin: '2024-07-01', joined: '2024-07-01', blocked: true, wishlistCount: 5 },
];

const membershipColors: Record<string, string> = {
  Bronze: 'border-amber-700/30 bg-amber-700/15 text-amber-600',
  Silver: 'border-gray-400/30 bg-gray-400/15 text-gray-300',
  Gold: 'border-gold/30 bg-gold/15 text-gold',
  Platinum: 'border-violet-400/30 bg-violet-400/15 text-violet-300',
};

export default function AdminCustomersPage() {
  const { toast } = useToast();
  const [customers, setCustomers] = useState(mockCustomers);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<AdminCustomer | null>(null);

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search),
  );

  const handleBlock = (c: AdminCustomer) => {
    setCustomers((prev) => prev.map((x) => x.id === c.id ? { ...x, blocked: !x.blocked } : x));
    setSelected(null);
    toast({ title: c.blocked ? 'Customer unblocked' : 'Customer blocked', description: c.name, variant: c.blocked ? 'default' : 'destructive' });
  };

  const handleDelete = (c: AdminCustomer) => {
    setCustomers((prev) => prev.filter((x) => x.id !== c.id));
    setSelected(null);
    toast({ title: 'Customer deleted', description: c.name, variant: 'destructive' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white lg:text-3xl">Customers</h1>
        <p className="mt-1 text-sm text-white/50">{customers.length} customers · {customers.filter(c => !c.blocked).length} active</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, email, or phone..." className="border-white/10 bg-white/5 pl-10 text-white placeholder:text-white/40" />
      </div>

      {/* Customer Table */}
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-white/40">
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Contact</th>
              <th className="px-4 py-3 font-medium">Orders</th>
              <th className="px-4 py-3 font-medium">Total Spent</th>
              <th className="px-4 py-3 font-medium">Membership</th>
              <th className="px-4 py-3 font-medium">Last Login</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">View</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors cursor-pointer" onClick={() => setSelected(c)}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/30 to-gold/20 text-sm font-bold text-white">
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{c.name}</p>
                      <p className="text-xs text-white/40">Joined {new Date(c.joined).toLocaleDateString('en-GB')}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm text-white/70">{c.phone}</p>
                  <p className="text-xs text-white/40">{c.email}</p>
                </td>
                <td className="px-4 py-3"><span className="text-sm text-white/70">{c.totalOrders}</span></td>
                <td className="px-4 py-3"><span className="text-sm font-medium text-white">{formatPrice(c.totalSpent)}</span></td>
                <td className="px-4 py-3">
                  <span className={cn('inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium', membershipColors[c.membership])}>
                    {c.membership === 'Platinum' && <Crown className="h-3 w-3" />}
                    {c.membership}
                  </span>
                </td>
                <td className="px-4 py-3"><span className="text-xs text-white/50">{new Date(c.lastLogin).toLocaleDateString('en-GB')}</span></td>
                <td className="px-4 py-3">
                  {c.blocked ? (
                    <Badge variant="outline" className="border-red-500/30 text-red-400">Blocked</Badge>
                  ) : (
                    <Badge className="border-emerald-500/30 bg-emerald-500/15 text-emerald-400">Active</Badge>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white"><Eye className="h-4 w-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center">
            <Users className="h-10 w-10 text-white/30" />
            <p className="mt-3 text-sm text-white/50">No customers found</p>
          </div>
        )}
      </div>

      {/* Customer Detail Dialog */}
      {selected && (
        <Dialog open onOpenChange={() => setSelected(null)}>
          <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-white/10 bg-[#1a0f2e] text-white">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-white">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/30 to-gold/20 text-lg font-bold">
                  {selected.name.charAt(0)}
                </div>
                <div>
                  <p>{selected.name}</p>
                  <span className={cn('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium', membershipColors[selected.membership])}>
                    {selected.membership === 'Platinum' && <Crown className="h-3 w-3" />}
                    {selected.membership} Member
                  </span>
                </div>
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-5">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-white/5 p-3 text-center">
                  <ShoppingBag className="mx-auto h-5 w-5 text-violet-400" />
                  <p className="mt-1.5 font-display text-lg font-bold text-white">{selected.totalOrders}</p>
                  <p className="text-xs text-white/40">Orders</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3 text-center">
                  <Star className="mx-auto h-5 w-5 text-gold" />
                  <p className="mt-1.5 font-display text-lg font-bold text-white">{formatPrice(selected.totalSpent)}</p>
                  <p className="text-xs text-white/40">Total Spent</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3 text-center">
                  <Gift className="mx-auto h-5 w-5 text-emerald-400" />
                  <p className="mt-1.5 font-display text-lg font-bold text-white">{selected.rewardPoints}</p>
                  <p className="text-xs text-white/40">Reward Points</p>
                </div>
              </div>

              {/* Contact */}
              <div className="space-y-2 rounded-xl bg-white/5 p-4">
                <div className="flex items-center gap-2 text-sm"><Mail className="h-4 w-4 text-white/40" /><span className="text-white/80">{selected.email}</span></div>
                <div className="flex items-center gap-2 text-sm"><Phone className="h-4 w-4 text-white/40" /><span className="text-white/80">{selected.phone}</span></div>
                <div className="flex items-center gap-2 text-sm"><MapPin className="h-4 w-4 text-white/40" /><span className="text-white/80">{selected.address}, {selected.city}, {selected.governorate}</span></div>
              </div>

              {/* Order History */}
              <div>
                <h3 className="mb-2 text-sm font-semibold text-white/80">Recent Orders</h3>
                <div className="space-y-2">
                  {Array.from({ length: Math.min(3, selected.totalOrders) }).map((_, i) => (
                    <div key={i} className="flex items-center justify-between rounded-xl bg-white/5 p-3">
                      <div>
                        <p className="text-sm font-medium text-white">Order #RB{480000 + i}</p>
                        <p className="text-xs text-white/40">{new Date(2024, 6, 7 - i).toLocaleDateString('en-GB')}</p>
                      </div>
                      <span className="text-sm font-medium text-gold">{formatPrice(Math.round(selected.totalSpent / selected.totalOrders))}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 border-t border-white/10 pt-4">
                <Button onClick={() => handleBlock(selected)} variant="outline" className={cn('flex-1 border-white/15', selected.blocked ? 'text-emerald-400' : 'text-red-400')}>
                  <Ban className="mr-1.5 h-4 w-4" /> {selected.blocked ? 'Unblock' : 'Block'}
                </Button>
                <Button onClick={() => handleDelete(selected)} variant="outline" className="flex-1 border-red-500/20 text-red-400 hover:bg-red-500/10">
                  <Trash2 className="mr-1.5 h-4 w-4" /> Delete
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
