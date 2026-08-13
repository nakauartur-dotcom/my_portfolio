import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function clientIp(request: NextRequest): string | null {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) {
    const first = fwd.split(",")[0].trim();
    if (first) return first;
  }
  return null;
}

function allowed(ip: string | null): boolean {
  const raw = process.env.ALLOWED_ADMIN_IPS;
  if (!raw) return true;
  if (!ip) return false;
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .includes(ip);
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminPage = pathname === "/admin" || pathname.startsWith("/admin/");
  const isAdminApi =
    pathname === "/api/admin" ||
    pathname.startsWith("/api/admin/") ||
    pathname === "/api/videos/hide" ||
    pathname.startsWith("/api/videos/hide/") ||
    (pathname === "/api/videos" && request.method !== "GET");

  if (!isAdminPage && !isAdminApi) return NextResponse.next();

  if (allowed(clientIp(request))) return NextResponse.next();

  return NextResponse.json({ error: "not found" }, { status: 404 });
}

export const config = {
  matcher: ["/admin/:path*", "/admin", "/api/admin/:path*", "/api/admin", "/api/videos/:path*", "/api/videos"],
};
