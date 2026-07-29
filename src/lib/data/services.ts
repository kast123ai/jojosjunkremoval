import type { ItemCategoryId } from "./items";

export type ServiceSlug =
  | "furniture-removal"
  | "appliance-removal"
  | "garage-cleanouts"
  | "basement-cleanouts"
  | "property-cleanouts"
  | "move-out-cleanouts"
  | "renovation-debris-removal"
  | "heavy-item-removal"
  | "yard-waste-removal"
  | "electronics-removal"
  | "estate-cleanouts"
  | "commercial-junk-removal";

export type ServiceDefinition = {
  slug: ServiceSlug;
  name: string;
  shortDescription: string;
  longDescription: string;
  keywordFocus: string;
  itemCategories: ItemCategoryId[];
};

export const SERVICES: ServiceDefinition[] = [
  {
    slug: "furniture-removal",
    name: "Furniture Removal",
    shortDescription:
      "Couches, sectionals, beds, mattresses, dressers, tables, chairs, desks and more.",
    longDescription:
      "Old furniture taking up space? We remove couches, sectionals, loveseats, recliners, mattresses, bed frames, dressers, dining tables, chairs, desks, bookshelves and cabinets — loaded, hauled and disposed of responsibly so you don't have to lift a finger.",
    keywordFocus: "Furniture removal",
    itemCategories: ["furniture"],
  },
  {
    slug: "appliance-removal",
    name: "Appliance Removal",
    shortDescription:
      "Refrigerators, freezers, washers, dryers, stoves, dishwashers, microwaves, BBQs and more.",
    longDescription:
      "We haul away old or broken appliances — refrigerators, freezers, washers, dryers, stoves, dishwashers, microwaves, BBQs, AC units and dehumidifiers — safely removed from your home and responsibly disposed of.",
    keywordFocus: "Appliance removal",
    itemCategories: ["appliances"],
  },
  {
    slug: "garage-cleanouts",
    name: "Garage Cleanouts",
    shortDescription:
      "Tools, boxes, shelving, equipment, storage junk and general garage clutter.",
    longDescription:
      "Reclaim your garage. We clear out tools, boxes, shelving, bikes, lawn equipment, exercise equipment and general storage clutter that's been piling up for years.",
    keywordFocus: "Garage cleanout",
    itemCategories: ["garage"],
  },
  {
    slug: "basement-cleanouts",
    name: "Basement Cleanouts",
    shortDescription:
      "Furniture, boxes, storage items, unwanted household junk and miscellaneous items.",
    longDescription:
      "Basements collect years of forgotten furniture, boxes and household junk. We clear it all out — no matter how many stairs are involved — and leave the space clean and usable again.",
    keywordFocus: "Basement cleanout",
    itemCategories: ["furniture", "garage"],
  },
  {
    slug: "property-cleanouts",
    name: "Property Cleanouts",
    shortDescription: "Large-scale residential cleanouts.",
    longDescription:
      "From a single overstuffed room to an entire property, we handle large-scale residential cleanouts — furniture, appliances, garage contents and general household junk removed in one visit.",
    keywordFocus: "Property cleanout",
    itemCategories: ["furniture", "appliances", "garage"],
  },
  {
    slug: "move-out-cleanouts",
    name: "Move-Out Cleanouts",
    shortDescription: "Removing unwanted junk left behind after someone moves out.",
    longDescription:
      "We are not a moving company — we don't transport your belongings from one home to another. What we do is remove the unwanted junk left behind after a move-out: furniture, boxes and household items the previous occupants didn't take with them.",
    keywordFocus: "Move-out cleanout",
    itemCategories: ["furniture", "appliances", "garage"],
  },
  {
    slug: "renovation-debris-removal",
    name: "Renovation Debris Removal",
    shortDescription: "Drywall, lumber, flooring, cabinets, fixtures and eligible construction debris.",
    longDescription:
      "Mid-renovation and buried in debris? We remove drywall, lumber, flooring, carpet, cabinets, countertops, doors, windows, tile and other eligible construction debris so your job site stays clear.",
    keywordFocus: "Renovation debris removal",
    itemCategories: ["renovation"],
  },
  {
    slug: "heavy-item-removal",
    name: "Heavy Item Removal",
    shortDescription: "Pianos, safes, hot tubs, treadmills, pool tables and other difficult-to-remove items.",
    longDescription:
      "Some items need extra hands and the right approach. We remove pianos, safes, hot tubs, treadmills, pool tables and other heavy or awkward items safely and carefully.",
    keywordFocus: "Heavy item removal",
    itemCategories: ["heavy"],
  },
  {
    slug: "yard-waste-removal",
    name: "Yard Waste Removal",
    shortDescription: "Branches, brush, leaves and eligible outdoor debris.",
    longDescription:
      "We clear branches, brush, leaves and other eligible yard waste, plus outdoor furniture, sheds and trampolines that have outlived their usefulness.",
    keywordFocus: "Yard waste removal",
    itemCategories: ["yard"],
  },
  {
    slug: "electronics-removal",
    name: "Electronics Removal",
    shortDescription: "TVs, computers, monitors, printers, gaming equipment and more.",
    longDescription:
      "Old TVs, computers, monitors, printers and gaming equipment removed and disposed of responsibly.",
    keywordFocus: "Electronics removal",
    itemCategories: ["electronics"],
  },
  {
    slug: "estate-cleanouts",
    name: "Estate Cleanouts",
    shortDescription: "Large-scale removal of unwanted household contents.",
    longDescription:
      "We handle the large-scale removal of unwanted household contents during an estate cleanout — furniture, appliances, electronics and general belongings — with care and respect for a difficult time.",
    keywordFocus: "Estate cleanout",
    itemCategories: ["furniture", "appliances", "garage", "electronics"],
  },
  {
    slug: "commercial-junk-removal",
    name: "Commercial Junk Removal",
    shortDescription: "Office furniture, equipment, fixtures, retail items and commercial cleanouts.",
    longDescription:
      "We help local businesses clear out office furniture, equipment, fixtures, retail items and general commercial junk with minimal disruption to your operation.",
    keywordFocus: "Commercial junk removal",
    itemCategories: ["commercial"],
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

/** Options shown in Quote Builder Step 1 — the 12 core services plus Mixed Load and Other. */
export type QuoteServiceOption = {
  id: string;
  name: string;
  itemCategories: ItemCategoryId[] | "all" | "none";
};

export const QUOTE_SERVICE_OPTIONS: QuoteServiceOption[] = [
  ...SERVICES.map((s) => ({ id: s.slug, name: s.name, itemCategories: s.itemCategories })),
  { id: "mixed-load", name: "Mixed Load", itemCategories: "all" },
  { id: "other", name: "Other", itemCategories: "none" },
];
