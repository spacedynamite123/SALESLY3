import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const country = searchParams.get('country')
    const industry = searchParams.get('industry')
    const saleType = searchParams.get('sale_type')

    // Build query with filters (exclude average_score - will calculate from results)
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

    const { data: users, error } = await query

    if (error) {
      console.error('Error fetching leaderboard:', error)
      return NextResponse.json(
        { error: 'Failed to fetch leaderboard', details: error.message },
        { status: 500 }
      )
    }

    if (!users || users.length === 0) {
      return NextResponse.json([])
    }

    // Calculate average_score for each user from results table
    const userIds = users.map((u: any) => u.id)
    const { data: allResults, error: resultsError } = await supabaseAdmin
      .from('results')
      .select('user_id, score')
      .in('user_id', userIds)

    if (resultsError) {
      console.error('Error fetching results for average_score calculation:', resultsError)
      // Continue with average_score as 0 if results fetch fails
    }

    // Calculate average_score for each user
    const resultsByUserId: Record<string, number[]> = {}
    if (allResults) {
      allResults.forEach((result: any) => {
        if (!resultsByUserId[result.user_id]) {
          resultsByUserId[result.user_id] = []
        }
        if (result.score !== null && result.score !== undefined) {
          resultsByUserId[result.user_id].push(result.score)
        }
      })
    }

    // Add average_score and rank to each user
    const rankedData = (users || []).map((user: any, index: number) => {
      const userResults = resultsByUserId[user.id] || []
      const averageGrade = userResults.length > 0
        ? userResults.reduce((sum: number, score: number) => sum + score, 0) / userResults.length / 100
        : 0

      return {
        ...user,
        average_score: averageGrade,
        rank: index + 1,
      }
    })

    return NextResponse.json(rankedData)
  } catch (error) {
    console.error('Unexpected error fetching leaderboard:', error)
    return NextResponse.json(
      { error: 'Unexpected error occurred' },
      { status: 500 }
    )
  }
}
