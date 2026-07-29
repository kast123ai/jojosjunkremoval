export type PricingTier = {
  id: "minimum" | "quarter" | "half" | "full";
  name: string;
  price: number;
  blurb: string;
  fillLevel: number; // 0-1, used for the visual truck-fill indicator
};

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "minimum",
    name: "Minimum Load",
    price: 199,
    blurb: "A few items — a couch, a mattress, a handful of boxes.",
    fillLevel: 0.15,
  },
  {
    id: "quarter",
    name: "Quarter Truck",
    price: 299,
    blurb: "A small room's worth of furniture or debris.",
    fillLevel: 0.35,
  },
  {
    id: "half",
    name: "Half Truck",
    price: 399,
    blurb: "A full room, small garage, or basement corner.",
    fillLevel: 0.6,
  },
  {
    id: "full",
    name: "Full Truck",
    price: 599,
    blurb: "A full garage, basement, or large property cleanout.",
    fillLevel: 1,
  },
];

export const PRICING_DISCLAIMER =
  "Final pricing may vary depending on volume, weight, material type, labour, accessibility, stairs, distance and disposal requirements.";

export const PRICING_BASIS_NOTE =
  "Our public pricing is primarily based on load volume, while actual job pricing can account for weight, material, labour and other factors.";
