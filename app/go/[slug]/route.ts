import { NextRequest, NextResponse } from "next/server";
import { getDestinationUrl, affiliateLinks } from "@/lib/affiliateLinks";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = affiliateLinks[slug];
  if (!item) return new NextResponse("Affiliate link not found", { status: 404 });

  const input = new URL(request.url);
  const campaign = input.searchParams.get("campaign")?.slice(0, 100);
  const placement = input.searchParams.get("placement")?.slice(0, 100);
  let destination: URL;
  try {
    destination = new URL(getDestinationUrl(slug, campaign, placement));
    if (destination.protocol !== "https:") throw new Error("HTTPS required");
  } catch {
    return new NextResponse("Invalid affiliate destination", { status: 400 });
  }
  // Amazon requires correct, approved tracking IDs. Never insert a placeholder tag.
  if ((destination.hostname === "amazon.in" || destination.hostname.endsWith(".amazon.in")) && process.env.AMAZON_ASSOCIATE_TAG) {
    destination.searchParams.set("tag", process.env.AMAZON_ASSOCIATE_TAG);
  }
  try {
    await db.click.create({ data: {
      productId: slug,
      affiliateNetwork: item.network || "Affiliate",
      affiliateUrl: destination.toString(),
      userAgent: request.headers.get("user-agent")?.slice(0, 512) || null,
    } });
  } catch (error) {
    console.error("Unable to record outbound click", error);
  }
  const response = NextResponse.redirect(destination.toString(), 307);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
