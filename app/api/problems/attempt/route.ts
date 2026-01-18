import { NextRequest, NextResponse } from 'next/server'
import { auth0 } from '@/lib/auth0'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    // Verify user authentication
    const session = await auth0.getSession(request)

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { problemId } = body

    if (!problemId) {
      return NextResponse.json({ error: 'problemId is required' }, { status: 400 })
    }

    const userId = session.user.sub // auth0_id

    // Check if result already exists
    const { data: existingResult } = await supabaseAdmin
      .from('results')
      .select('id')
      .eq('user_id', userId)
      .eq('problem_id', problemId)
      .maybeSingle()

    // Only create attempted entry if no result exists yet (don't overwrite solved attempts)
    if (!existingResult) {
      const { error: insertError } = await supabaseAdmin
        .from('results')
        .insert({
          user_id: userId,
          problem_id: problemId,
          score: 0, // 0 score indicates attempted but not solved
          feedback: null,
        })

      if (insertError) {
        console.error('Error marking problem as attempted:', insertError)
        // Continue anyway - this is not critical
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error in attempt route:', error)
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
