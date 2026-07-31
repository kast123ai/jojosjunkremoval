import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { BUSINESS, NAV_LINKS, SERVICE_REGIONS } from "@/lib/data/business";
import QuoteCtaButton from "./QuoteCtaButton";
import Logo from "./Logo";
import MascotLogo from "./MascotLogo";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pb-28 pt-16 text-paper/80 lg:pb-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="container-page relative grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <MascotLogo size="md" />
            <Logo variant="full" />
          </div>
          <p className="mt-4 text-sm font-semibold tracking-wide text-gold">
            {BUSINESS.legalTagline}
          </p>
          <p className="mt-4 max-w-sm text-sm text-paper/60">
            Professional junk removal across Halton Region, Brampton &amp; Caledon. We load it,
            haul it away, and leave your space clean.
          </p>
          <div className="mt-6 flex flex-col gap-2 text-sm">
            <a href={BUSINESS.phoneHref} className="focus-ring flex items-center gap-2 hover:text-paper">
              <Phone className="h-4 w-4" aria-hidden /> {BUSINESS.phoneDisplay}
            </a>
            <a href={BUSINESS.emailHref} className="focus-ring flex items-center gap-2 hover:text-paper">
              <Mail className="h-4 w-4" aria-hidden /> {BUSINESS.email}
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-paper">Site</p>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="focus-ring hover:text-paper">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-paper">Service Areas</p>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICE_REGIONS.map((region) => (
              <li key={region.name}>{region.name}</li>
            ))}
          </ul>
          <div className="mt-6">
            <QuoteCtaButton className="w-full justify-center">Get a Free Quote</QuoteCtaButton>
          </div>
        </div>
      </div>

      <div className="container-page mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-paper/40">
        <p>
          © {new Date().getFullYear()} {BUSINESS.name}. {BUSINESS.serviceAreaShort}.
        </p>
        <Link href="/customer-agreement" className="focus-ring hover:text-paper/70">
          Customer Agreement
        </Link>
      </div>
    </footer>
  );
}
