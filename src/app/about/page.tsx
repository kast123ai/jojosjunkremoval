import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import QuoteCtaButton from "@/components/QuoteCtaButton";
import { BUSINESS } from "@/lib/data/business";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet John Kastanis, founder of Jojo's Junk Removal — a locally owned junk removal company serving Georgetown, Halton Region, Brampton & Caledon.",
};

const WHAT_WE_DO = [
  "Furniture & appliance removal",
  "Garage, basement & attic cleanouts",
  "Moving cleanups",
  "Renovation & construction debris",
  "Property cleanouts",
  "Heavy item removal",
  "Light demolition",
  "And more",
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-paper pb-16 pt-14 md:pt-20">
        <div className="container-page">
          <h1 className="font-hero text-4xl tracking-wide sm:text-5xl">
            About {BUSINESS.name}
          </h1>
          <p className="mt-2 text-lg font-semibold text-accent-dark">
            Local Service. Honest Prices. No Hassle.
          </p>
        </div>
      </section>

      <section className="bg-ink-soft py-16 text-paper md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/images/brand/team-van.jpeg"
              alt="John Kastanis, founder of Jojo's Junk Removal, with the company van"
              fill
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-accent-light">
              From the Founder
            </p>
            <p className="mt-3 text-lg leading-relaxed text-paper/85">
              Hey, I&apos;m <span className="font-bold text-paper">John Kastanis</span>, the
              founder of Jojo&apos;s Junk Removal.
            </p>
            <p className="mt-4 text-paper/70">
              Jojo&apos;s was built with one simple goal: make getting rid of unwanted stuff easy,
              affordable, and stress-free. Whether you&apos;re cleaning out your garage, getting
              rid of old furniture, moving, renovating, preparing a property for sale, or simply
              tired of looking at that pile of junk &mdash; we&apos;re here to take care of it.
            </p>
            <p className="mt-4 text-paper/70">
              We&apos;re proud to serve homeowners, landlords, contractors, businesses, and
              property managers throughout Georgetown, Halton Region, Brampton, Caledon, and
              surrounding areas.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page max-w-3xl">
          <h2 className="font-hero text-3xl tracking-wide sm:text-4xl">Why Jojo&apos;s?</h2>
          <p className="mt-4 text-ink/70">
            We believe junk removal should be straightforward. You show us what needs to go. We
            give you a clear estimate. We do the heavy lifting. You get your space back.
          </p>
          <p className="mt-4 text-ink/70">
            No confusing process. No unnecessary headaches. Just friendly, reliable service from a
            local business that actually cares about its customers.
          </p>
        </div>
      </section>

      <section className="bg-ink-soft py-16 text-paper md:py-20">
        <div className="container-page max-w-3xl">
          <h2 className="font-hero text-3xl tracking-wide sm:text-4xl">
            Built Local. Built Different.
          </h2>
          <p className="mt-4 text-paper/70">
            Jojo&apos;s Junk Removal is a growing local business, and every customer matters to
            us. We&apos;re not trying to be the biggest junk removal company in Canada.
            We&apos;re focused on becoming the company people in our community recommend when
            someone asks, &ldquo;Who can get rid of all this junk?&rdquo;
          </p>
          <p className="mt-4 text-paper/70">
            That means showing up when we say we will, treating your property with respect,
            communicating clearly, and leaving the area clean when the job is done.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page">
          <h2 className="font-hero text-3xl tracking-wide sm:text-4xl">What We Do</h2>
          <p className="mt-3 max-w-2xl text-ink/70">
            From a single unwanted item to a complete property cleanout, we can help with:
          </p>
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_WE_DO.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm font-medium text-ink/80"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-dark" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink-soft py-16 text-paper md:py-20">
        <div className="container-page max-w-2xl text-center">
          <h2 className="font-hero text-3xl tracking-wide sm:text-4xl">Ready to Clear It Out?</h2>
          <p className="mt-4 text-paper/70">
            You don&apos;t have to spend your weekend hauling junk, making trips to the dump, or
            figuring out how you&apos;re going to move that ridiculously heavy couch. Send us a
            few photos of what you need removed and request your free estimate today.
          </p>
          <p className="mt-3 font-semibold text-paper/85">
            Let Jojo&apos;s handle the heavy lifting &mdash; you get your space back.
          </p>
          <div className="mt-8 flex justify-center">
            <QuoteCtaButton>Get My Free Quote</QuoteCtaButton>
          </div>
        </div>
      </section>

      <CtaBand
        variant="gold"
        eyebrow={`Serving Georgetown • Halton Region • Brampton • Caledon`}
        headline="Clean space. Clear mind. Jojo's got it."
        quoteLabel="Get My Free Quote"
      />
    </div>
  );
}
