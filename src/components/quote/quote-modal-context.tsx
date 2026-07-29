"use client";

import { createContext, useContext } from "react";

export type QuoteModalOpenOptions = {
  serviceId?: string;
  sameDay?: boolean;
};

export type QuoteModalContextValue = {
  isOpen: boolean;
  open: (options?: QuoteModalOpenOptions) => void;
  close: () => void;
};

export const QuoteModalContext = createContext<QuoteModalContextValue | null>(null);

export function useQuoteModal(): QuoteModalContextValue {
  const ctx = useContext(QuoteModalContext);
  if (!ctx) {
    throw new Error("useQuoteModal must be used within a QuoteModalProvider");
  }
  return ctx;
}
