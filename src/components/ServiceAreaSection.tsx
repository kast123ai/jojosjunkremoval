"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { SERVICE_REGIONS } from "@/lib/data/business";

export default function ServiceAreaSection() {
  return (
    <section className="relative overflow-hidden bg-ink-soft py-20 text-paper md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-accent-light">Service Area</p>
          <h2 className="mt-2 font-hero text-4xl tracking-wide sm:text-5xl">
            Proudly serving Halton, Brampton &amp; Caledon.
          </h2>
          <p className="mt-3 text-paper/65">
            Our primary market is Georgetown &amp; Halton Hills.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {SERVICE_REGIONS.map((region, index) => (
            <motion.div
              key={region.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-white/10"
            >
              <div className="flex items-center gap-2 text-accent-light">
                <MapPin className="h-5 w-5" aria-hidden />
                <h3 className="font-display text-lg font-bold text-paper">{region.name}</h3>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm text-paper/70">
                {region.cities.map((city) => (
                  <li key={city}>{city}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
