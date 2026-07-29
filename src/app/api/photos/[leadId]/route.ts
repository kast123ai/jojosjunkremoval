import { NextRequest, NextResponse } from "next/server";
import { getLeadPhotoAccess } from "@/lib/db/leads";

export const runtime = "nodejs";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ leadId: string }> },
) {
  const { leadId } = await params;
  const token = request.nextUrl.searchParams.get("token");
  const access = await getLeadPhotoAccess(leadId);

  if (!access || !token || token !== access.photoAccessToken) {
    return new NextResponse("Not found", { status: 404 });
  }

  if (access.photoPaths.length === 0) {
    return new NextResponse("No photos uploaded for this request.", { status: 404 });
  }

  const images = access.photoPaths
    .map(
      (filename) =>
        `<a href="/api/photos/${leadId}/${filename}?token=${token}" target="_blank" rel="noopener">
          <img src="/api/photos/${leadId}/${filename}?token=${token}" alt="Customer upload" style="width:220px;height:220px;object-fit:cover;border-radius:12px;margin:8px;" />
        </a>`,
    )
    .join("");

  const html = `<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="robots" content="noindex" />
        <title>Customer Photos — Jojo's Junk Removal</title>
      </head>
      <body style="font-family: sans-serif; background:#0b0f17; color:#fff; padding:24px;">
        <h1 style="font-size:18px;">Customer Photos (${access.photoPaths.length})</h1>
        <div style="display:flex;flex-wrap:wrap;">${images}</div>
      </body>
    </html>`;

  return new NextResponse(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
