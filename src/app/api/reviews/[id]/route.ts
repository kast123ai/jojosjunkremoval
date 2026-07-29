import { NextRequest, NextResponse } from "next/server";
import { getReviewByModerationToken, setReviewStatus } from "@/lib/db/reviews";

export const runtime = "nodejs";

function htmlPage(title: string, body: string) {
  return `<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="robots" content="noindex" />
        <title>${title}</title>
      </head>
      <body style="font-family: sans-serif; background:#0a0a0a; color:#fff; display:flex; align-items:center; justify-content:center; height:100vh; margin:0; text-align:center; padding:24px;">
        <div>
          <h1 style="font-size:20px;">${title}</h1>
          <p style="color:#aaa;">${body}</p>
        </div>
      </body>
    </html>`;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const token = request.nextUrl.searchParams.get("token");
  const action = request.nextUrl.searchParams.get("action");

  if (!token || (action !== "approve" && action !== "reject")) {
    return new NextResponse(htmlPage("Invalid link", "This moderation link is malformed."), {
      status: 400,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }

  const review = await getReviewByModerationToken(id, token);
  if (!review) {
    return new NextResponse(htmlPage("Not found", "This review link is invalid or expired."), {
      status: 404,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }

  await setReviewStatus(id, action === "approve" ? "approved" : "rejected");

  const title = action === "approve" ? "Review approved ✓" : "Review rejected";
  const body =
    action === "approve"
      ? `${review.name}'s review is now live on the site.`
      : `${review.name}'s review will not be published.`;

  return new NextResponse(htmlPage(title, body), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
