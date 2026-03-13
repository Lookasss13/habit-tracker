import { NextRequest, NextResponse } from 'next/server'
import { getEntriesForDate, toggleEntry } from '@/lib/entries-service'

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get('date')
  if (!date) return NextResponse.json({ error: 'date required' }, { status: 400 })
  const entries = await getEntriesForDate(date)
  return NextResponse.json(entries)
}

export async function POST(req: NextRequest) {
  const { habitId, date, completed } = await req.json()
  if (!habitId || !date) {
    return NextResponse.json({ error: 'habitId and date required' }, { status: 400 })
  }
  const entry = await toggleEntry(habitId, date, completed ?? true)
  return NextResponse.json(entry)
}
