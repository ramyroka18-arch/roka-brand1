'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { AuthShell } from '@/components/auth/auth-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { registerWithEmail, signInWithGoogle, signInAsGuest } from '@/lib/services/auth-service';

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    setLoading(true);
    const result = await registerWithEmail(email, password, name);
    setLoading(false);
    if (result.success) {
      toast({ title: 'Account created!', description: 'Please check your email to verify your account.' });
      router.push('/login');
    } else {
      toast({ title: 'Registration failed', description: result.error, variant: 'destructive' });
    }
  };

  const handleSocial = async (provider: 'google' | 'guest') => {
    setSocialLoading(provider);
    const result = provider === 'google' ? await signInWithGoogle() : await signInAsGuest();
    setSocialLoading(null);
    if (result.success) {
      toast({ title: 'Welcome to ROKA BRAND!' });
      router.push('/');
    } else {
      toast({ title: 'Sign in failed', description: result.error, variant: 'destructive' });
    }
  };

  return (
    <AuthShell
      title="Create Account"
      subtitle="Join ROKA BRAND and unlock a world of luxury."
      footer={<>Already have an account? <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <div className="mt-1.5 relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="name" name="name" required placeholder="Your full name" className="pl-10" />
          </div>
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <div className="mt-1.5 relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="email" name="email" type="email" required placeholder="you@example.com" className="pl-10" />
          </div>
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <div className="mt-1.5 relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="At least 6 characters"
              className="pl-10 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Toggle password"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" required className="mt-0.5 h-4 w-4 rounded accent-primary" />
          <span className="text-muted-foreground">
            I agree to the <Link href="/terms" className="text-primary hover:underline">Terms</Link> and <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
          </span>
        </label>
        <Button type="submit" size="lg" className="w-full rounded-full" disabled={loading}>
          {loading ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground">or sign up with</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button type="button" variant="outline" className="rounded-full" onClick={() => handleSocial('google')} disabled={socialLoading !== null}>
          {socialLoading === 'google' ? '...' : 'Google'}
        </Button>
        <Button type="button" variant="outline" className="rounded-full" onClick={() => handleSocial('guest')} disabled={socialLoading !== null}>
          {socialLoading === 'guest' ? '...' : 'Continue as Guest'}
        </Button>
      </div>
    </AuthShell>
  );
}
