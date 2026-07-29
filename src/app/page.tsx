import Hero from "@/components/Hero";
import TrustStats from "@/components/TrustStats";
import PricingSection from "@/components/PricingSection";
import ServicesSection from "@/components/ServicesSection";
import CtaBand from "@/components/CtaBand";
import EverythingWeHaul from "@/components/EverythingWeHaul";
import SameDayCta from "@/components/SameDayCta";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import ProcessSteps from "@/components/ProcessSteps";
import AboutTeam from "@/components/AboutTeam";
import ReviewsSection from "@/components/ReviewsSection";
import FaqSection from "@/components/FaqSection";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import ContactSection from "@/components/ContactSection";

// Reviews are approved live (via the moderation email link), so this page
// can't be fully static — revalidate periodically instead of only at build time.
export const revalidate = 300;

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStats />
      <PricingSection />
      <ServicesSection />
      <CtaBand
        variant="dark"
        eyebrow="Free, No-Obligation Quotes"
        headline="Got Junk? Let's Get It Gone."
        body="Two minutes is all it takes to tell us what needs to go."
        quoteLabel="Get My Free Quote"
      />
      <EverythingWeHaul />
      <SameDayCta />
      <BeforeAfterSection />
      <ProcessSteps />
      <AboutTeam />
      <CtaBand
        variant="gold"
        eyebrow="Locally Owned & Operated"
        headline="Ready to Get Your Space Back?"
        body="Whatever it is, however much of it there is — we'll haul it away."
        quoteLabel="Start My Free Quote"
      />
      <ReviewsSection />
      <FaqSection />
      <ServiceAreaSection />
      <ContactSection />
    </>
  );
}
