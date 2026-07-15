'use client';

import { useState, useEffect } from 'react';
import { Settings, Wallet, MessageCircle, DollarSign, Truck, Bell, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { getSettings, updateSettings, defaultSettings } from '@/lib/services/admin-settings-service';
import type { AppSettings, DepositType } from '@/lib/types';

export default function AdminSettingsPage() {
  const { toast } = useToast();
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSettings().then(setSettings);
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateSettings(settings);
    setSaving(false);
    toast({ title: 'Settings saved', description: 'All changes have been applied.' });
  };

  const update = (field: keyof AppSettings, value: unknown) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  const updateNotifTemplate = (field: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      notificationTemplates: { ...prev.notificationTemplates, [field]: value },
    }));
  };

  const updateWATemplate = (field: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      whatsappTemplates: { ...prev.whatsappTemplates, [field]: value },
    }));
  };

  return (
    <div className="mx-auto max-w-[1200px]">
        <div className="flex items-center gap-3">
          <Settings className="h-7 w-7 text-gold" />
          <h1 className="font-display text-2xl font-bold text-white lg:text-3xl">Settings</h1>
        </div>

        <form onSubmit={handleSave} className="mt-8 space-y-6">
          {/* Payment Settings */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <div className="flex items-center gap-2">
              <Wallet className="h-5 w-5 text-gold" />
              <h2 className="font-semibold text-lg text-white">Payment & Deposit</h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="wallet">Wallet Number</Label>
                <Input id="wallet" value={settings.walletNumber} onChange={(e) => update('walletNumber', e.target.value)} className="mt-1.5 border-white/10 bg-white/5 text-white font-mono" />
                <p className="mt-1 text-xs text-white/40">Customers transfer deposits to this wallet number.</p>
              </div>
              <div>
                <Label htmlFor="depositType">Deposit Type</Label>
                <Select value={settings.depositType} onValueChange={(v) => update('depositType', v as DepositType)}>
                  <SelectTrigger className="mt-1.5 border-white/10 bg-white/5 text-white"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fixed">Fixed Amount</SelectItem>
                    <SelectItem value="percentage">Percentage of Total</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="depositAmount">
                  {settings.depositType === 'fixed' ? 'Deposit Amount (EGP)' : 'Deposit Percentage (%)'}
                </Label>
                <Input
                  id="depositAmount"
                  type="number"
                  value={settings.depositAmount}
                  onChange={(e) => update('depositAmount', Number(e.target.value))}
                  className="mt-1.5 border-white/10 bg-white/5 text-white"
                />
              </div>
            </div>
          </section>

          {/* WhatsApp Settings */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-gold" />
              <h2 className="font-semibold text-lg text-white">WhatsApp Configuration</h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="adminWa">Admin WhatsApp Number</Label>
                <Input id="adminWa" value={settings.adminWhatsAppNumber} onChange={(e) => update('adminWhatsAppNumber', e.target.value)} className="mt-1.5 border-white/10 bg-white/5 text-white font-mono" />
                <p className="mt-1 text-xs text-white/40">New order alerts are sent to this number.</p>
              </div>
              <div>
                <Label htmlFor="supportPhone">Support Phone</Label>
                <Input id="supportPhone" value={settings.supportPhone} onChange={(e) => update('supportPhone', e.target.value)} className="mt-1.5 border-white/10 bg-white/5 text-white" />
              </div>
            </div>
          </section>

          {/* Shipping Settings */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-gold" />
              <h2 className="font-semibold text-lg text-white">Shipping</h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="shippingFee">Flat Shipping Fee (EGP)</Label>
                <Input id="shippingFee" type="number" value={settings.flatShippingFee} onChange={(e) => update('flatShippingFee', Number(e.target.value))} className="mt-1.5 border-white/10 bg-white/5 text-white" />
              </div>
              <div>
                <Label htmlFor="freeShip">Free Shipping Threshold (EGP)</Label>
                <Input id="freeShip" type="number" value={settings.freeShippingThreshold} onChange={(e) => update('freeShippingThreshold', Number(e.target.value))} className="mt-1.5 border-white/10 bg-white/5 text-white" />
              </div>
            </div>
          </section>

          {/* Notification Templates */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-gold" />
              <h2 className="font-semibold text-lg text-white">Push Notification Templates</h2>
            </div>
            <div className="mt-5 space-y-4">
              {Object.entries(settings.notificationTemplates).map(([key, value]) => (
                <div key={key}>
                  <Label htmlFor={`notif-${key}`} className="capitalize">{key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())}</Label>
                  <Textarea id={`notif-${key}`} value={value} onChange={(e) => updateNotifTemplate(key, e.target.value)} className="mt-1.5 border-white/10 bg-white/5 text-white" rows={2} />
                </div>
              ))}
            </div>
          </section>

          {/* WhatsApp Templates */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-gold" />
              <h2 className="font-semibold text-lg text-white">WhatsApp Message Templates</h2>
            </div>
            <div className="mt-5 space-y-4">
              {Object.entries(settings.whatsappTemplates).map(([key, value]) => (
                <div key={key}>
                  <Label htmlFor={`wa-${key}`} className="capitalize">{key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())}</Label>
                  <Textarea id={`wa-${key}`} value={value} onChange={(e) => updateWATemplate(key, e.target.value)} className="mt-1.5 border-white/10 bg-white/5 text-white" rows={3} />
                </div>
              ))}
            </div>
          </section>

          <div className="sticky bottom-4 flex justify-end">
            <Button type="submit" size="lg" className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90 shadow-lg" disabled={saving}>
              <Save className="mr-2 h-4 w-4" />
              {saving ? 'Saving...' : 'Save All Settings'}
            </Button>
          </div>
        </form>
    </div>
  );
}
