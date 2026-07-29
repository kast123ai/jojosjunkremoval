import { NextRequest, NextResponse } from "next/server";
import { insertReview } from "@/lib/db/reviews";
import { sendReviewModerationEmail } from "@/lib/email/sendReviewEmail";
import { clientKeyFromRequest, isRateLimited } from "@/lib/rateLimit";
import { ReviewFormSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (isRateLimited(`reviews:${clientKeyFromRequest(request)}`)) {
    return NextResponse.json(
      { message: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const parsed = ReviewFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "Please check the form and try again." },
      { status: 400 },
    );
  }

  const review = await insertReview({
    name: parsed.data.name,
    rating: parsed.data.rating,
    comment: parsed.data.comment,
  });

  await sendReviewModerationEmail(review);

  return NextResponse.json({ id: review.id }, { status: 201 });
}
