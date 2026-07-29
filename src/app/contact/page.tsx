import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Let's get that junk gone. Call, text, email, or send us photos for a free quote across Halton Region, Brampton & Caledon.",
};

export default function ContactPage() {
  return (
    <div className="pt-4">
      <div className="container-page pt-10">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Let&apos;s get that junk gone.</h1>
        <p className="mt-2 max-w-lg text-ink/70">
          Call, text, email, or send us photos for a free quote.
        </p>
      </div>
      <ContactSection />
    </div>
  );
}
