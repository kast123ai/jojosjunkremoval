import { findItem } from "./data/items";
import { PRICING_TIERS, type PricingTier } from "./data/pricing";

export type SelectedItems = Record<string, number>;

export function totalVolumeScore(selected: SelectedItems): number {
  let score = 0;
  for (const [itemId, qty] of Object.entries(selected)) {
    if (!qty || qty <= 0) continue;
    const item = findItem(itemId);
    if (!item) continue;
    score += item.weight * qty;
  }
  return score;
}

export function totalItemCount(selected: SelectedItems): number {
  return Object.values(selected).reduce((sum, qty) => sum + (qty > 0 ? qty : 0), 0);
}

/** Maps a cumulative volume score to one of the 4 official pricing tiers. */
export function estimateTierFromScore(score: number): PricingTier {
  if (score <= 3) return PRICING_TIERS[0]; // Minimum
  if (score <= 7) return PRICING_TIERS[1]; // Quarter
  if (score <= 14) return PRICING_TIERS[2]; // Half
  return PRICING_TIERS[3]; // Full
}

export function estimateFromSelection(selected: SelectedItems): {
  score: number;
  tier: PricingTier;
  hasSelection: boolean;
} {
  const score = totalVolumeScore(selected);
  return {
    score,
    tier: estimateTierFromScore(score),
    hasSelection: totalItemCount(selected) > 0,
  };
}
