import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyAdminSession } from "@/lib/adminSession";

export async function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  let modified = false;

  // 1. Redirect legacy AMP path suffixes (e.g. /some-post/amp/ or /some-post/amp)
  if (url.pathname.endsWith("/amp") || url.pathname.endsWith("/amp/")) {
    const cleanPath = url.pathname.replace(/\/amp\/?$/, "");
    url.pathname = cleanPath || "/";
    modified = true;
  }

  // 2. Redirect legacy AMP query parameters (e.g. ?amp=1 or ?amp)
  if (url.searchParams.has("amp")) {
    url.searchParams.delete("amp");
    modified = true;
  }

  if (modified) {
    // 301 Permanent Redirect to transfer SEO authority to clean page URL
    return NextResponse.redirect(url, 301);
  }
  // 3. Protect all routes under /admin
  if (url.pathname.startsWith("/admin")) {
    const adminUser = process.env.ADMIN_USER;
    const adminPassword = process.env.ADMIN_PASSWORD;

    let isAuthenticated = await verifyAdminSession(req.cookies.get("admin_token")?.value);
    const authorization = req.headers.get("authorization");
    if (!isAuthenticated && authorization?.startsWith("Basic ") && adminUser && adminPassword) {
      try {
        const decoded = atob(authorization.slice(6));
        const separator = decoded.indexOf(":");
        isAuthenticated = separator > -1 && decoded.slice(0, separator) === adminUser && decoded.slice(separator + 1) === adminPassword;
      } catch { isAuthenticated = false; }
    }

    // Exclude /admin/login from blocking
    if (url.pathname === "/admin/login") {
      if (isAuthenticated) {
        // Already authenticated, redirect to /admin dashboard
        return NextResponse.redirect(new URL("/admin", req.url));
      }
      return NextResponse.next();
    }

    if (!isAuthenticated) {
      // Redirect unauthenticated standard users to login dashboard page
      const loginUrl = new URL("/admin/login", req.url);
      loginUrl.searchParams.set("from", url.pathname);
      return NextResponse.redirect(loginUrl);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - robots.txt (robots file)
     * - sitemap.xml (sitemap file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
