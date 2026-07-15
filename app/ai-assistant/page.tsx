'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ShoppingBag, Palette, Shirt, ArrowRight, ArrowLeft, RotateCcw, Check, Wand2 } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { ProductCard } from '@/components/product/product-card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { products } from '@/lib/data/products';
import type { Product } from '@/lib/types';

type AssistantMode = 'shopping' | 'beauty' | 'stylist';

interface QuizOption {
  value: string;
  label: string;
  icon?: string;
}

interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}

const shoppingQuestions: QuizQuestion[] = [
  {
    id: 'looking',
    question: 'What are you looking for?',
    options: [
      { value: 'dresses', label: 'Dresses' },
      { value: 'abayas', label: 'Abayas' },
      { value: 'perfumes', label: 'Perfumes' },
      { value: 'makeup', label: 'Makeup' },
      { value: 'bags', label: 'Bags' },
      { value: 'shoes', label: 'Shoes' },
    ],
  },
  {
    id: 'budget',
    question: 'What is your budget?',
    options: [
      { value: '0-500', label: 'Under 500 EGP' },
      { value: '500-1500', label: '500 - 1,500 EGP' },
      { value: '1500-3000', label: '1,500 - 3,000 EGP' },
      { value: '3000+', label: '3,000+ EGP' },
    ],
  },
  {
    id: 'occasion',
    question: 'What is the occasion?',
    options: [
      { value: 'casual', label: 'Casual / Everyday' },
      { value: 'formal', label: 'Formal / Evening' },
      { value: 'party', label: 'Party / Celebration' },
      { value: 'work', label: 'Work / Office' },
      { value: 'gift', label: 'Gift' },
    ],
  },
  {
    id: 'color',
    question: 'Favorite color?',
    options: [
      { value: '#0d0d0d', label: 'Black', icon: '⬛' },
      { value: '#4a1d6e', label: 'Purple', icon: '🟪' },
      { value: '#7d1d3f', label: 'Burgundy', icon: '🟥' },
      { value: '#1a3a5c', label: 'Navy', icon: '🟦' },
      { value: '#f5e6d3', label: 'Beige', icon: '⬜' },
      { value: '#c9a96e', label: 'Gold', icon: '🟨' },
    ],
  },
  {
    id: 'style',
    question: 'Preferred style?',
    options: [
      { value: 'elegant', label: 'Elegant' },
      { value: 'modern', label: 'Modern' },
      { value: 'classic', label: 'Classic' },
      { value: 'trendy', label: 'Trendy' },
      { value: 'modest', label: 'Modest' },
    ],
  },
];

const beautyQuestions: QuizQuestion[] = [
  {
    id: 'skinType',
    question: 'What is your skin type?',
    options: [
      { value: 'oily', label: 'Oily' },
      { value: 'dry', label: 'Dry' },
      { value: 'combination', label: 'Combination' },
      { value: 'normal', label: 'Normal' },
      { value: 'sensitive', label: 'Sensitive' },
    ],
  },
  {
    id: 'skinProblem',
    question: 'What are your main skin concerns?',
    options: [
      { value: 'acne', label: 'Acne / Breakouts' },
      { value: 'aging', label: 'Aging / Wrinkles' },
      { value: 'dryness', label: 'Dryness' },
      { value: 'darkness', label: 'Dark Spots' },
      { value: 'dullness', label: 'Dullness' },
    ],
  },
  {
    id: 'ageRange',
    question: 'Age range?',
    options: [
      { value: '18-25', label: '18 - 25' },
      { value: '26-35', label: '26 - 35' },
      { value: '36-45', label: '36 - 45' },
      { value: '46+', label: '46+' },
    ],
  },
  {
    id: 'routine',
    question: 'What do you need in your routine?',
    options: [
      { value: 'skincare', label: 'Skincare' },
      { value: 'makeup', label: 'Makeup' },
      { value: 'body', label: 'Body Care' },
      { value: 'hair', label: 'Hair Care' },
    ],
  },
];

