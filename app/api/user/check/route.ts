import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const email = searchParams.get("email")

    if (!email) {
      return NextResponse.json({ exists: false, error: "Email parameter is required" }, { status: 400 })
    }

    // Query Supabase for user with this email
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .maybeSingle()

    if (error) {
      console.error("Error querying users table:", error)
      // Default to false on error - force onboarding
      return NextResponse.json({ exists: false })
    }

    // If data exists, user is in the database
    return NextResponse.json({
      exists: !!data,
      user: data || undefined,
    })
  } catch (error) {
    console.error("Error in /api/user/check:", error)
    // Default to false on error - force onboarding
    return NextResponse.json({ exists: false })
  }
}