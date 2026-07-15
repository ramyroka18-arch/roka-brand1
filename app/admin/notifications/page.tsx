'use client';

import { useState } from 'react';
import { Bell, Send, Users, User, Tag, Crown, Clock, Zap, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

type Audience = 'all' | 'specific' | 'category' | 'membership';
type Schedule = 'instant' | 'scheduled';

const recentNotifications = [
  { id: 'n1', title: 'Flash Sale Live!', body: 'Up to 40% off on selected items. Shop now!', audience: 'All Users', sent: '2024-07-07 10:30', status: 'delivered' },
  { id: 'n2', title: 'New Arrival', body: 'Check out our latest summer collection', audience: 'Gold Members', sent: '2024-07-06 14:00', status: 'delivered' },
  { id: 'n3', title: 'Order Confirmed', body: 'Your order #RB482910 has been confirmed', audience: 'Specific User', sent: '2024-07-07 09:15', status: 'delivered' },
  { id: 'n4', title: 'Weekend Special', body: 'Exclusive offers for Platinum members', audience: 'Platinum Members', sent: '2024-07-05 18:00', status: 'delivered' },
];

export default function AdminNotificationsPage() {
  const { toast } = useToast();
  const [audience, setAudience] = useState<Audience>('all');
  const [schedule, setSchedule] = useState<Schedule>('instant');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = () => {
    if (!title || !body) {
      toast({ title: 'Missing fields', description: 'Please enter title and message.', variant: 'destructive' });
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast({ title: schedule === 'scheduled' ? 'Notification scheduled' : 'Notification sent', description: `Sent to ${audience === 'all' ? 'all users' : audience}.` });
      setTitle('');
      setBody('');
    }, 1000);
  };

  const audienceOptions = [
    { key: 'all' as const, label: 'All Users', icon: Users, desc: 'Send to every registered user' },
    { key: 'specific' as const, label: 'Specific User', icon: User, desc: 'Send to one user by ID' },
    { key: 'category' as const, label: 'Specific Category', icon: Tag, desc: 'Users interested in a category' },
    { key: 'membership' as const, label: 'Specific Membership', icon: Crown, desc: 'Gold, Silver, Platinum, etc.' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white lg:text-3xl">Notification Center</h1>
        <p className="mt-1 text-sm text-white/50">Send push notifications to your customers</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Compose */}
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h2 className="font-semibold text-white">Compose Notification</h2>

            {/* Audience */}
            <div className="mt-4">
              <Label className="text-white/80">Audience</Label>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {audienceOptions.map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => setAudience(opt.key)}
                      className={cn(
                        'flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition-colors',
                        audience === opt.key ? 'border-gold/40 bg-gold/10 text-gold' : 'border-white/10 text-white/50 hover:border-white/20',
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-xs font-medium">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-white/40">{audienceOptions.find((a) => a.key === audience)?.desc}</p>
            </div>

            {/* Conditional fields */}
            {audience === 'specific' && (
              <div className="mt-4">
                <Label className="text-white/80">User ID or Phone</Label>
                <Input className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="01012345678" />
              </div>
            )}
            {audience === 'category' && (
              <div className="mt-4">
                <Label className="text-white/80">Category</Label>
                <Select><SelectTrigger className="mt-1.5 border-white/10 bg-white/5 text-white"><SelectValue placeholder="Select category" /></SelectTrigger><SelectContent><SelectItem value="dresses">Dresses</SelectItem><SelectItem value="perfumes">Perfumes</SelectItem><SelectItem value="makeup">Makeup</SelectItem></SelectContent></Select>
              </div>
            )}
            {audience === 'membership' && (
              <div className="mt-4">
                <Label className="text-white/80">Membership Level</Label>
                <Select><SelectTrigger className="mt-1.5 border-white/10 bg-white/5 text-white"><SelectValue placeholder="Select level" /></SelectTrigger><SelectContent><SelectItem value="bronze">Bronze</SelectItem><SelectItem value="silver">Silver</SelectItem><SelectItem value="gold">Gold</SelectItem><SelectItem value="platinum">Platinum</SelectItem></SelectContent></Select>
              </div>
            )}

            {/* Title + Body */}
            <div className="mt-4">
              <Label className="text-white/80">Title</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="Flash Sale Live!" />
            </div>
            <div className="mt-4">
              <Label className="text-white/80">Message</Label>
              <Textarea value={body} onChange={(e) => setBody(e.target.value)} rows={3} className="mt-1.5 border-white/10 bg-white/5 text-white" placeholder="Up to 40% off on selected items..." />
            </div>

            {/* Schedule */}
            <div className="mt-4">
              <Label className="text-white/80">Schedule</Label>
              <div className="mt-2 flex gap-2">
                <button onClick={() => setSchedule('instant')} className={cn('flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors', schedule === 'instant' ? 'border-gold/40 bg-gold/10 text-gold' : 'border-white/10 text-white/50')}>
                  <Zap className="h-4 w-4" /> Instant
                </button>
                <button onClick={() => setSchedule('scheduled')} className={cn('flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors', schedule === 'scheduled' ? 'border-gold/40 bg-gold/10 text-gold' : 'border-white/10 text-white/50')}>
                  <Clock className="h-4 w-4" /> Scheduled
                </button>
              </div>
              {schedule === 'scheduled' && (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div><Label className="text-white/80">Date</Label><Input type="date" className="mt-1.5 border-white/10 bg-white/5 text-white" /></div>
                  <div><Label className="text-white/80">Time</Label><Input type="time" className="mt-1.5 border-white/10 bg-white/5 text-white" /></div>
                </div>
              )}
            </div>

            <Button onClick={handleSend} disabled={sending} className="mt-5 w-full bg-gold text-gold-foreground hover:bg-gold/90">
              {sending ? 'Sending...' : schedule === 'scheduled' ? 'Schedule Notification' : 'Send Now'}
              {!sending && <Send className="ml-2 h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* History */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <h2 className="font-semibold text-white">Recent Notifications</h2>
          <div className="mt-4 space-y-3">
            {recentNotifications.map((n) => (
              <div key={n.id} className="rounded-xl bg-white/[0.03] p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-white">{n.title}</p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-400"><Check className="h-2.5 w-2.5" /> Sent</span>
                </div>
                <p className="mt-1 text-xs text-white/50 line-clamp-2">{n.body}</p>
                <div className="mt-2 flex items-center justify-between text-[10px] text-white/40">
                  <span>{n.audience}</span>
                  <span>{n.sent}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
