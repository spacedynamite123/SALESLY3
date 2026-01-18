import { auth0 } from "@/lib/auth0";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ auth0: string }> }
) {
  const { auth0: route } = await params;
  
  // Handle profile route specifically (used by useUser hook)
  // This is the main route that was 404ing
  if (route === "profile") {
    const session = await auth0.getSession(request);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    return NextResponse.json(session.user);
  }
  
  // For other routes (login, logout, callback), return 404
  // These should be handled by /api/auth/[auth0] or middleware
  return NextResponse.json({ error: "Route not found" }, { status: 404 });
}

export const POST = GET;