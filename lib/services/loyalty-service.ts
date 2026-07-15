/**
 * Loyalty System Service.
 *
 * Manages ROKA Coins, membership levels, and rewards.
 *  - 5 membership levels: Bronze, Silver, Gold, Platinum, Diamond
 *  - ROKA Coins earned on purchases (1 coin per 10 EGP)
 *  - Coins multiplier based on membership level
 *  - Rewards: exclusive discounts, free shipping, VIP offers, early access
 *
 * Data is stored in localStorage for guests and Firestore for
 * authenticated users.
 */

const LOYALTY_KEY = 'roka-loyalty';

export type MembershipLevel = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface LoyaltyAccount {
  coins: number;
  totalSpent: number;
  level: MembershipLevel;
  coinsEarned: number;
  coinsSpent: number;
  streak: number;
  lastStreakDate: string | null;
  badges: string[];
  referralCode: string;
  referredCount: number;
}

const defaultAccount: LoyaltyAccount = {
  coins: 0,
  totalSpent: 0,
  level: 'Bronze',
  coinsEarned: 0,
  coinsSpent: 0,
  streak: 0,
  lastStreakDate: null,
  badges: [],
  referralCode: 'ROKA-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
  referredCount: 0,
};

const levelThresholds: Record<MembershipLevel, number> = {
  Bronze: 0,
  Silver: 5000,
  Gold: 25000,
  Platinum: 50000,
  Diamond: 100000,
};

const levelMultipliers: Record<MembershipLevel, number> = {
  Bronze: 1,
  Silver: 1.2,
  Gold: 1.5,
  Platinum: 2,
  Diamond: 3,
};

const levelBenefits: Record<MembershipLevel, { discount: number; freeShipping: boolean; vipOffers: boolean; earlyAccess: boolean }> = {
  Bronze: { discount: 0, freeShipping: false, vipOffers: false, earlyAccess: false },
  Silver: { discount: 5, freeShipping: false, vipOffers: false, earlyAccess: false },
  Gold: { discount: 10, freeShipping: true, vipOffers: true, earlyAccess: false },
  Platinum: { discount: 15, freeShipping: true, vipOffers: true, earlyAccess: true },
  Diamond: { discount: 20, freeShipping: true, vipOffers: true, earlyAccess: true },
};

/** Load loyalty account from localStorage. */
export function loadLoyaltyAccount(): LoyaltyAccount {
  if (typeof window === 'undefined') return defaultAccount;
  try {
    const raw = localStorage.getItem(LOYALTY_KEY);
    if (!raw) return defaultAccount;
    return { ...defaultAccount, ...JSON.parse(raw) };
  } catch {
    return defaultAccount;
  }
}

/** Save loyalty account to localStorage. */
export function saveLoyaltyAccount(account: LoyaltyAccount): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOYALTY_KEY, JSON.stringify(account));
  } catch {
    /* ignore */
  }
}

/** Compute level from total spent. */
export function computeLevel(totalSpent: number): MembershipLevel {
  if (totalSpent >= levelThresholds.Diamond) return 'Diamond';
  if (totalSpent >= levelThresholds.Platinum) return 'Platinum';
  if (totalSpent >= levelThresholds.Gold) return 'Gold';
  if (totalSpent >= levelThresholds.Silver) return 'Silver';
  return 'Bronze';
}

/** Earn coins from a purchase. */
export function earnCoins(account: LoyaltyAccount, orderTotal: number): LoyaltyAccount {
  const multiplier = levelMultipliers[account.level];
  const earned = Math.floor((orderTotal / 10) * multiplier);
  const newTotalSpent = account.totalSpent + orderTotal;
  const newLevel = computeLevel(newTotalSpent);

  return {
    ...account,
    coins: account.coins + earned,
    coinsEarned: account.coinsEarned + earned,
    totalSpent: newTotalSpent,
    level: newLevel,
  };
}

/** Spend coins. */
export function spendCoins(account: LoyaltyAccount, amount: number): { account: LoyaltyAccount; success: boolean } {
  if (account.coins < amount) return { account, success: false };
  return {
    account: { ...account, coins: account.coins - amount, coinsSpent: account.coinsSpent + amount },
    success: true,
  };
}

/** Get membership benefits for a level. */
export function getBenefits(level: MembershipLevel) {
  return levelBenefits[level];
}

/** Get progress to next level. */
export function getLevelProgress(totalSpent: number) {
  const levels = Object.entries(levelThresholds) as [MembershipLevel, number][];
  const currentIdx = levels.findIndex(([level, threshold], i) =>
    totalSpent >= threshold && (i === levels.length - 1 || totalSpent < levels[i + 1][1]),
  );

  const current = levels[currentIdx][0];
  const next = currentIdx < levels.length - 1 ? levels[currentIdx + 1][0] : null;
  const currentThreshold = levels[currentIdx][1];
  const nextThreshold = next ? levels[currentIdx + 1][1] : currentThreshold;
  const progress = next ? ((totalSpent - currentThreshold) / (nextThreshold - currentThreshold)) * 100 : 100;
  const remaining = next ? nextThreshold - totalSpent : 0;

  return { current, next, progress: Math.min(100, progress), remaining };
}

/** Get coin value in EGP (100 coins = 1 EGP discount). */
export function coinsToEGP(coins: number): number {
  return Math.floor(coins / 100);
}

/** Get all membership levels with their thresholds and benefits. */
export function getAllLevels() {
  return (Object.entries(levelThresholds) as [MembershipLevel, number][]).map(([level, threshold]) => ({
    level,
    threshold,
    multiplier: levelMultipliers[level],
    benefits: levelBenefits[level],
  }));
}
