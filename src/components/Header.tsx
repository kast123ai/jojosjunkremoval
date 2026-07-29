"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/data/business";
import { useQuoteModal } from "./quote/quote-modal-context";
import Logo from "./Logo";
import MascotLogo from "./MascotLogo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const quote = useQuoteModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled ? "bg-ink/95 backdrop-blur shadow-lg shadow-black/10" : "bg-ink"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Link href="/#home" className="focus-ring flex items-center gap-2 shrink-0">
          <MascotLogo size="sm" priority />
          <Logo variant="compact" className="md:hidden" />
          <Logo variant="full" className="hidden md:inline-flex" />
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring group relative py-1 text-sm font-medium text-paper/80 transition-colors hover:text-paper"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-accent transition-transform duration-200 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={BUSINESS.phoneHref}
            className="focus-ring flex items-center gap-2 text-sm font-semibold text-paper/90 hover:text-paper"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {BUSINESS.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => quote.open()}
            className="focus-ring rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-ink shadow-lg shadow-accent/30 transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Get a Free Quote
          </button>
        </div>

        <button
          type="button"
          className="focus-ring flex h-10 w-10 items-center justify-center rounded-full text-paper lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-ink">
          <nav className="container-page flex flex-col py-3" aria-label="Mobile primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="focus-ring rounded-lg px-2 py-3 text-base font-medium text-paper/90 hover:bg-white/5"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                quote.open();
              }}
              className="focus-ring mt-2 rounded-full bg-accent px-5 py-3 text-center text-sm font-bold text-ink"
            >
              Get a Free Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
