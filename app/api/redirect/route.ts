import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("productId");
  const network = searchParams.get("network");
  const url = searchParams.get("url");

  if (!productId || !network || !url) {
    return NextResponse.json({ error: "Missing redirect URL" }, { status: 400 });
  }

  let destinationUrl = url;

  // Validate affiliate URL domain to prevent Open Redirect vulnerability
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol !== "https:") {
      return NextResponse.json({ error: "HTTPS destinations only." }, { status: 400 });
    }

    const product = await db.product.findUnique({ where: { id: productId }, select: { affiliateUrls: true, status: true } });
    if (!product || product.status !== "active") {
      return NextResponse.json({ error: "Affiliate product not found." }, { status: 404 });
    }
    const links: Array<{network: string; url: string}> = JSON.parse(product.affiliateUrls);
    if (!links.some(link => link.network === network && link.url === url)) {
      return NextResponse.json({ error: "Unrecognized affiliate destination." }, { status: 400 });
    }
    const hostname = parsedUrl.hostname.toLowerCase();
    
    // Strict Whitelist check
    const whitelist = [
      "amazon.com",
      "amazon.in",
      "link.amazon",
      "sjv.io",
      "pxf.io",
      "partnerstack.com",
      "grsm.io",
      "hostinger.com",
      "convertkit.com",
      "semrush.com"
    ];

    const isWhitelisted =
      whitelist.some(domain => hostname === domain || hostname.endsWith("." + domain));
      
    if (!isWhitelisted) {
      return NextResponse.json({ error: "Invalid redirection target domain." }, { status: 400 });
    }

    // Migrate the retired BrandBTSS tag only after matching the stored product URL.
    // Use the current account ID confirmed by the owner, not a potentially stale env value.
    if (
      (network === "Amazon" || network === "Amazon Associates") &&
      (hostname === "amazon.in" || hostname === "www.amazon.in") &&
      /^\/dp\/[A-Z0-9]{10}\/?$/.test(parsedUrl.pathname) &&
      parsedUrl.searchParams.get("tag") === "brandbtss-21"
    ) {
      parsedUrl.searchParams.set("tag", "branbtss17-21");
      destinationUrl = parsedUrl.toString();
    }
  } catch {
    return NextResponse.json({ error: "Invalid redirect URL format." }, { status: 400 });
  }

  // If we have product and network tracking details, save them in the DB
  if (productId && network) {
    try {
      const userAgent = request.headers.get("user-agent") || null;
      // Get client IP address
      const ip =
        request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
        request.headers.get("x-real-ip") ||
        null;

      await db.click.create({
        data: {
          productId,
          affiliateNetwork: network,
          affiliateUrl: destinationUrl,
          ip,
          userAgent,
        },
      });
    } catch (err) {
      console.error("Failed to log affiliate click tracker:", err);
      // Fail silently for user so the redirect still works
    }
  }

  // Redirect to the affiliate URL using a 307 temporary redirect
  return NextResponse.redirect(destinationUrl, 307);
}
