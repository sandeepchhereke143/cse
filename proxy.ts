import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const legacy: Record<string, string> = {
  "/social events": "/social-events/",
  "/corporate seminars": "/corporate-events/",
  "/wedding events": "/weddings/",
  "/birthday parties": "/birthday-parties/",
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.includes(".")) return NextResponse.next();

  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }

  const destination = legacy[decoded.replace(/\/+$/, "").toLowerCase()];
  if (destination) return permanent(request, destination);

  if (pathname.length > 1 && !pathname.endsWith("/")) {
    return permanent(request, `${pathname}/`);
  }

  return NextResponse.next();
}

function permanent(request: NextRequest, pathname: string) {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const target = new URL(request.url);
  target.pathname = path;
  target.search = request.nextUrl.search;
  const location = `${target.origin}${path}${target.search}`;
  return NextResponse.redirect(location, 308);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|photos/|favicon.ico).*)"],
};
