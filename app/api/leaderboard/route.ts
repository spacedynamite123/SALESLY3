import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const country = searchParams.get('country')
    const industry = searchParams.get('industry')
    const saleType = searchParams.get('sale_type')

    // Build query with filters
    let query = supabaseAdmin
      .from('users')
      .select('id, full_name, profile_picture, total_points, country, industry, sale_type')
      .order('total_points', { ascending: false })

    // Apply filters if provided
    if (country) {
      query = query.eq('country', country)
    }
    if (industry) {
      query = query.eq('industry', industry)
    }
    if (saleType) {
      query = query.eq('sale_type', saleType)
    }

    const { data, error } = await query

    if (error) {
      console.error('Error fetching leaderboard:', error)
      return NextResponse.json(
        { error: 'Failed to fetch leaderboard', details: error.message },
        { status: 500 }
      )
    }

    // Add rank to each user (rank is based on position in sorted array)
    const rankedData = (data || []).map((user, index) => ({
      ...user,
      rank: index + 1,
    }))

    return NextResponse.json(rankedData || [])
  } catch (error) {
    console.error('Unexpected error fetching leaderboard:', error)
    return NextResponse.json(
      { error: 'Unexpected error occurred' },
      { status: 500 }
    )
  }
}
