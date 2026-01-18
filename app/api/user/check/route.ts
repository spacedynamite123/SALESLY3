import { NextRequest, NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const auth0Id = searchParams.get("auth0_id")
    const email = searchParams.get("email")

    // Prefer auth0_id check, fallback to email for backwards compatibility
    let query = supabaseAdmin.from("users").select("*")

    if (auth0Id) {
      query = query.eq("auth0_id", auth0Id)
    } else if (email) {
      query = query.eq("email", email)
    } else {
      return NextResponse.json({ exists: false, error: "auth0_id or email parameter is required" }, { status: 400 })
    }

    const { data, error } = await query.maybeSingle()

    if (error) {
      console.error("Error querying users table:", error)
      // Default to false on error - force onboarding
      return NextResponse.json({ exists: false })
    }

    // If data exists, user is in the database
    // Check if onboarding is completed
    const setupComplete = !!data && data.onboarding_completed === true;

    return NextResponse.json({
      exists: !!data,
      setupComplete: setupComplete,
      profile: data || undefined,
    })
  } catch (error) {
    console.error("Error in /api/user/check:", error)
    // Default to false on error - force onboarding
    return NextResponse.json({ exists: false })
  }
}