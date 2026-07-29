import { Minus, Plus } from "lucide-react";
import { ITEM_CATEGORIES, type ItemCategoryId } from "@/lib/data/items";
import { QUOTE_SERVICE_OPTIONS } from "@/lib/data/services";
import type { SelectedItems } from "@/lib/estimate";

function resolveCategories(selectedServiceIds: string[]): ItemCategoryId[] {
  const set = new Set<ItemCategoryId>();
  for (const id of selectedServiceIds) {
    const opt = QUOTE_SERVICE_OPTIONS.find((o) => o.id === id);
    if (!opt) continue;
    if (opt.itemCategories === "all") {
      ITEM_CATEGORIES.forEach((c) => set.add(c.id));
    } else if (opt.itemCategories !== "none") {
      opt.itemCategories.forEach((c) => set.add(c));
    }
  }
  return ITEM_CATEGORIES.map((c) => c.id).filter((id) => set.has(id));
}

type Props = {
  selectedServiceIds: string[];
  selectedItems: SelectedItems;
  /** delta: +1 or -1 — the caller applies it against the current quantity functionally. */
  onQtyChange: (itemId: string, delta: number) => void;
  notes: string;
  onNotesChange: (value: string) => void;
};

export default function StepItems({
  selectedServiceIds,
  selectedItems,
  onQtyChange,
  notes,
  onNotesChange,
}: Props) {
  const categoryIds = resolveCategories(selectedServiceIds);
  const categories = ITEM_CATEGORIES.filter((c) => categoryIds.includes(c.id));

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Select your items</h2>
      <p className="mt-2 text-sm text-ink/60">Tell us how many of each so we can size the job.</p>

      <div className="mt-6 space-y-8">
        {categories.map((cat) => (
          <div key={cat.id}>
            <h3 className="text-xs font-bold uppercase tracking-wide text-ink/40">{cat.label}</h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {cat.items.map((item) => {
                const qty = selectedItems[item.id] ?? 0;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-ink">{item.name}</p>
                      <p className="text-xs text-ink/45">{item.unit}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        onClick={() => onQtyChange(item.id, -1)}
                        className="focus-ring flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 text-ink disabled:opacity-30"
                        disabled={qty === 0}
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden />
                      </button>
                      <span className="w-5 text-center text-sm font-bold tabular-nums">{qty}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        onClick={() => onQtyChange(item.id, 1)}
                        className="focus-ring flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {categories.length === 0 && (
          <div>
            <label htmlFor="quote-item-notes" className="text-xs font-bold uppercase tracking-wide text-ink/40">
              Describe what needs to go
            </label>
            <textarea
              id="quote-item-notes"
              value={notes}
              onChange={(e) => onNotesChange(e.target.value)}
              rows={3}
              placeholder="Tell us what you need removed"
              required
              className="focus-ring mt-2 w-full rounded-2xl border border-ink/15 px-4 py-3 text-sm"
            />
          </div>
        )}
      </div>
    </div>
  );
}
