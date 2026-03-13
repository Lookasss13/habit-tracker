import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('../prisma', () => ({
  prisma: {
    habitEntry: {
      findMany: vi.fn(),
      upsert: vi.fn(),
      delete: vi.fn(),
    },
  },
}))

import { prisma } from '../prisma'
import { getEntriesForDate, toggleEntry, getEntriesForRange } from '../entries-service'

const mockEntry = { id: 'e1', habitId: 'h1', date: '2026-03-13', completed: true }

beforeEach(() => vi.clearAllMocks())

describe('getEntriesForDate', () => {
  it('fetches completed entries for a given date', async () => {
    vi.mocked(prisma.habitEntry.findMany).mockResolvedValue([mockEntry])
    const result = await getEntriesForDate('2026-03-13')
    expect(result).toEqual([mockEntry])
    expect(prisma.habitEntry.findMany).toHaveBeenCalledWith({
      where: { date: '2026-03-13', completed: true },
    })
  })
})

describe('toggleEntry', () => {
  it('upserts an entry when toggling on', async () => {
    vi.mocked(prisma.habitEntry.upsert).mockResolvedValue(mockEntry)
    const result = await toggleEntry('h1', '2026-03-13', true)
    expect(prisma.habitEntry.upsert).toHaveBeenCalledWith({
      where: { habitId_date: { habitId: 'h1', date: '2026-03-13' } },
      create: { habitId: 'h1', date: '2026-03-13', completed: true },
      update: { completed: true },
    })
    expect(result).toEqual(mockEntry)
  })
})

describe('getEntriesForRange', () => {
  it('fetches completed entries for a habit within a date range', async () => {
    vi.mocked(prisma.habitEntry.findMany).mockResolvedValue([mockEntry])
    const result = await getEntriesForRange('h1', '2026-01-01', '2026-03-13')
    expect(result).toEqual([mockEntry])
    expect(prisma.habitEntry.findMany).toHaveBeenCalledWith({
      where: {
        habitId: 'h1',
        date: { gte: '2026-01-01', lte: '2026-03-13' },
        completed: true,
      },
    })
  })
})
