'use client';

import { useState } from 'react';
import { Bell, ShoppingBag, Tag, Info, Check } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { mockNotifications } from '@/lib/data/orders';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const typeConfig = {
  order: { icon: ShoppingBag, color: 'text-primary bg-primary/15' },
  offer: { icon: Tag, color: 'text-gold bg-gold/15' },
  system: { icon: Info, color: 'text-accent bg-accent/15' },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <PageShell>
      <div className="mx-auto max-w-2xl px-4 lg:px-8 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="h-7 w-7 text-primary" />
            <h1 className="font-display text-3xl font-bold lg:text-4xl">Notifications</h1>
          </div>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllRead} className="text-primary">
              <Check className="mr-1 h-4 w-4" /> Mark all read
            </Button>
          )}
        </div>

        {unreadCount > 0 && (
          <p className="mt-1 text-sm text-muted-foreground">{unreadCount} unread</p>
        )}

        <div className="mt-6 space-y-3">
          {notifications.map((n) => {
            const cfg = typeConfig[n.type];
            const Icon = cfg.icon;
            return (
              <div
                key={n.id}
                className={cn(
                  'flex gap-4 rounded-2xl border p-4 transition-colors',
                  n.read ? 'border-border/60 bg-card' : 'border-primary/30 bg-primary/5',
                )}
              >
                <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-full', cfg.color)}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold">{n.title}</p>
                    {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{n.body}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {new Date(n.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
