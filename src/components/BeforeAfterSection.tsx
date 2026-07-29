"use client";

import { motion } from "framer-motion";
import {
  Archive,
  Bike,
  Box,
  Boxes,
  Car,
  HardHat,
  Lamp,
  Leaf,
  Package,
  Sofa,
  Trash2,
  TreePine,
  Tv,
  Warehouse,
  Wrench,
} from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import QuoteCtaButton from "./QuoteCtaButton";

const CATEGORIES = [
  {
    label: "Garage",
    icons: [Wrench, Bike, Box, HardHat],
    beforeImage: "/images/before-after/garage-before.jpg",
    afterImage: "/images/before-after/garage-after.jpg",
  },
  {
    label: "Basement",
    icons: [Box, Archive, Lamp, Package],
    beforeImage: "/images/before-after/basement-before.jpg",
    afterImage: "/images/before-after/basement-after.jpg",
  },
  {
    label: "Backyard",
    icons: [TreePine, Leaf, Trash2, Boxes],
    beforeImage: "/images/before-after/backyard-before.jpg",
    afterImage: "/images/before-after/backyard-after.jpg",
  },
  {
    label: "Living Room",
    icons: [Sofa, Lamp, Tv, Box],
    beforeImage: "/images/before-after/livingroom-before.jpg",
    afterImage: "/images/before-after/livingroom-after.jpg",
  },
  {
    label: "Driveway",
    icons: [Car, Package, Boxes, Trash2],
    beforeImage: "/images/before-after/driveway-before.jpg",
    afterImage: "/images/before-after/driveway-after.jpg",
  },
  {
    label: "Fenced Yard",
    icons: [TreePine, Leaf, Warehouse, Box],
    beforeImage: "/images/before-after/fencedyard-before.jpg",
    afterImage: "/images/before-after/fencedyard-after.jpg",
  },
];

export default function BeforeAfterSection() {
  return (
    <section id="before-after" className="relative overflow-hidden bg-ink-soft py-20 text-paper md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />
      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-accent-light">Before &amp; After</p>
          <h2 className="mt-2 font-hero text-4xl tracking-wide sm:text-5xl">
            From cluttered to clean.
          </h2>
          <p className="mt-3 text-paper/65">
            Drag the slider to see the difference. These are representative examples of the kind
            of transformation we deliver &mdash; got a completed job you&apos;d like featured here
            instead? Send us your photos.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat, index) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.1 }}
            >
              <BeforeAfterSlider
                label={cat.label}
                icons={cat.icons}
                beforeImage={cat.beforeImage}
                afterImage={cat.afterImage}
              />
            </motion.div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-paper/40">
          Representative examples shown for illustration &mdash; not all photos depict an actual
          Jojo&apos;s Junk Removal job.
        </p>

        <div className="mt-8 flex justify-center">
          <QuoteCtaButton>Get My Free Quote</QuoteCtaButton>
        </div>
      </div>
    </section>
  );
}
