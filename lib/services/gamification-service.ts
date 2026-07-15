/**
 * Gamification Service.
 *
 * Drives engagement through:
 *  - Daily rewards (claim once per day, increasing value)
 *  - Spin Wheel (random reward, once per day)
 *  - Achievement badges (unlockable milestones)
 *  - Shopping streaks (consecutive days with activity)
 *  - Referral rewards (coins for referring friends)
 *
 * State is stored in localStorage for guests.
 */

const GAMIFICATION_KEY = 'roka-gamification';

export interface GamificationState {
  lastDailyClaim: string | null;
  dailyStreak: number;
  lastSpinDate: string | null;
  spinResult: SpinResult | null;
  badges: Badge[];
  totalReferrals: number;
  referralEarnings: number;
}

export interface SpinResult {
  type: 'coins' | 'discount' | 'freeShipping' | 'nothing';
  value: number;
  label: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: number | null;
}

const defaultState: GamificationState = {
  lastDailyClaim: null,
  dailyStreak: 0,
  lastSpinDate: null,
  spinResult: null,
  badges: [
    { id: 'first-order', name: 'First Order', description: 'Place your first order', icon: '🎯', unlockedAt: null },
    { id: 'five-orders', name: 'Shopping Spree', description: 'Place 5 orders', icon: '🛍️', unlockedAt: null },
    { id: 'ten-orders', name: 'Shopaholic', description: 'Place 10 orders', icon: '🏆', unlockedAt: null },
    { id: 'review-1', name: 'First Review', description: 'Write your first review', icon: '✍️', unlockedAt: null },
    { id: 'review-5', name: 'Reviewer', description: 'Write 5 reviews', icon: '📝', unlockedAt: null },
    { id: 'wishlist-10', name: 'Curator', description: 'Add 10 items to wishlist', icon: '💖', unlockedAt: null },
    { id: 'streak-7', name: 'Week Streak', description: '7-day shopping streak', icon: '🔥', unlockedAt: null },
    { id: 'streak-30', name: 'Month Streak', description: '30-day shopping streak', icon: '⚡', unlockedAt: null },
    { id: 'referral-1', name: 'Influencer', description: 'Refer 1 friend', icon: '👥', unlockedAt: null },
    { id: 'referral-5', name: 'Trendsetter', description: 'Refer 5 friends', icon: '🌟', unlockedAt: null },
    { id: 'big-spender', name: 'Big Spender', description: 'Spend 10,000 EGP total', icon: '💎', unlockedAt: null },
    { id: 'loyal-fan', name: 'Loyal Fan', description: 'Reach Gold membership', icon: '👑', unlockedAt: null },
  ],
  totalReferrals: 0,
  referralEarnings: 0,
};

const spinWheel: SpinResult[] = [
  { type: 'coins', value: 50, label: '50 ROKA Coins' },
  { type: 'coins', value: 100, label: '100 ROKA Coins' },
  { type: 'coins', value: 200, label: '200 ROKA Coins' },
  { type: 'discount', value: 5, label: '5% Discount' },
  { type: 'discount', value: 10, label: '10% Discount' },
  { type: 'discount', value: 15, label: '15% Discount' },
  { type: 'freeShipping', value: 1, label: 'Free Shipping' },
  { type: 'nothing', value: 0, label: 'Try Again Tomorrow' },
];

/** Load gamification state. */
export function loadGamificationState(): GamificationState {
  if (typeof window === 'undefined') return defaultState;
  try {
    const raw = localStorage.getItem(GAMIFICATION_KEY);
    if (!raw) return defaultState;
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return defaultState;
  }
}

/** Save gamification state. */
export function saveGamificationState(state: GamificationState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(GAMIFICATION_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

/** Check if daily reward can be claimed. */
export function canClaimDaily(state: GamificationState): boolean {
  if (!state.lastDailyClaim) return true;
  const today = new Date().toDateString();
  return state.lastDailyClaim !== today;
};

/** Claim daily reward. Returns coins earned. */
export function claimDailyReward(state: GamificationState): { state: GamificationState; coins: number } {
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();

  const isConsecutive = state.lastDailyClaim === yesterday;
  const newStreak = isConsecutive ? state.dailyStreak + 1 : 1;
  const coins = 20 + Math.min(newStreak, 7) * 10; // 20 + 10 per day, max 90

  return {
    state: { ...state, lastDailyClaim: today, dailyStreak: newStreak },
    coins,
  };
}

/** Check if spin is available. */
export function canSpin(state: GamificationState): boolean {
  if (!state.lastSpinDate) return true;
  return state.lastSpinDate !== new Date().toDateString();
};

/** Spin the wheel. Returns a random result. */
export function spinWheelResult(state: GamificationState): { state: GamificationState; result: SpinResult } {
  const result = spinWheel[Math.floor(Math.random() * spinWheel.length)];
  return {
    state: { ...state, lastSpinDate: new Date().toDateString(), spinResult: result },
    result,
  };
}

/** Unlock a badge. */
export function unlockBadge(state: GamificationState, badgeId: string): GamificationState {
  return {
    ...state,
    badges: state.badges.map((b) =>
      b.id === badgeId && b.unlockedAt === null ? { ...b, unlockedAt: Date.now() } : b,
    ),
  };
}

/** Get all badges with unlock status. */
export function getBadges(state: GamificationState): Badge[] {
  return state.badges;
}

/** Get unlocked badges count. */
export function getUnlockedCount(state: GamificationState): number {
  return state.badges.filter((b) => b.unlockedAt !== null).length;
}

/** Process a referral. */
export function processReferral(state: GamificationState): { state: GamificationState; coins: number } {
  const coins = 500; // 500 coins per referral
  return {
    state: {
      ...state,
      totalReferrals: state.totalReferrals + 1,
      referralEarnings: state.referralEarnings + coins,
    },
    coins,
  };
}
