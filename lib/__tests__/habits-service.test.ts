import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('../prisma', () => ({
  prisma: {
    habit: {
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  },
}))

import { prisma } from '../prisma'
import { getAllHabits, createHabit, updateHabit, deleteHabit } from '../habits-service'

const mockHabit = { id: 'cltest123', name: 'Exercise', color: '#6366f1', createdAt: new Date() }

beforeEach(() => vi.clearAllMocks())

describe('getAllHabits', () => {
  it('returns all habits ordered by createdAt', async () => {
    vi.mocked(prisma.habit.findMany).mockResolvedValue([mockHabit])
    const result = await getAllHabits()
    expect(result).toEqual([mockHabit])
    expect(prisma.habit.findMany).toHaveBeenCalledWith({ orderBy: { createdAt: 'asc' } })
  })
})

describe('createHabit', () => {
  it('creates a habit with name and color', async () => {
    vi.mocked(prisma.habit.create).mockResolvedValue(mockHabit)
    const result = await createHabit('Exercise', '#6366f1')
    expect(result).toEqual(mockHabit)
    expect(prisma.habit.create).toHaveBeenCalledWith({
      data: { name: 'Exercise', color: '#6366f1' },
    })
  })
})

describe('updateHabit', () => {
  it('updates habit name', async () => {
    const updated = { ...mockHabit, name: 'Running' }
    vi.mocked(prisma.habit.update).mockResolvedValue(updated)
    const result = await updateHabit('cltest123', { name: 'Running' })
    expect(result.name).toBe('Running')
  })
})

describe('deleteHabit', () => {
  it('deletes a habit by id', async () => {
    vi.mocked(prisma.habit.delete).mockResolvedValue(mockHabit)
    await deleteHabit('cltest123')
    expect(prisma.habit.delete).toHaveBeenCalledWith({ where: { id: 'cltest123' } })
  })
})
