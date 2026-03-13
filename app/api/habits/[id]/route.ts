import { NextRequest, NextResponse } from 'next/server'
import { updateHabit, deleteHabit } from '@/lib/habits-service'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = await req.json()
  const habit = await updateHabit(id, data)
  return NextResponse.json(habit)
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  await deleteHabit(id)
  return NextResponse.json({ ok: true })
}
