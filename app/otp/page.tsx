'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthShell } from '@/components/auth/auth-shell';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { sendVerificationEmail } from '@/lib/services/auth-service';

export default function OtpPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [code, setCode] = useState(['', '', '', '']);
  const [resending, setResending] = useState(false);

  const handleChange = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...code];
    next[i] = val;
    setCode(next);
    if (val && i < 3) {
      const el = document.getElementById(`otp-${i + 1}`);
      el?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: 'Verified!', description: 'Your email has been confirmed.' });
    router.push('/login');
  };

  const handleResend = async () => {
    setResending(true);
    await sendVerificationEmail();
    setResending(false);
    toast({ title: 'Verification email sent', description: 'Check your inbox.' });
  };

  return (
    <AuthShell
      title="Verify Your Email"
      subtitle="Enter the 4-digit code we sent to your email."
      footer={
        <button onClick={handleResend} disabled={resending} className="font-medium text-primary hover:underline disabled:opacity-50">
          {resending ? 'Sending...' : 'Resend code'}
        </button>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label>Verification Code</Label>
          <div className="mt-3 flex justify-center gap-3">
            {code.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                className="h-14 w-14 rounded-xl border border-border bg-card text-center text-xl font-bold focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            ))}
          </div>
        </div>
        <Button type="submit" size="lg" className="w-full rounded-full">Verify</Button>
      </form>
    </AuthShell>
  );
}
