import { ALL_SERVICE_CITIES, BUSINESS } from "./business";
import { PRICING_TIERS } from "./pricing";

export type QuickQuestion = {
  id: string;
  label: string;
  question: string;
  answer: string;
};

/**
 * Instant, canned answers to the most common questions — answered
 * client-side with no API call, so they're always fast and never wrong.
 * Built from the same data (business.ts/pricing.ts) that drives the rest
 * of the site, so it can't drift out of sync.
 */
export const QUICK_QUESTIONS: QuickQuestion[] = [
  {
    id: "pricing",
    label: "How much does it cost?",
    question: "How much does junk removal cost?",
    answer: `Pricing starts at $${PRICING_TIERS[0].price} and scales with volume: ${PRICING_TIERS.map(
      (t) => `${t.name} $${t.price}`,
    ).join(", ")}. Final pricing depends on volume, weight, material type, labour, access and disposal.`,
  },
  {
    id: "area",
    label: "What areas do you serve?",
    question: "What areas do you serve?",
    answer: `We serve ${ALL_SERVICE_CITIES.join(", ")}. Our primary market is ${BUSINESS.primaryMarket}.`,
  },
  {
    id: "sameday",
    label: "Same-day service?",
    question: "Do you offer same-day junk removal?",
    answer:
      'Same-day service may be available depending on our schedule and location. Request a quote and mark it "Today" and we\'ll confirm.',
  },
  {
    id: "items",
    label: "What do you haul?",
    question: "What items do you remove?",
    answer: `Furniture, appliances, electronics, renovation debris, garage and basement clutter, yard waste, heavy items and more. Don't see your item? Call or text ${BUSINESS.phoneDisplay}.`,
  },
  {
    id: "photos",
    label: "Can I send photos?",
    question: "Can I send photos for a quote?",
    answer: `Yes — upload them in the quote form, or text them directly to ${BUSINESS.phoneDisplay}. Photos help us give you a more accurate quote before we arrive.`,
  },
  {
    id: "quote",
    label: "How do I get a quote?",
    question: "How do I get a quote?",
    answer:
      'Tap "Get a Free Quote" above and tell us what needs to go — it takes about two minutes. Or call/text us directly.',
  },
];
