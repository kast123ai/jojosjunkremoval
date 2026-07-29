"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  Building2,
  DoorOpen,
  HardHat,
  Home,
  Landmark,
  Leaf,
  Monitor,
  Sofa,
  Store,
  Warehouse,
  Weight,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";
import { SERVICES } from "@/lib/data/services";
import QuoteCtaButton from "./QuoteCtaButton";

const ICONS: Record<string, LucideIcon> = {
  "furniture-removal": Sofa,
  "appliance-removal": WashingMachine,
  "garage-cleanouts": Warehouse,
  "basement-cleanouts": Home,
  "property-cleanouts": Building2,
  "move-out-cleanouts": DoorOpen,
  "renovation-debris-removal": HardHat,
  "heavy-item-removal": Weight,
  "yard-waste-removal": Leaf,
  "electronics-removal": Monitor,
  "estate-cleanouts": Landmark,
  "commercial-junk-removal": Store,
};

export default function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden bg-ink-soft py-20 text-paper md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-accent-light">
            <Boxes className="mr-1.5 inline-block h-4 w-4" aria-hidden /> Services
          </p>
          <h2 className="mt-2 font-hero text-4xl tracking-wide sm:text-5xl">
            Whatever it is, we&apos;ll haul it away.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.slug] ?? Boxes;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
                className="group relative flex flex-col rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/30 hover:bg-white/10 hover:shadow-2xl hover:shadow-accent/10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent-light transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold">{service.name}</h3>
                <p className="mt-2 flex-1 text-sm text-paper/65">{service.shortDescription}</p>
                <p className="mt-4 text-xs font-bold uppercase tracking-wide text-gold">
                  Starting at $199
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="focus-ring inline-flex items-center gap-1 text-sm font-semibold text-paper transition-colors hover:text-accent-light"
                  >
                    Learn More{" "}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                  <QuoteCtaButton
                    options={{ serviceId: service.slug }}
                    className="!px-4 !py-2 text-xs"
                  >
                    Get Free Quote
                  </QuoteCtaButton>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
