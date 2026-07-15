'use client';

import { useState } from 'react';
import { Mail, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export function Newsletter() {
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setEmail('');
      toast({ title: 'Subscribed!', description: 'You\'ll receive exclusive offers and new arrival alerts.' });
    }, 800);
  };

  return (
    <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-14">
      <div className="relative overflow-hidden rounded-3xl luxury-gradient p-8 lg:p-14">
        <div className="absolute inset-0 bg-luxury-radial opacity-50" />
        <div className="relative mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 px-4 py-1.5 text-xs font-semibold text-gold">
            <Sparkles className="h-3.5 w-3.5" /> Join the ROKA Circle
          </div>
          <h2 className="mt-5 font-display text-3xl font-bold lg:text-4xl">
            Exclusive offers, delivered to your inbox
          </h2>
          <p className="mt-3 text-foreground/70">
            Subscribe to receive early access to new arrivals, members-only offers, and beauty tips from our experts.
          </p>
          <form onSubmit={handleSubmit} className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 rounded-full bg-background/60"
              />
            </div>
            <Button type="submit" size="lg" className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90" disabled={loading}>
              {loading ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </form>
          <p className="mt-3 text-xs text-muted-foreground">
            By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
