"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { HardHat, ShieldCheck, Sparkles, Truck } from "lucide-react";

const POINTS = [
  { icon: Truck, text: "Local, reliable service across Halton Region, Brampton & Caledon" },
  { icon: HardHat, text: "Hard-working crew that shows up ready to go" },
  { icon: ShieldCheck, text: "Professional, respectful of your home and property" },
  { icon: Sparkles, text: "We do the heavy lifting and clean up when we're done" },
];

export default function AboutTeam() {
  return (
    <section id="about" className="bg-paper py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-bold uppercase tracking-wide text-accent-dark">
            The Team Behind Jojo&apos;s
          </p>
          <h2 className="mt-2 font-hero text-4xl tracking-wide sm:text-5xl">
            We&apos;re a local junk-removal team focused on one thing.
          </h2>
          <p className="mt-4 max-w-lg text-ink/70">
            Making unwanted junk disappear without making the process a headache. Local service,
            reliability and hard work — every job, every time.
          </p>

          <ul className="mt-6 space-y-3">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm text-ink/80">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark" aria-hidden />
                {text}
              </li>
            ))}
          </ul>

          <p className="mt-8 font-hero text-3xl leading-snug tracking-wide">
            We do the heavy lifting.
            <br />
            <span className="text-accent-dark">You get your space back.</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl"
        >
          <Image
            src="/images/brand/team-van.jpeg"
            alt="The Jojo's Junk Removal team with their GMC Savana 2500 junk removal van"
            fill
            sizes="(min-width: 1024px) 40rem, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
          />
          <p className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-paper">
            The Jojo&apos;s Crew &amp; Van
          </p>
        </motion.div>
      </div>
    </section>
  );
}
