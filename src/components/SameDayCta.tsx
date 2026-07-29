"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import QuoteCtaButton from "./QuoteCtaButton";

export default function SameDayCta() {
  return (
    <section className="relative overflow-hidden bg-accent py-16 text-ink md:py-20">
      <Zap
        aria-hidden
        className="animate-float-slow pointer-events-none absolute -right-6 -top-8 h-40 w-40 text-ink/10"
      />
      <Zap
        aria-hidden
        className="animate-float-slow-delayed pointer-events-none absolute -left-8 bottom-0 h-28 w-28 text-ink/10"
      />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="container-page relative flex flex-col items-center gap-6 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink/10">
          <Zap className="h-7 w-7" aria-hidden />
        </span>
        <h2 className="font-hero text-4xl tracking-wide sm:text-5xl">Need it gone today?</h2>
        <p className="max-w-xl text-ink/70">
          Same-day junk removal may be available depending on our schedule and location.
        </p>
        <QuoteCtaButton options={{ sameDay: true }} className="!bg-ink !text-paper !shadow-ink/40">
          Check Same-Day Availability
        </QuoteCtaButton>
      </motion.div>
    </section>
  );
}
