import type { Metadata } from "next";
import QuotePageClient from "./QuotePageClient";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description:
    "Tell us what needs to go and get a free, fast junk removal quote for Halton Region, Brampton & Caledon. Takes about two minutes.",
};

export default function QuotePage() {
  return <QuotePageClient />;
}
