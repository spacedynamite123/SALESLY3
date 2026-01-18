import { NextRequest, NextResponse } from 'next/server'
import { auth0 } from '@/lib/auth0'
import { supabaseAdmin } from '@/lib/supabase'

// Helper function to format date as "Member since MMM YYYY"
function formatMemberSince(dateString: string | null): string {
  if (!dateString) {
    return 'Member since N/A'
  }

  const date = new Date(dateString)
  return `Member since ${date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`
}

export async function GET(request: NextRequest) {
  try {
    const session = await auth0.getSession(request)

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const { user } = session

    // Get user from Supabase using auth0_id
    const { data: userData, error: userError } = await supabaseAdmin
      .from('users')
      .select(
        'full_name, email, profile_picture, industry, product_description, created_at, total_points, job_title, deal_size, country'
      )
      .eq('auth0_id', user.sub)
      .maybeSingle()

    if (userError) {
      console.error('Error fetching user profile:', userError)
      return NextResponse.json({ error: 'Failed to fetch user profile' }, { status: 500 })
    }

    if (!userData) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const totalPoints = userData.total_points || 0
    const averageGrade = 0 // Default to 0 until column is added

    // Calculate achievements dynamically
    const achievements = [
      {
        icon: '🎯',
        label: 'First Step',
        description: 'Complete your first problem',
        unlocked: totalPoints > 0,
      },
      {
        icon: '⭐',
        label: 'High Performer',
        description: 'Achieve an average grade above 80%',
        unlocked: averageGrade > 0.8,
      },
      {
        icon: '🏆',
        label: 'Veteran',
        description: 'Earn over 1000 total points',
        unlocked: totalPoints > 1000,
      },
    ]

    return NextResponse.json({
      profile: {
        full_name: userData.full_name || null,
        email: userData.email || null,
        profile_picture: userData.profile_picture || user.picture || null,
        industry: userData.industry || null,
        product_description: userData.product_description || null,
        created_at: userData.created_at || null,
        member_since: formatMemberSince(userData.created_at),
        job_title: userData.job_title || null,
        deal_size: userData.deal_size || null,
        country: userData.country || null,
      },
      stats: {
        total_points: totalPoints,
        average_grade: averageGrade,
      },
      achievements,
    })
  } catch (error) {
    console.error('Error in profile route:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
