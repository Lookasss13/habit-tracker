import { describe, it, expect } from 'vitest'
import { calculateStreak, calculateCompletionRate, calculateLongestStreak } from '../streak'

describe('calculateStreak', () => {
  it('returns 0 for empty entries', () => {
    expect(calculateStreak([], '2026-03-13')).toBe(0)
  })

  it('returns 1 when only today is completed', () => {
    expect(calculateStreak(['2026-03-13'], '2026-03-13')).toBe(1)
  })

  it('returns 3 for 3 consecutive days ending today', () => {
    const entries = ['2026-03-11', '2026-03-12', '2026-03-13']
    expect(calculateStreak(entries, '2026-03-13')).toBe(3)
  })

  it('returns 2 when streak broke 2 days ago (today not done, yesterday+day before done)', () => {
    const entries = ['2026-03-11', '2026-03-12']
    expect(calculateStreak(entries, '2026-03-13')).toBe(2)
  })

  it('returns 0 when last completed was 2+ days ago', () => {
    const entries = ['2026-03-10', '2026-03-11']
    expect(calculateStreak(entries, '2026-03-13')).toBe(0)
  })
})

describe('calculateCompletionRate', () => {
  it('returns 0 for no entries in range', () => {
    expect(calculateCompletionRate([], 7)).toBe(0)
  })

  it('returns 100 for all 7 days completed', () => {
    const entries = [
      '2026-03-07', '2026-03-08', '2026-03-09', '2026-03-10',
      '2026-03-11', '2026-03-12', '2026-03-13',
    ]
    expect(calculateCompletionRate(entries, 7)).toBe(100)
  })

  it('returns 57 for 4 out of 7 days (rounded)', () => {
    const entries = ['2026-03-10', '2026-03-11', '2026-03-12', '2026-03-13']
    expect(calculateCompletionRate(entries, 7)).toBe(57)
  })
})

describe('calculateLongestStreak', () => {
  it('returns 0 for empty entries', () => {
    expect(calculateLongestStreak([])).toBe(0)
  })

  it('returns 1 for a single entry', () => {
    expect(calculateLongestStreak(['2026-03-13'])).toBe(1)
  })

  it('returns 3 for three consecutive days', () => {
    expect(calculateLongestStreak(['2026-03-11', '2026-03-12', '2026-03-13'])).toBe(3)
  })

  it('returns longest when there are multiple streaks', () => {
    // streak of 3 (Mar 1-3), gap, streak of 2 (Mar 10-11)
    expect(calculateLongestStreak([
      '2026-03-01', '2026-03-02', '2026-03-03',
      '2026-03-10', '2026-03-11',
    ])).toBe(3)
  })
})
