"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BUSINESS } from "@/lib/data/business";
import { ITEM_CATEGORIES } from "@/lib/data/items";

export default function EverythingWeHaul() {
  const [activeId, setActiveId] = useState(ITEM_CATEGORIES[0].id);
  const active = ITEM_CATEGORIES.find((c) => c.id === activeId) ?? ITEM_CATEGORIES[0];

  return (
    <section id="everything-we-haul" className="bg-paper py-20 md:py-28">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-accent-dark">
            Everything We Haul
          </p>
          <h2 className="mt-2 font-hero text-4xl tracking-wide sm:text-5xl">
            If it&apos;s taking up space, we&apos;ll do our best to take it away.
          </h2>
        </motion.div>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Item categories">
          {ITEM_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={cat.id === activeId}
              onClick={() => setActiveId(cat.id)}
              className={`focus-ring rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                cat.id === activeId
                  ? "border-ink bg-ink text-paper shadow-md"
                  : "border-ink/15 bg-white text-ink/70 hover:border-accent/40 hover:text-ink"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative mt-8 min-h-[9rem]">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              role="tabpanel"
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
            >
              {active.items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm font-medium text-ink/80 transition-colors hover:border-accent/30"
                >
                  {item.name}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mt-8 text-center text-sm font-semibold text-ink/70">
          Don&apos;t see your item? Call or text{" "}
          <a href={BUSINESS.phoneHref} className="focus-ring text-accent-dark underline">
            {BUSINESS.phoneDisplay}
          </a>
        </p>
      </div>
    </section>
  );
}
