'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function ContactPage() {
  const { toast } = useToast();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast({ title: 'Message sent!', description: 'We will get back to you within 24 hours.' });
  };

  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-4 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold lg:text-5xl">Get in Touch</h1>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Questions, feedback, or just want to say hello? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            <div className="rounded-2xl border border-border/60 bg-card p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-semibold">Email</h3>
              <p className="mt-1 text-sm text-muted-foreground">care@roka-brand.com</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-card p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Phone className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-semibold">Phone</h3>
              <p className="mt-1 text-sm text-muted-foreground">+20 100 000 0000</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-card p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-semibold">Address</h3>
              <p className="mt-1 text-sm text-muted-foreground">Cairo, Egypt</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="rounded-2xl border border-border/60 bg-card p-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" required className="mt-1.5" placeholder="Your name" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required className="mt-1.5" placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" required className="mt-1.5" placeholder="How can we help?" />
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" required rows={5} className="mt-1.5" placeholder="Tell us more..." />
              </div>
              <Button type="submit" size="lg" className="w-full rounded-full" disabled={sent}>
                {sent ? 'Message Sent' : (<><Send className="mr-2 h-4 w-4" /> Send Message</>)}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
