import type { Review } from "@/lib/db/reviews";

/**
 * Real reviews given directly by customers, shown even when the hosted
 * database isn't reachable. Merged with any DB-approved reviews in
 * ReviewsSection so future submissions still layer on top of these.
 */
export const SEED_REVIEWS: Review[] = [
  {
    id: "seed-thomas-leon",
    createdAt: "2026-07-01T00:00:00.000Z",
    name: "Thomas Leon",
    rating: 5,
    comment:
      "Johnny and his team were fantastic! They arrived on time, worked quickly, and removed all of my junk without any hassle. They were professional, friendly, and left the area completely clean when they finished. The pricing was fair, and the whole process was easy from start to finish. I highly recommend Johnny's junk removal company to anyone looking for reliable, efficient service. I'll definitely use them again.",
    status: "approved",
  },
  {
    id: "seed-hayden-surette",
    createdAt: "2026-07-15T00:00:00.000Z",
    name: "Hayden Surette",
    rating: 5,
    comment: "They came very fast and were very professional. The pricing was great, 10/10 would recommend.",
    status: "approved",
  },
  {
    id: "seed-mason-giles",
    createdAt: "2026-07-20T00:00:00.000Z",
    name: "Mason Giles",
    rating: 5,
    comment: "",
    status: "approved",
  },
];
