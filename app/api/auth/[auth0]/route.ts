import { NextRequest, NextResponse } from 'next/server';
import { auth0 } from '@/lib/auth0';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ auth0: string }> }
) {
  // Await params in Next.js 16 (params is now a Promise)
  const { auth0: route } = await params;

  try {
    // Handle profile route - this is what useUser() calls
    if (route === 'profile') {
      // Use getSession() similar to onboarding route
      const session = await auth0.getSession(request);
      if (!session || !session.user) {
        return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
      }
      return NextResponse.json(session.user);
    }

    // For other routes (login, callback, logout), return 404
    // These should be handled by middleware, but if they reach here, they're not configured
    return NextResponse.json({ error: 'Route not found' }, { status: 404 });
  } catch (error) {
    console.error('Auth0 route error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ auth0: string }> }
) {
  // Await params in Next.js 16 (params is now a Promise)
  const { auth0: route } = await params;

  try {
    // Handle POST requests for specific routes if needed
    // For now, return 404 as POST routes should be handled by middleware
    return NextResponse.json({ error: 'Route not found' }, { status: 404 });
  } catch (error) {
    console.error('Auth0 route error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
