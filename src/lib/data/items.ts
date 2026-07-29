export type ItemCategoryId =
  | "furniture"
  | "appliances"
  | "renovation"
  | "garage"
  | "yard"
  | "electronics"
  | "heavy"
  | "commercial";

export type CatalogItem = {
  id: string;
  name: string;
  unit: string;
  /** Relative volume weight per unit, used to derive a suggested pricing tier. */
  weight: number;
};

export type ItemCategory = {
  id: ItemCategoryId;
  label: string;
  items: CatalogItem[];
};

export const ITEM_CATEGORIES: ItemCategory[] = [
  {
    id: "furniture",
    label: "Furniture",
    items: [
      { id: "couch", name: "Couch / Sofa", unit: "each", weight: 3 },
      { id: "sectional", name: "Sectional", unit: "each", weight: 5 },
      { id: "loveseat", name: "Loveseat", unit: "each", weight: 2 },
      { id: "recliner", name: "Recliner", unit: "each", weight: 2 },
      { id: "mattress", name: "Mattress", unit: "each", weight: 3 },
      { id: "bed-frame", name: "Bed Frame", unit: "each", weight: 3 },
      { id: "dresser", name: "Dresser", unit: "each", weight: 2 },
      { id: "dining-table", name: "Dining Table", unit: "each", weight: 3 },
      { id: "chairs", name: "Chairs", unit: "each", weight: 1 },
      { id: "desk", name: "Desk", unit: "each", weight: 2 },
      { id: "bookshelf", name: "Bookshelf", unit: "each", weight: 2 },
      { id: "cabinet", name: "Cabinet", unit: "each", weight: 2 },
    ],
  },
  {
    id: "appliances",
    label: "Appliances",
    items: [
      { id: "refrigerator", name: "Refrigerator", unit: "each", weight: 4 },
      { id: "freezer", name: "Freezer", unit: "each", weight: 3 },
      { id: "washer", name: "Washer", unit: "each", weight: 3 },
      { id: "dryer", name: "Dryer", unit: "each", weight: 3 },
      { id: "stove", name: "Stove", unit: "each", weight: 3 },
      { id: "dishwasher", name: "Dishwasher", unit: "each", weight: 2 },
      { id: "microwave", name: "Microwave", unit: "each", weight: 1 },
      { id: "bbq", name: "BBQ", unit: "each", weight: 2 },
      { id: "ac-unit", name: "AC Unit", unit: "each", weight: 2 },
      { id: "dehumidifier", name: "Dehumidifier", unit: "each", weight: 1 },
    ],
  },
  {
    id: "renovation",
    label: "Renovation Debris",
    items: [
      { id: "drywall", name: "Drywall", unit: "per room's worth", weight: 3 },
      { id: "lumber", name: "Lumber", unit: "per bundle", weight: 2 },
      { id: "flooring", name: "Flooring", unit: "per room's worth", weight: 3 },
      { id: "carpet", name: "Carpet", unit: "per room's worth", weight: 3 },
      { id: "reno-cabinets", name: "Cabinets", unit: "each", weight: 2 },
      { id: "countertop", name: "Countertop", unit: "per section", weight: 2 },
      { id: "doors", name: "Doors", unit: "each", weight: 2 },
      { id: "windows", name: "Windows", unit: "each", weight: 1 },
      { id: "tile", name: "Tile", unit: "per box", weight: 1 },
      { id: "fixtures", name: "Fixtures", unit: "each", weight: 1 },
    ],
  },
  {
    id: "garage",
    label: "Garage",
    items: [
      { id: "tools", name: "Tools", unit: "per box", weight: 1 },
      { id: "shelving", name: "Shelving", unit: "each", weight: 2 },
      { id: "boxes", name: "Boxes", unit: "each", weight: 1 },
      { id: "bins", name: "Bins", unit: "each", weight: 1 },
      { id: "bikes", name: "Bikes", unit: "each", weight: 2 },
      { id: "lawn-equipment", name: "Lawn Equipment", unit: "each", weight: 2 },
      { id: "exercise-equipment", name: "Exercise Equipment", unit: "each", weight: 3 },
      { id: "general-junk", name: "General Junk", unit: "per bag/box", weight: 1 },
    ],
  },
  {
    id: "yard",
    label: "Yard",
    items: [
      { id: "branches", name: "Branches", unit: "per bundle", weight: 1 },
      { id: "brush", name: "Brush", unit: "per bundle", weight: 1 },
      { id: "leaves", name: "Leaves", unit: "per bag", weight: 1 },
      { id: "yard-waste", name: "Yard Waste", unit: "per bag", weight: 1 },
      { id: "outdoor-furniture", name: "Outdoor Furniture", unit: "each", weight: 2 },
      { id: "shed", name: "Shed", unit: "each", weight: 8 },
      { id: "trampoline", name: "Trampoline", unit: "each", weight: 5 },
    ],
  },
  {
    id: "electronics",
    label: "Electronics",
    items: [
      { id: "tv", name: "TV", unit: "each", weight: 2 },
      { id: "computer", name: "Computer", unit: "each", weight: 1 },
      { id: "monitor", name: "Monitor", unit: "each", weight: 1 },
      { id: "printer", name: "Printer", unit: "each", weight: 1 },
      { id: "gaming-console", name: "Gaming Console", unit: "each", weight: 1 },
      { id: "speakers", name: "Speakers", unit: "each", weight: 1 },
      { id: "other-electronics", name: "Other Electronics", unit: "each", weight: 1 },
    ],
  },
  {
    id: "heavy",
    label: "Heavy Items",
    items: [
      { id: "piano", name: "Piano", unit: "each", weight: 10 },
      { id: "safe", name: "Safe", unit: "each", weight: 8 },
      { id: "hot-tub", name: "Hot Tub", unit: "each", weight: 10 },
      { id: "treadmill", name: "Treadmill", unit: "each", weight: 4 },
      { id: "pool-table", name: "Pool Table", unit: "each", weight: 8 },
      { id: "large-appliance", name: "Large Appliance", unit: "each", weight: 4 },
      { id: "other-heavy", name: "Other Heavy Item", unit: "each", weight: 5 },
    ],
  },
  {
    id: "commercial",
    label: "Commercial",
    items: [
      { id: "office-desks", name: "Desks", unit: "each", weight: 2 },
      { id: "office-chairs", name: "Office Chairs", unit: "each", weight: 1 },
      { id: "filing-cabinets", name: "Filing Cabinets", unit: "each", weight: 2 },
      { id: "commercial-shelving", name: "Shelving", unit: "each", weight: 2 },
      { id: "retail-fixtures", name: "Retail Fixtures", unit: "each", weight: 2 },
      { id: "office-equipment", name: "Office Equipment", unit: "each", weight: 2 },
      { id: "commercial-cleanout", name: "Commercial Cleanout Items", unit: "per box/piece", weight: 2 },
    ],
  },
];

export function getCategory(id: ItemCategoryId): ItemCategory | undefined {
  return ITEM_CATEGORIES.find((c) => c.id === id);
}

export function findItem(itemId: string): CatalogItem | undefined {
  for (const cat of ITEM_CATEGORIES) {
    const found = cat.items.find((i) => i.id === itemId);
    if (found) return found;
  }
  return undefined;
}
