import { NextRequest, NextResponse } from "next/server";

const RESERVED_SUBDOMAINS = new Set([
  "www",
  "app",
  "studio",
  "api",
  "admin",
  "webgori",
]);

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const hostname = (req.headers.get("host") || "").toLowerCase();

  // Skip internal Next.js, API, and static download routes
  if (
    url.pathname.startsWith("/_next") ||
    url.pathname.startsWith("/api") ||
    url.pathname.startsWith("/download") ||
    url.pathname.startsWith("/s/") ||
    url.pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  let tenantSubdomain: string | null = null;

  // 1. Local wildcard subdomain support: storename.localhost:3000
  if (hostname.includes(".localhost")) {
    const sub = hostname.split(".localhost")[0];
    if (sub && !RESERVED_SUBDOMAINS.has(sub)) {
      tenantSubdomain = sub;
    }
  } else if (
    !hostname.endsWith(".vercel.app") &&
    hostname !== "localhost:3000" &&
    !hostname.startsWith("127.0.0.1")
  ) {
    // 2. Production wildcard subdomain support: storename.webgori.com
    const parts = hostname.split(":")[0].split(".");
    if (parts.length >= 3) {
      const sub = parts[0];
      if (sub && !RESERVED_SUBDOMAINS.has(sub)) {
        tenantSubdomain = sub;
      }
    }
  }

  if (tenantSubdomain) {
    url.pathname = `/s/${tenantSubdomain}${url.pathname === "/" ? "" : url.pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
