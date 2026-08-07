import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

type Locale = "en" | "pl";

const COOKIE = "lang";

function detectLocale(request: NextRequest): Locale {
  const cookie = request.cookies.get(COOKIE)?.value;
  if (cookie === "en" || cookie === "pl") return cookie;
  const accept = request.headers.get("accept-language") ?? "";
  const primary = accept.split(",")[0]?.split("-")[0]?.trim().toLowerCase() ?? "";
  return primary === "pl" ? "pl" : "en";
}

function hasLocale(pathname: string) {
  return (
    pathname === "/en" ||
    pathname === "/pl" ||
    pathname.startsWith("/en/") ||
    pathname.startsWith("/pl/")
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (hasLocale(pathname)) return;

  const locale = detectLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url);
  response.cookies.set(COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return response;
}

export const config = {
  matcher: ["/((?!_next|api|admin|media|icon\\.png|robots\\.txt|sitemap\\.xml|video-camera\\.png).*)"],
};