export default function AIAssistantPage() {
  const [mode, setMode] = useState<AssistantMode | null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const questions = mode === 'shopping' ? shoppingQuestions : mode === 'beauty' ? beautyQuestions : [];
  const currentQuestion = questions[step];

  const recommendations = useMemo(() => {
    if (!showResults || !mode) return [];
    return getRecommendations(mode, answers);
  }, [showResults, mode, answers]);

  const handleStart = (m: AssistantMode) => {
    setMode(m);
    setStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setMode(null);
    setStep(0);
    setAnswers({});
    setShowResults(false);
  };

  // Mode selection screen
  if (!mode) {
    return (
      <PageShell>
        <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Sparkles className="h-8 w-8" />
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold lg:text-4xl">AI Shopping Assistant</h1>
            <p className="mt-2 text-muted-foreground">Let our AI help you find the perfect products. Choose an assistant to get started.</p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            <AssistantCard
              icon={ShoppingBag}
              title="Shopping Assistant"
              desc="Find exactly what you're looking for based on your needs, budget, and style."
              onClick={() => handleStart('shopping')}
              gradient="from-violet-500/20 to-violet-600/5"
            />
            <AssistantCard
              icon={Palette}
              title="Beauty Assistant"
              desc="Get personalized skincare and makeup recommendations for your skin type."
              gradient="from-pink-500/20 to-pink-600/5"
              onClick={() => handleStart('beauty')}
            />
            <AssistantCard
              icon={Shirt}
              title="Fashion Stylist"
              desc="Get complete outfit recommendations — dress, bag, shoes, accessories & perfume."
              gradient="from-gold/20 to-gold/5"
              onClick={() => handleStart('stylist')}
            />
          </div>
        </div>
      </PageShell>
    );
  }

  // Results screen
  if (showResults) {
    return (
      <PageShell>
        <div className="mx-auto max-w-[1600px] px-4 py-8 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Wand2 className="h-5 w-5 text-primary" />
                <h1 className="font-display text-2xl font-bold lg:text-3xl">Your Recommendations</h1>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">AI-curated picks based on your preferences</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleRestart} className="rounded-full">
              <RotateCcw className="mr-1.5 h-3.5 w-3.5" /> Start Over
            </Button>
          </div>

          {mode === 'stylist' ? (
            <StylistResults answers={answers} />
          ) : (
            <>
              {recommendations.length > 0 ? (
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 3xl:grid-cols-6">
                  {recommendations.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <div className="mt-12 text-center">
                  <p className="text-lg font-medium">No products match your criteria.</p>
                  <p className="mt-1 text-sm text-muted-foreground">Try adjusting your preferences.</p>
                  <Button onClick={handleRestart} className="mt-4 rounded-full">Try Again</Button>
                </div>
              )}
            </>
          )}
        </div>
      </PageShell>
    );
  }

  // Quiz screen
  return (
    <PageShell>
      <div className="mx-auto max-w-2xl px-4 py-12 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3 w-3" />
            {mode === 'shopping' ? 'Shopping Assistant' : mode === 'beauty' ? 'Beauty Assistant' : 'Fashion Stylist'}
          </div>
        </div>

        {/* Progress */}
        <div className="mt-6 flex items-center justify-center gap-1.5">
          {questions.map((_, i) => (
            <div
              key={i}
              className={cn('h-1.5 rounded-full transition-all', i === step ? 'w-8 bg-primary' : i < step ? 'w-4 bg-primary/50' : 'w-4 bg-muted')}
            />
          ))}
        </div>

        {/* Question */}
        <div className="mt-8 rounded-3xl border border-border/60 bg-card p-8">
          <h2 className="font-display text-xl font-bold lg:text-2xl">{currentQuestion.question}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {currentQuestion.options.map((opt) => {
              const selected = answers[currentQuestion.id] === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => handleAnswer(opt.value)}
                  className={cn(
                    'flex items-center gap-3 rounded-2xl border p-4 text-left transition-all',
                    selected
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/40 hover:bg-muted/50',
                  )}
                >
                  {opt.icon && <span className="text-lg">{opt.icon}</span>}
                  <span className="flex-1 text-sm font-medium">{opt.label}</span>
                  {selected && <Check className="h-4 w-4 text-primary" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => (step > 0 ? setStep(step - 1) : handleRestart())}
            className="rounded-full"
          >
            <ArrowLeft className="mr-1.5 h-4 w-4" /> {step > 0 ? 'Back' : 'Restart'}
          </Button>
          <p className="text-sm text-muted-foreground">Step {step + 1} of {questions.length}</p>
        </div>
      </div>
    </PageShell>
  );
}

function AssistantCard({ icon: Icon, title, desc, onClick, gradient }: {
  icon: typeof Sparkles; title: string; desc: string; onClick: () => void; gradient: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn('group relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br p-6 text-left transition-all hover:border-primary/40 hover:shadow-lg', gradient)}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
      <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
        Get Started <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </button>
  );
}

function StylistResults({ answers }: { answers: Record<string, string> }) {
  // Build a complete outfit
  const outfitCategories = [
    { type: 'dress', label: 'Dress / Main Piece', cats: ['dresses', 'abayas', 'fashion'] },
    { type: 'bag', label: 'Bag', cats: ['bags'] },
    { type: 'shoes', label: 'Shoes', cats: ['shoes'] },
    { type: 'accessories', label: 'Accessories', cats: ['accessories'] },
    { type: 'perfume', label: 'Perfume', cats: ['perfumes'] },
  ];

  const color = answers['color'] ?? '#4a1d6e';
  const budget = answers['budget'] ?? '3000+';
  const maxPrice = budget === '0-500' ? 500 : budget === '500-1500' ? 1500 : budget === '1500-3000' ? 3000 : 10000;

  const outfit = outfitCategories.map(({ type, label, cats }) => {
    const product = products
      .filter((p) => cats.includes(p.category) && p.inStock && p.price <= maxPrice)
      .sort((a, b) => {
        const colorMatchA = a.colors.includes(color) ? 1 : 0;
        const colorMatchB = b.colors.includes(color) ? 1 : 0;
        return colorMatchB - colorMatchA;
      })[0];
    return { type, label, product };
  }).filter((x) => x.product);

  const total = outfit.reduce((sum, x) => sum + (x.product?.price ?? 0), 0);

  return (
    <div className="mt-6">
      <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
        <div className="flex items-center gap-2">
          <Shirt className="h-5 w-5 text-primary" />
          <h2 className="font-semibold text-lg">Complete Outfit Recommendation</h2>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">A perfectly matched outfit curated by our AI stylist.</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Outfit Total:</span>
          <span className="font-display text-xl font-bold text-primary">{total.toLocaleString()} EGP</span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {outfit.map(({ type, label, product }) => (
          <Link key={type} href={`/products/${product!.slug}`} className="group">
            <div className="overflow-hidden rounded-2xl border border-border/60 bg-card transition-all hover:border-primary/40 hover:shadow-lg">
              <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                <Image src={product!.images[0]} alt={product!.name} fill className="object-cover transition-transform group-hover:scale-105" sizes="200px" />
              </div>
              <div className="p-3">
                <p className="text-[10px] font-medium uppercase tracking-wider text-primary">{label}</p>
                <p className="mt-1 text-xs font-medium line-clamp-2">{product!.name}</p>
                <p className="mt-1 text-sm font-bold">{product!.price.toLocaleString()} EGP</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function getRecommendations(mode: AssistantMode, answers: Record<string, string>): Product[] {
  if (mode === 'shopping') {
    const category = answers['looking'];
    const budget = answers['budget'];
    const color = answers['color'];

    const [min, max] = budget === '0-500' ? [0, 500] : budget === '500-1500' ? [500, 1500] : budget === '1500-3000' ? [1500, 3000] : [3000, 100000];

    return products
      .filter((p) => {
        if (category && p.category !== category) return false;
        if (p.price < min || p.price > max) return false;
        if (color && !p.colors.includes(color)) return false;
        return p.inStock;
      })
      .sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0))
      .slice(0, 12);
  }

  if (mode === 'beauty') {
    const routine = answers['routine'];
    const categoryMap: Record<string, string[]> = {
      skincare: ['skincare'],
      makeup: ['makeup'],
      body: ['skincare'], // body care falls under skincare category
      hair: ['hair-care'],
    };
    const cats = categoryMap[routine] ?? ['skincare', 'makeup'];

    return products
      .filter((p) => cats.includes(p.category) && p.inStock)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 12);
  }

  return [];
}
