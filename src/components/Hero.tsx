"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check, Phone, Sparkles } from "lucide-react";
import { BUSINESS } from "@/lib/data/business";
import QuoteCtaButton from "./QuoteCtaButton";
import Logo from "./Logo";
import MascotLogo from "./MascotLogo";

const TRUST_POINTS = [
  "Upfront starting prices",
  "Fast response",
  "Professional service",
  "Same-day availability",
  "We do the heavy lifting",
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ink text-paper">
      {/* Ambient background: grid + glowing brand-colour blobs */}
      <div className="bg-grid-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div
        aria-hidden
        className="animate-float-slow pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="animate-float-slow-delayed pointer-events-none absolute -right-16 top-1/3 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"
      />

      <div className="container-page relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <MascotLogo size="lg" priority />
            <Logo variant="compact" />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-accent-light">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-light" />
              </span>
              Same-Day Service Available
            </span>
          </div>

          <h1 className="mt-5 font-hero text-5xl leading-[0.95] tracking-wide sm:text-6xl lg:text-7xl">
            We Make
            <br />
            <span className="text-gradient-brand animate-gradient-pan">Junk Disappear.</span>
          </h1>

          <p className="mt-5 max-w-lg text-lg text-paper/75">
            Fast, reliable junk removal across Halton Region, Brampton &amp; Caledon. We load it,
            haul it away, and leave your space clean.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="text-xs font-semibold uppercase tracking-wide text-paper/60">
              Junk removal starting at
            </span>
            <span className="font-display text-xl font-bold text-paper">$199</span>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <QuoteCtaButton className="justify-center">Get a Free Quote</QuoteCtaButton>
            <a
              href={BUSINESS.phoneHref}
              className="focus-ring group inline-flex items-center justify-center gap-2 rounded-full border-2 border-paper/25 px-6 py-3.5 text-sm font-bold text-paper transition-all hover:border-paper/50 hover:bg-paper/10 active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 transition-transform group-hover:-rotate-12" aria-hidden />
              Call Now
            </a>
          </div>

          <ul className="mt-8 grid max-w-lg grid-cols-1 gap-2.5 sm:grid-cols-2">
            {TRUST_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm text-paper/80">
                <Check className="h-4 w-4 shrink-0 text-accent-light" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative hidden lg:block"
        >
          <div className="glass-panel relative mx-auto aspect-[4/5] max-w-sm rounded-[2rem] p-1 shadow-2xl">
            <div className="relative flex h-full w-full flex-col justify-end overflow-hidden rounded-[1.75rem]">
              <Image
                src="/images/brand/team-van.jpeg"
                alt="The Jojo's Junk Removal team with their GMC Savana 2500"
                fill
                sizes="(min-width: 1024px) 24rem, 0px"
                priority
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent"
              />
              <div className="relative p-8">
                <p className="font-hero text-3xl leading-tight text-paper">
                  Point.
                  <br />
                  We Haul.
                  <br />
                  <span className="text-accent-light">It&apos;s Gone.</span>
                </p>
                <p className="mt-3 text-sm text-paper/70">GMC Savana 2500 &mdash; ready today.</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="animate-float-slow absolute -left-6 top-6 flex items-center gap-2 rounded-2xl bg-paper px-4 py-3 text-ink shadow-xl"
          >
            <Sparkles className="h-5 w-5 text-gold-dark" aria-hidden />
            <div className="leading-tight">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">Free Quote</p>
              <p className="text-sm font-bold">In 2 Minutes</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="animate-float-slow-delayed absolute -bottom-6 -right-4 rounded-2xl bg-accent px-5 py-3 text-ink shadow-xl"
          >
            <p className="text-xs font-bold uppercase tracking-wide opacity-70">Starting at</p>
            <p className="font-hero text-2xl leading-none">$199</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
