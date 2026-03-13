import { NextRequest, NextResponse } from 'next/server'
import { updateHabit, deleteHabit } from '@/lib/habits-service'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await req.json()
    const data: { name?: string; color?: string } = {}
    if (typeof body.name === 'string') data.name = body.name.trim()
    if (typeof body.color === 'string') data.color = body.color
    const habit = await updateHabit(id, data)
    return NextResponse.json(habit)
  } catch (e) {
    return NextResponse.json({ error: 'Failed to update habit' }, { status: 500 })
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await deleteHabit(id)
    return NextResponse.json({ ok: true })
  } catch (e) {
    return NextResponse.json({ error: 'Failed to delete habit' }, { status: 500 })
  }
}
