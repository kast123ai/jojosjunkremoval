"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Handshake,
  MapPin,
  Tag,
  Truck,
  Zap,
} from "lucide-react";
import { ALL_SERVICE_CITIES } from "@/lib/data/business";
import AnimatedCounter from "./AnimatedCounter";

const TRUST_ITEMS = [
  { icon: MapPin, label: "Locally Owned" },
  { icon: Zap, label: "Fast Response" },
  { icon: Tag, label: "Transparent Pricing" },
  { icon: Handshake, label: "Free Estimates" },
  { icon: Truck, label: "Reliable Pickup" },
  { icon: Building2, label: "Residential & Commercial" },
];

export default function TrustStats() {
  return (
    <section className="bg-paper py-16 md:py-20">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {TRUST_ITEMS.map(({ icon: Icon, label }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="group flex flex-col items-center gap-2 rounded-2xl border border-ink/10 bg-white px-3 py-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent-dark transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="text-xs font-bold leading-tight text-ink/80">{label}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 rounded-3xl bg-ink px-6 py-10 text-paper sm:grid-cols-4 md:px-12">
          {[
            { value: ALL_SERVICE_CITIES.length, suffix: "", label: "Communities Served" },
            { value: 199, prefix: "$", label: "Starting Price" },
            { value: 100, suffix: "%", label: "Locally Owned" },
            { value: 2, suffix: " min", label: "To a Free Quote" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-hero text-4xl text-accent-light sm:text-5xl">
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-paper/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
