import { NextResponse, type NextRequest } from "next/server";

interface CookieTokenPayload {
  role?: "USER" | "TENANT" | "SUPERADMIN";
  exp?: number;
}

const GUEST_ONLY_PATHS = ["/user/login", "/user/register", "/tenant/login", "/tenant/register", "/forgot-password"];

const USER_PRIVATE_PREFIXES = ["/bookings", "/transactions", "/reviews", "/profile"];

function readRoleFromToken(token?: string): CookieTokenPayload["role"] | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3 || !parts[1]) return null;
  try {
    const json = Buffer.from(parts[1], "base64url").toString("utf-8");
    const payload = JSON.parse(json) as CookieTokenPayload;
    if (payload.exp && payload.exp * 1000 < Date.now()) return null;
    return payload.role ?? null;
  } catch {
    return null;
  }
}

function matchesPrefix(pathname: string, prefixes: string[]): boolean {
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function resolveRedirectTarget(pathname: string, role: CookieTokenPayload["role"] | null): string | null {
  if (matchesPrefix(pathname, GUEST_ONLY_PATHS) && role) {
    return role === "TENANT" ? "/dashboard" : "/";
  }
  if (matchesPrefix(pathname, ["/dashboard"]) && role !== "TENANT") return "/";
  if ((pathname === "/" || matchesPrefix(pathname, USER_PRIVATE_PREFIXES)) && role === "TENANT") {return "/dashboard";
  }
  if (matchesPrefix(pathname, USER_PRIVATE_PREFIXES) && !role) return "/";
  return null;
}

export function proxy(request: NextRequest) {
  const token = request.cookies.get("access_token")?.value;
  const role = readRoleFromToken(token);
  const target = resolveRedirectTarget(request.nextUrl.pathname, role);
  if (target) {
    return NextResponse.redirect(new URL(target, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|ico)$).*)"],
};
