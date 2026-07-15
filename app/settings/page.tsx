'use client';

import { useState } from 'react';
import { Bell, Globe, Moon, Shield, Mail, Smartphone, ChevronRight } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SettingsPage() {
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [offers, setOffers] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 lg:px-8 py-8">
        <h1 className="font-display text-3xl font-bold lg:text-4xl">Settings</h1>

        {/* Account */}
        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Account</h2>
          <div className="mt-3 rounded-2xl border border-border/60 bg-card divide-y divide-border/60">
            <div className="p-5">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue="Roka Customer" className="mt-1.5" />
            </div>
            <div className="p-5">
              <Label htmlFor="email">Email</Label>
              <div className="mt-1.5 flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <Input id="email" type="email" defaultValue="roka@example.com" />
              </div>
            </div>
            <div className="p-5">
              <Label htmlFor="phone">Phone</Label>
              <div className="mt-1.5 flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-muted-foreground" />
                <Input id="phone" type="tel" defaultValue="+20 100 000 0000" />
              </div>
            </div>
          </div>
        </section>

        {/* Preferences */}
        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Preferences</h2>
          <div className="mt-3 rounded-2xl border border-border/60 bg-card divide-y divide-border/60">
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">Language</p>
                  <p className="text-xs text-muted-foreground">App display language</p>
                </div>
              </div>
              <Select defaultValue="en">
                <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="ar">العربية</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-3">
                <Moon className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">Dark Mode</p>
                  <p className="text-xs text-muted-foreground">Luxury dark theme</p>
                </div>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Notifications</h2>
          <div className="mt-3 rounded-2xl border border-border/60 bg-card divide-y divide-border/60">
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">Push Notifications</p>
                  <p className="text-xs text-muted-foreground">Order updates & alerts</p>
                </div>
              </div>
              <Switch checked={pushNotif} onCheckedChange={setPushNotif} />
            </div>
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">Email Notifications</p>
                  <p className="text-xs text-muted-foreground">Receipts & confirmations</p>
                </div>
              </div>
              <Switch checked={emailNotif} onCheckedChange={setEmailNotif} />
            </div>
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">Offers & Promotions</p>
                  <p className="text-xs text-muted-foreground">Exclusive deals & new arrivals</p>
                </div>
              </div>
              <Switch checked={offers} onCheckedChange={setOffers} />
            </div>
          </div>
        </section>

        <Button className="mt-8 rounded-full">Save Changes</Button>
      </div>
    </PageShell>
  );
}
