import { getApprovedReviews } from "@/lib/db/reviews";
import ReviewCards from "./ReviewCards";
import ReviewSubmitForm from "./ReviewSubmitForm";

export default async function ReviewsSection() {
  // A database hiccup (or missing config during build) shouldn't 500 the
  // whole homepage — degrade to the honest placeholder cards instead.
  const reviews = await getApprovedReviews().catch((err) => {
    console.error("[ReviewsSection] Failed to load reviews, showing placeholders:", err);
    return [];
  });

  return (
    <section className="bg-ink-soft py-20 text-paper md:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wide text-accent-light">Reviews</p>
          <h2 className="mt-2 font-hero text-4xl tracking-wide sm:text-5xl">
            What our customers say.
          </h2>
        </div>

        <ReviewCards reviews={reviews} />
        <ReviewSubmitForm />
      </div>
    </section>
  );
}
