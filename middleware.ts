import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { auth0 } from "./lib/auth0";

export async function middleware(request: NextRequest) {
  // Check if Auth0 is properly configured
  const hasAuth0Config = 
    (process.env.AUTH0_DOMAIN || process.env.AUTH0_ISSUER_BASE_URL) &&
    process.env.AUTH0_CLIENT_ID &&
    (process.env.AUTH0_CLIENT_SECRET || process.env.AUTH0_CLIENT_ASSERTION_SIGNING_KEY) &&
    process.env.AUTH0_SECRET &&
    (process.env.AUTH0_BASE_URL || process.env.APP_BASE_URL);

  if (!hasAuth0Config) {
    // If Auth0 is not configured, pass through the request
    // This allows the app to work without Auth0 during development
    return NextResponse.next();
  }

  // Check if auth0 instance has middleware method (it should if properly initialized)
  if (!auth0 || typeof auth0.middleware !== 'function') {
    console.warn("Auth0 middleware not available. Passing through request.");
    return NextResponse.next();
  }

  try {
    return await auth0.middleware(request);
  } catch (error) {
    console.error("Auth0 middleware error:", error);
    // If middleware fails, pass through the request
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
