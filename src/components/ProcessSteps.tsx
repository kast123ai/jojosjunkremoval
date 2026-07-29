"use client";

import { motion } from "framer-motion";
import { Camera, ClipboardList, Home, Sparkles, Tag, Truck } from "lucide-react";
import QuoteCtaButton from "./QuoteCtaButton";

const STEPS = [
  { icon: ClipboardList, title: "Request a Quote", body: "Tell us what needs to go." },
  { icon: Camera, title: "Send Photos & Details", body: "Helps us size the job accurately." },
  { icon: Tag, title: "Get Your Estimate", body: "A clear starting price, upfront." },
  { icon: Truck, title: "We Arrive", body: "On time, ready to work." },
  { icon: Sparkles, title: "We Remove Everything", body: "We do the heavy lifting." },
  { icon: Home, title: "Enjoy Your Clean Space", body: "We haul it away and clean up." },
];

export default function ProcessSteps() {
  return (
    <section className="relative overflow-hidden bg-ink-soft py-20 text-paper md:py-28">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-accent-light">How It Works</p>
          <h2 className="mt-2 font-hero text-4xl tracking-wide sm:text-5xl">
            Junk gone in six simple steps.
          </h2>
        </motion.div>

        <div className="relative mt-14">
          {/* connecting line */}
          <div className="absolute left-6 top-6 hidden h-[calc(100%-3rem)] w-px bg-white/10 md:left-0 md:top-6 md:h-px md:w-full lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            style={{ transformOrigin: "left" }}
            className="absolute left-0 top-6 hidden h-px w-full bg-gradient-to-r from-accent via-gold to-accent lg:block"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: index * 0.12 }}
                className="relative flex flex-col items-start gap-3 lg:items-center lg:text-center"
              >
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-ink-soft ring-4 ring-ink-soft">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-ink shadow-lg shadow-accent/30">
                    <step.icon className="h-5 w-5" aria-hidden />
                  </span>
                </span>
                <div>
                  <span className="font-hero text-sm tracking-widest text-gold">
                    0{index + 1}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold">{step.title}</h3>
                  <p className="mt-1 text-sm text-paper/60">{step.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex justify-center">
          <QuoteCtaButton>Start My Free Quote</QuoteCtaButton>
        </div>
      </div>
    </section>
  );
}
