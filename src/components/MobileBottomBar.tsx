"use client";

import { MessageSquareText, Phone, Sparkles } from "lucide-react";
import { BUSINESS } from "@/lib/data/business";
import { useQuoteModal } from "./quote/quote-modal-context";

export default function MobileBottomBar() {
  const quote = useQuoteModal();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-ink-line bg-ink text-paper shadow-[0_-4px_20px_rgba(0,0,0,0.25)] lg:hidden [padding-bottom:env(safe-area-inset-bottom)]">
      <a
        href={BUSINESS.phoneHref}
        className="focus-ring flex flex-col items-center justify-center gap-0.5 py-2.5 text-xs font-semibold"
      >
        <Phone className="h-5 w-5" aria-hidden />
        Call
      </a>
      <a
        href={BUSINESS.smsHref}
        className="focus-ring flex flex-col items-center justify-center gap-0.5 border-x border-white/10 py-2.5 text-xs font-semibold"
      >
        <MessageSquareText className="h-5 w-5" aria-hidden />
        Text
      </a>
      <button
        type="button"
        onClick={() => quote.open()}
        className="focus-ring flex flex-col items-center justify-center gap-0.5 bg-accent py-2.5 text-xs font-bold text-ink"
      >
        <Sparkles className="h-5 w-5" aria-hidden />
        Get Quote
      </button>
    </div>
  );
}
