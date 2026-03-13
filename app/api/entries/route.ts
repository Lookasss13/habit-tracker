import { NextRequest, NextResponse } from 'next/server'
import { getEntriesForDate, toggleEntry } from '@/lib/entries-service'

export async function GET(req: NextRequest) {
  try {
    const date = req.nextUrl.searchParams.get('date')
    if (!date) return NextResponse.json({ error: 'date required' }, { status: 400 })
    const entries = await getEntriesForDate(date)
    return NextResponse.json(entries)
  } catch (e) {
    return NextResponse.json({ error: 'Failed to fetch entries' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { habitId, date, completed } = await req.json()
    if (!habitId || !date) {
      return NextResponse.json({ error: 'habitId and date required' }, { status: 400 })
    }
    const entry = await toggleEntry(habitId, date, completed ?? true)
    return NextResponse.json(entry)
  } catch (e) {
    return NextResponse.json({ error: 'Failed to toggle entry' }, { status: 500 })
  }
}
