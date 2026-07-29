"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Truck } from "lucide-react";
import { PRICING_DISCLAIMER, PRICING_TIERS } from "@/lib/data/pricing";
import type { SelectedItems } from "@/lib/estimate";
import { estimateFromSelection } from "@/lib/estimate";

export default function EstimateSidebar({ selectedItems }: { selectedItems: SelectedItems }) {
  const { tier, hasSelection } = estimateFromSelection(selectedItems);

  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm lg:sticky lg:top-24">
      <p className="text-xs font-bold uppercase tracking-wide text-ink/50">Your Estimate</p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-ink/40">Starting at</p>
      <AnimatePresence mode="popLayout">
        <motion.p
          key={hasSelection ? tier.id : "empty"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="font-hero text-5xl tracking-wide text-ink"
        >
          {hasSelection ? `$${tier.price}` : "—"}
        </motion.p>
      </AnimatePresence>
      <p className="mt-1 text-sm text-ink/60">
        {hasSelection ? `Estimated load: ${tier.name}` : "Select items to see your estimate"}
      </p>

      <div className="mt-5 space-y-2">
        {PRICING_TIERS.map((t) => (
          <div
            key={t.id}
            className={`flex items-center justify-between rounded-xl border px-3 py-2 text-sm transition-all duration-300 ${
              hasSelection && t.id === tier.id
                ? "border-accent bg-accent-soft/60 font-bold text-ink shadow-sm"
                : "border-ink/10 text-ink/60"
            }`}
          >
            <span className="flex items-center gap-2">
              <Truck className="h-4 w-4" aria-hidden /> {t.name}
            </span>
            <span>${t.price}</span>
          </div>
        ))}
      </div>

      <p className="mt-5 text-xs text-ink/50">
        This is a starting estimate only. Final pricing is confirmed based on actual volume,
        weight, material type, access and labour.
      </p>
      <p className="mt-2 text-[11px] text-ink/35">{PRICING_DISCLAIMER}</p>
    </div>
  );
}
