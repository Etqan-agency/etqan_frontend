/**
 * Pricing model for the project cost calculator. ONE place to edit every number.
 * All amounts are USD and describe a quality agency's typical range. They are planning estimates,
 * never a quote, and the UI says so.
 */

export type ProjectType = "website" | "app" | "software" | "design";
export type Size = "small" | "medium" | "large";

export type Tier = {
  /** Lower bound in USD. */
  min: number;
  /** Upper bound in USD. `null` = open-ended ("from X, no ceiling"). */
  max: number | null;
  /** Typical delivery time in weeks: [fastest, slowest]. `slowest: null` = open-ended. */
  weeks: [number, number | null];
};

export const TIERS: Record<ProjectType, Record<Size, Tier>> = {
  website: {
    small: { min: 800, max: 3000, weeks: [2, 5] },
    medium: { min: 3000, max: 10000, weeks: [5, 10] },
    large: { min: 10000, max: null, weeks: [12, null] },
  },
  app: {
    small: { min: 2000, max: 7000, weeks: [4, 8] },
    medium: { min: 7000, max: 20000, weeks: [8, 16] },
    large: { min: 20000, max: null, weeks: [16, null] },
  },
  software: {
    small: { min: 2000, max: 8000, weeks: [4, 8] },
    medium: { min: 8000, max: 25000, weeks: [8, 16] },
    large: { min: 25000, max: null, weeks: [20, null] },
  },
  design: {
    small: { min: 500, max: 2000, weeks: [1, 3] },
    medium: { min: 2000, max: 6000, weeks: [3, 6] },
    large: { min: 6000, max: null, weeks: [6, null] },
  },
};

/** Optional extras. `uplift` is the share added to the base range (0.1 = +10%); `weeks` adds delivery time. */
export type FeatureId = "accounts" | "payments" | "admin" | "bilingual" | "integrations" | "notifications" | "ai";

export const FEATURES: Record<FeatureId, { uplift: number; weeks: number }> = {
  accounts: { uplift: 0.06, weeks: 1 },
  payments: { uplift: 0.1, weeks: 1 },
  admin: { uplift: 0.1, weeks: 2 },
  bilingual: { uplift: 0.08, weeks: 1 },
  integrations: { uplift: 0.12, weeks: 2 },
  notifications: { uplift: 0.04, weeks: 1 },
  ai: { uplift: 0.15, weeks: 2 },
};

/** The total uplift never exceeds this, so stacking every extra stays believable. */
export const MAX_UPLIFT = 0.6;

export type Market = "egypt" | "saudi" | "uae" | "kuwait" | "other";

/** Share of the base range applied per market. Gulf and international = 1; Egypt-market projects usually land lower. */
export const MARKET_FACTOR: Record<Market, number> = {
  egypt: 0.6,
  saudi: 1,
  uae: 1,
  kuwait: 1,
  other: 1,
};

export type Currency = "USD" | "SAR" | "AED" | "KWD" | "EGP";

/**
 * Units of currency per 1 USD. SAR and AED are pegged to the dollar. KWD is a basket (approximate).
 * EGP floats: REVIEW AND UPDATE `EGP` BEFORE LAUNCH and whenever the rate moves materially.
 */
export const RATES: Record<Currency, number> = { USD: 1, SAR: 3.75, AED: 3.6725, KWD: 0.31, EGP: 50 };

/** Default currency per market. */
export const MARKET_CURRENCY: Record<Market, Currency> = {
  egypt: "EGP",
  saudi: "SAR",
  uae: "AED",
  kuwait: "KWD",
  other: "USD",
};

/** Skew applied around the computed range so the estimate is a band, not a point. */
const LOW_SKEW = 0.9;
const HIGH_SKEW = 1.15;

export type Estimate = {
  /** Lower bound in USD, rounded. */
  low: number;
  /** Upper bound in USD, rounded. `null` = open-ended. */
  high: number | null;
  weeks: [number, number | null];
};

const roundNice = (v: number) => {
  const step = v >= 20000 ? 1000 : v >= 5000 ? 500 : v >= 1000 ? 100 : 50;
  return Math.max(step, Math.round(v / step) * step);
};

export function estimate(type: ProjectType, size: Size, features: FeatureId[], market: Market): Estimate {
  const tier = TIERS[type][size];
  const uplift = Math.min(MAX_UPLIFT, features.reduce((sum, f) => sum + FEATURES[f].uplift, 0));
  const factor = MARKET_FACTOR[market] * (1 + uplift);
  const extraWeeks = features.reduce((sum, f) => sum + FEATURES[f].weeks, 0);
  return {
    low: roundNice(tier.min * factor * LOW_SKEW),
    high: tier.max === null ? null : roundNice(tier.max * factor * HIGH_SKEW),
    weeks: [tier.weeks[0] + Math.ceil(extraWeeks / 2), tier.weeks[1] === null ? null : tier.weeks[1] + extraWeeks],
  };
}

/** Format a USD amount in the chosen currency, with locale digits. */
export function formatMoney(usd: number, currency: Currency, locale: "en" | "ar"): string {
  const value = usd * RATES[currency];
  const rounded = currency === "KWD" ? Math.round(value) : value >= 1000 ? Math.round(value / 100) * 100 : Math.round(value);
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(rounded);
}
