'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { AuthShell } from '@/components/auth/auth-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { signInWithEmail, signInWithGoogle, signInWithApple, signInAsGuest } from '@/lib/services/auth-service';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    setLoading(true);
    const result = await signInWithEmail(email, password, remember);
    setLoading(false);
    if (result.success) {
      toast({ title: 'Welcome back!', description: 'You are now signed in.' });
      router.push('/');
    } else {
      toast({ title: 'Sign in failed', description: result.error, variant: 'destructive' });
    }
  };

  const handleSocial = async (provider: 'google' | 'apple' | 'guest') => {
    setSocialLoading(provider);
    let result;
    if (provider === 'google') result = await signInWithGoogle();
    else if (provider === 'apple') result = await signInWithApple();
    else result = await signInAsGuest();
    setSocialLoading(null);
    if (result.success) {
      toast({
        title: provider === 'guest' ? 'Browsing as guest' : 'Welcome!',
        description: provider === 'guest' ? 'You can browse and add to cart. Sign up to save your data.' : 'You are now signed in.',
      });
      router.push('/');
    } else {
      toast({ title: 'Sign in failed', description: result.error, variant: 'destructive' });
    }
  };

  return (
    <AuthShell
      title="Welcome Back"
      subtitle="Sign in to continue your luxury journey."
      footer={<>Don&apos;t have an account? <Link href="/register" className="font-medium text-primary hover:underline">Create one</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label htmlFor="email">Email</Label>
          <div className="mt-1.5 relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="email" name="email" type="email" required placeholder="you@example.com" className="pl-10" />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link href="/forgot-password" className="text-xs text-primary hover:underline">Forgot password?</Link>
          </div>
          <div className="mt-1.5 relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="••••••••"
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
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 rounded accent-primary" />
          Remember me
        </label>
        <Button type="submit" size="lg" className="w-full rounded-full" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      {/* Divider */}
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground">or continue with</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* Social buttons */}
      <div className="grid grid-cols-3 gap-3">
        <Button type="button" variant="outline" className="rounded-full" onClick={() => handleSocial('google')} disabled={socialLoading !== null}>
          {socialLoading === 'google' ? '...' : 'Google'}
        </Button>
        <Button type="button" variant="outline" className="rounded-full" onClick={() => handleSocial('apple')} disabled={socialLoading !== null}>
          {socialLoading === 'apple' ? '...' : 'Apple'}
        </Button>
        <Button type="button" variant="outline" className="rounded-full" onClick={() => handleSocial('guest')} disabled={socialLoading !== null}>
          {socialLoading === 'guest' ? '...' : 'Guest'}
        </Button>
      </div>
    </AuthShell>
  );
}
