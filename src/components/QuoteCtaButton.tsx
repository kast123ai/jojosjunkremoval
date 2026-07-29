"use client";

import { useQuoteModal } from "./quote/quote-modal-context";
import type { QuoteModalOpenOptions } from "./quote/quote-modal-context";

type Props = {
  children: React.ReactNode;
  className?: string;
  options?: QuoteModalOpenOptions;
  variant?: "solid" | "outline";
};

export default function QuoteCtaButton({ children, className = "", options, variant = "solid" }: Props) {
  const quote = useQuoteModal();

  const base =
    "focus-ring inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-transform hover:scale-[1.03] active:scale-[0.98]";
  const styles =
    variant === "solid"
      ? "bg-accent text-ink shadow-lg shadow-accent/30"
      : "border-2 border-paper/30 text-paper hover:bg-paper/10";

  return (
    <button type="button" onClick={() => quote.open(options)} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}
