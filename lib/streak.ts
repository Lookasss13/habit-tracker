import { subDays, format, parseISO } from 'date-fns'

/**
 * Calculate current streak: consecutive days with entries ending today or yesterday.
 * completedDates: array of YYYY-MM-DD strings
 * today: YYYY-MM-DD string (injectable for testing)
 */
export function calculateStreak(completedDates: string[], today: string): number {
  if (completedDates.length === 0) return 0

  const dateSet = new Set(completedDates)
  const todayDate = parseISO(today)

  // Start from today; if today not done, start from yesterday
  let checkDate = dateSet.has(today) ? todayDate : subDays(todayDate, 1)

  // If neither today nor yesterday has an entry, streak is 0
  if (!dateSet.has(format(checkDate, 'yyyy-MM-dd'))) return 0

  let streak = 0
  while (dateSet.has(format(checkDate, 'yyyy-MM-dd'))) {
    streak++
    checkDate = subDays(checkDate, 1)
  }

  return streak
}

/**
 * Calculate completion rate as integer percentage for last N days.
 */
export function calculateCompletionRate(completedDates: string[], days: number): number {
  if (days === 0) return 0
  return Math.round((completedDates.length / days) * 100)
}
