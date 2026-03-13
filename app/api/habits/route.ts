import { NextRequest, NextResponse } from 'next/server'
import { getAllHabits, createHabit } from '@/lib/habits-service'

export async function GET() {
  try {
    const habits = await getAllHabits()
    return NextResponse.json(habits)
  } catch (e) {
    return NextResponse.json({ error: 'Failed to fetch habits' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, color = '#6366f1' } = await req.json()
    if (!name?.trim()) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }
    const habit = await createHabit(name.trim(), color)
    return NextResponse.json(habit, { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: 'Failed to create habit' }, { status: 500 })
  }
}
