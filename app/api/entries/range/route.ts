import { NextRequest, NextResponse } from 'next/server'
import { getEntriesForRange } from '@/lib/entries-service'

export async function GET(req: NextRequest) {
  try {
    const habitId = req.nextUrl.searchParams.get('habitId')
    const from = req.nextUrl.searchParams.get('from')
    const to = req.nextUrl.searchParams.get('to')
    if (!habitId || !from || !to) {
      return NextResponse.json({ error: 'habitId, from, and to required' }, { status: 400 })
    }
    const entries = await getEntriesForRange(habitId, from, to)
    return NextResponse.json(entries)
  } catch (e) {
    return NextResponse.json({ error: 'Failed to fetch entries' }, { status: 500 })
  }
}
