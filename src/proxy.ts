import { NextRequest, NextResponse } from "next/server";

const PUBLIC_PATHS = [
  "/",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/timetable", // public share pages
];

const AUTH_PATHS = ["/login", "/register", "/forgot-password", "/reset-password"];

// Paths that are always allowed without auth check
const ALWAYS_ALLOW = [
  "/api/auth",
  "/api/timetables/search",
  "/_next",
  "/favicon",
  "/public",
];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip always-allowed paths
  for (const prefix of ALWAYS_ALLOW) {
    if (pathname.startsWith(prefix)) return NextResponse.next();
  }

  // Always allow public timetable share pages
  if (pathname.startsWith("/timetable/")) return NextResponse.next();

  // Check authentication via Better Auth session cookie
  // Better Auth stores the session in a cookie named "better-auth.session_token"
  const sessionCookie =
    request.cookies.get("better-auth.session_token") ??
    request.cookies.get("__Secure-better-auth.session_token");

  let isAuthenticated = false;

  if (sessionCookie?.value) {
    const isAuthPath = AUTH_PATHS.some((p) => pathname.startsWith(p));
    
    if (isAuthPath) {
      // Verify session via API when trying to access auth pages.
      // This prevents infinite redirect loops if the cookie exists but the session has expired/invalidated in the database.
      try {
        const getSessionUrl = new URL("/api/auth/get-session", request.url);
        const res = await fetch(getSessionUrl, {
          headers: {
            cookie: request.headers.get("cookie") || "",
          },
        });
        if (res.ok) {
          const session = await res.json();
          isAuthenticated = !!session;
        }
      } catch {
        isAuthenticated = false;
      }
    } else {
      // For all other paths, perform a fast path check (presence of cookie only)
      // to avoid querying the database on every asset or page request.
      isAuthenticated = true;
    }
  }

  // Redirect authenticated users away from auth pages
  if (isAuthenticated && AUTH_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Check if this is a public path
  const isPublic = PUBLIC_PATHS.some(
    (p) => pathname === p || (p !== "/" && pathname.startsWith(p))
  );

  // Redirect unauthenticated users from protected pages
  if (!isAuthenticated && !isPublic) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.png$).*)"],
};
