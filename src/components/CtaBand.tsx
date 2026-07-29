"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/data/business";
import QuoteCtaButton from "./QuoteCtaButton";
import type { QuoteModalOpenOptions } from "./quote/quote-modal-context";

type Props = {
  eyebrow?: string;
  headline: string;
  body?: string;
  quoteLabel?: string;
  quoteOptions?: QuoteModalOpenOptions;
  variant?: "gold" | "dark";
};

export default function CtaBand({
  eyebrow,
  headline,
  body,
  quoteLabel = "Get My Free Quote",
  quoteOptions,
  variant = "gold",
}: Props) {
  const isGold = variant === "gold";

  return (
    <section
      className={`relative overflow-hidden py-16 md:py-20 ${
        isGold ? "bg-gradient-to-br from-gold to-gold-dark text-ink" : "bg-ink text-paper"
      }`}
    >
      {!isGold && (
        <div
          aria-hidden
          className="animate-float-slow pointer-events-none absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl"
        />
      )}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="container-page relative flex flex-col items-center gap-5 text-center"
      >
        {eyebrow && (
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
              isGold ? "bg-ink/10 text-ink" : "bg-accent/15 text-accent-light"
            }`}
          >
            {eyebrow}
          </span>
        )}
        <h2 className="font-hero text-4xl tracking-wide sm:text-5xl">{headline}</h2>
        {body && <p className={`max-w-xl ${isGold ? "text-ink/70" : "text-paper/70"}`}>{body}</p>}

        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <QuoteCtaButton
            options={quoteOptions}
            className={isGold ? "!bg-ink !text-paper !shadow-ink/30" : undefined}
          >
            {quoteLabel}
          </QuoteCtaButton>
          <a
            href={BUSINESS.phoneHref}
            className={`focus-ring inline-flex items-center justify-center gap-2 rounded-full border-2 px-6 py-3.5 text-sm font-bold transition-colors ${
              isGold
                ? "border-ink/25 text-ink hover:bg-ink/10"
                : "border-paper/25 text-paper hover:bg-paper/10"
            }`}
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call Jojo&apos;s
          </a>
        </div>
      </motion.div>
    </section>
  );
}
