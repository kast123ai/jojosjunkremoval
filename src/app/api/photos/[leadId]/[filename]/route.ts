import { NextRequest, NextResponse } from "next/server";
import { getLeadPhotoAccess } from "@/lib/db/leads";
import { contentTypeForFilename, readPhoto } from "@/lib/uploads";

export const runtime = "nodejs";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ leadId: string; filename: string }> },
) {
  const { leadId, filename } = await params;
  const token = request.nextUrl.searchParams.get("token");
  const access = await getLeadPhotoAccess(leadId);

  if (!access || !token || token !== access.photoAccessToken || !access.photoPaths.includes(filename)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const buffer = await readPhoto(leadId, filename);
  if (!buffer) return new NextResponse("Not found", { status: 404 });

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": contentTypeForFilename(filename),
      "Cache-Control": "private, max-age=86400",
    },
  });
}
