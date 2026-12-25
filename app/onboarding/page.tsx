'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ChevronRight, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const slides = [
  {
    image: 'https://images.pexels.com/photos/33366460/pexels-photo-33366460/free-photo-of-elegant-woman-in-red-velvet-dress-smiling.jpeg?auto=compress&cs=tinysrgb&w=900',
    title: 'Curated Luxury',
    desc: 'Discover premium fashion, beauty, and accessories — handpicked for the modern woman.',
  },
  {
    image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=900',
    title: 'Original & Authentic',
    desc: 'Every product is 100% original. Shop original perfumes, makeup, and skincare with confidence.',
  },
  {
    image: 'https://images.pexels.com/photos/9880858/pexels-photo-9880858.jpeg?auto=compress&cs=tinysrgb&w=900',
    title: 'Everything in One Place',
    desc: 'From abayas and hijabs to watches and gifts — find everything you need at ROKA BRAND.',
  },
  {
    image: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?auto=compress&cs=tinysrgb&w=900',
    title: 'Stay In The Know',
    desc: 'Enable notifications to track your orders in real-time and never miss an exclusive offer.',
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const slide = slides[step];
  const isLast = step === slides.length - 1;

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) return;
    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        toast({ title: 'Notifications enabled', description: 'You\'ll receive order updates and exclusive offers.' });
      }
    } catch {
      /* ignore */
    }
  };

  const next = () => {
    if (isLast) {
      requestNotificationPermission();
      router.push('/login');
    } else {
      setStep((s) => s + 1);
    }
  };

  const skip = () => {
    toast({ title: 'Welcome to ROKA BRAND' });
    router.push('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="flex justify-end p-6">
        <button onClick={skip} className="text-sm text-muted-foreground hover:text-foreground">
          Skip
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-3xl premium-shadow animate-scale-in" key={step}>
          <Image src={slide.image} alt={slide.title} fill className="object-cover" priority />
        </div>
        <h1 className="mt-10 font-display text-3xl font-bold text-center animate-fade-up" key={`t-${step}`}>
          {slide.title}
        </h1>
        <p className="mt-4 max-w-sm text-center text-muted-foreground animate-fade-up" key={`d-${step}`}>
          {slide.desc}
        </p>
      </div>

      <div className="p-8">
        <div className="flex justify-center gap-2 mb-6">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`h-2 rounded-full transition-all ${i === step ? 'w-8 bg-primary' : 'w-2 bg-muted'}`}
            />
          ))}
        </div>
        <Button size="lg" className="w-full rounded-full" onClick={next}>
          {isLast ? 'Get Started' : 'Continue'}
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
