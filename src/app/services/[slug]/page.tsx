import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getServiceBySlug, SERVICES } from "@/lib/data/services";
import { ITEM_CATEGORIES } from "@/lib/data/items";
import { ALL_SERVICE_CITIES, BUSINESS } from "@/lib/data/business";
import QuoteCtaButton from "@/components/QuoteCtaButton";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const title = `${service.keywordFocus} in Georgetown, Halton Hills & Beyond`;
  return {
    title,
    description: `${service.shortDescription} ${BUSINESS.serviceAreaShort}. Starting at $199 — get a free quote in minutes.`,
    alternates: { canonical: `${siteUrl}/services/${service.slug}` },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const categories = ITEM_CATEGORIES.filter((c) => service.itemCategories.includes(c.id));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    provider: { "@type": "LocalBusiness", name: BUSINESS.name, telephone: BUSINESS.phoneE164 },
    areaServed: ALL_SERVICE_CITIES.map((city) => ({ "@type": "City", name: city })),
    description: service.longDescription,
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-ink py-16 text-paper md:py-20">
        <div className="container-page">
          <Link href="/#services" className="focus-ring inline-flex items-center gap-1.5 text-sm text-paper/60 hover:text-paper">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All services
          </Link>
          <h1 className="mt-4 font-hero text-4xl tracking-wide sm:text-6xl">{service.name}</h1>
          <p className="mt-4 max-w-2xl text-paper/70">{service.longDescription}</p>
          <p className="mt-4 text-sm font-bold uppercase tracking-wide text-accent-light">
            Starting at $199 &middot; {BUSINESS.serviceAreaShort}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <QuoteCtaButton options={{ serviceId: service.slug }}>Get a Free Quote</QuoteCtaButton>
            <a
              href={BUSINESS.phoneHref}
              className="focus-ring inline-flex items-center justify-center rounded-full border-2 border-paper/25 px-6 py-3.5 text-sm font-bold text-paper hover:bg-paper/10"
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {categories.length > 0 && (
        <section className="bg-paper py-16 md:py-20">
          <div className="container-page">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              What we remove for {service.name.toLowerCase()}
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {categories.flatMap((c) => c.items).map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm font-medium text-ink/80"
                >
                  {item.name}
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-ink/60">
              Don&apos;t see your item? Call or text{" "}
              <a href={BUSINESS.phoneHref} className="focus-ring text-accent-dark underline">
                {BUSINESS.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </section>
      )}

      <section className="bg-ink-soft py-16 text-paper md:py-20">
        <div className="container-page">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            {service.keywordFocus} across Halton, Brampton &amp; Caledon
          </h2>
          <p className="mt-4 max-w-2xl text-paper/70">
            We provide {service.name.toLowerCase()} for homeowners and businesses in{" "}
            {ALL_SERVICE_CITIES.join(", ")}. Our primary market is Georgetown &amp; Halton Hills, with
            same-day availability depending on schedule and location.
          </p>
          <div className="mt-8">
            <QuoteCtaButton options={{ serviceId: service.slug }}>Start My Free Quote</QuoteCtaButton>
          </div>
        </div>
      </section>
    </div>
  );
}
