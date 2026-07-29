"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PackageSearch, Truck } from "lucide-react";
import { PRICING_DISCLAIMER, PRICING_TIERS } from "@/lib/data/pricing";
import QuoteCtaButton from "./QuoteCtaButton";

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-paper py-20 md:py-28">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-accent-dark">Pricing</p>
          <h2 className="mt-2 font-hero text-4xl tracking-wide sm:text-5xl">
            Simple, upfront pricing &mdash; starting at $199.
          </h2>
          <p className="mt-3 text-ink/70">
            Pricing is based primarily on how much space your junk takes up in the truck.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group flex flex-col rounded-3xl border border-ink/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wide text-ink/50">
                  {tier.name}
                </span>
                <Truck
                  className="h-5 w-5 text-accent-dark transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </div>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-ink/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tier.fillLevel * 100}%` }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.08, ease: "easeOut" }}
                  className="h-full rounded-full bg-accent"
                />
              </div>
              <p className="mt-5 font-display text-3xl font-bold">
                ${tier.price}
                <span className="ml-1 text-sm font-medium text-ink/40">starting at</span>
              </p>
              <p className="mt-2 text-sm text-ink/60">{tier.blurb}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-6 flex flex-col items-center justify-between gap-4 rounded-3xl border-2 border-dashed border-accent/40 bg-accent-soft/40 p-6 sm:flex-row"
        >
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent-dark">
              <PackageSearch className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-accent-dark">
                Got Something Small?
              </p>
              <p className="mt-1 font-display text-lg font-bold text-ink">
                Single item or under 40 lbs?
              </p>
              <p className="mt-1 text-sm text-ink/60">
                Request a custom quote &mdash; it may be less than our $199 minimum.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="focus-ring shrink-0 rounded-full bg-ink px-6 py-3 text-center text-sm font-bold text-paper transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Request Custom Quote
          </Link>
        </motion.div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-ink/50">{PRICING_DISCLAIMER}</p>

        <div className="mt-8 flex justify-center">
          <QuoteCtaButton>Get My Free Quote</QuoteCtaButton>
        </div>
      </div>
    </section>
  );
}
