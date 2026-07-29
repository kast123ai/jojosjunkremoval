"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Review } from "@/lib/db/reviews";

export default function ReviewCards({ reviews }: { reviews: Review[] }) {
  const hasReal = reviews.length > 0;
  const items = hasReal
    ? reviews
    : ([1, 2, 3] as const).map((i) => ({
        id: String(i),
        name: "Customer name",
        rating: 5,
        comment: "[REAL CUSTOMER REVIEW]",
      }));

  return (
    <>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-white/10"
          >
            <div className="flex gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`h-4 w-4 ${idx < review.rating ? "fill-current" : "text-white/15"}`}
                  aria-hidden
                />
              ))}
            </div>
            {review.comment && (
              <p className={`mt-4 text-sm ${hasReal ? "text-paper/80" : "italic text-paper/60"}`}>
                {review.comment}
              </p>
            )}
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-paper/40">
              — {review.name}
            </p>
          </motion.div>
        ))}
      </div>
      {!hasReal && (
        <p className="mt-6 text-center text-xs text-paper/40">
          Real reviews go here — replace these placeholders once collected.
        </p>
      )}
    </>
  );
}
