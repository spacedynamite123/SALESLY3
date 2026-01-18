import { auth0 } from "@/lib/auth0";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ auth0: string }> }
) {
  const { auth0: route } = await params;
  
  // Handle profile route specifically (used by useUser hook)
  if (route === "profile") {
    const session = await auth0.getSession(request);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    return NextResponse.json(session.user);
  }
  
  // For other routes (login, logout, callback), the middleware handles them
  // This route handler exists so Next.js recognizes the route
  // The actual handling is done by auth0.middleware() in middleware.ts
  return NextResponse.json({ error: "Route handled by middleware" }, { status: 404 });
}

export const POST = GET;
