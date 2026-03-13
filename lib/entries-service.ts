import { prisma } from './prisma'

export async function getEntriesForDate(date: string) {
  return prisma.habitEntry.findMany({ where: { date, completed: true } })
}

export async function toggleEntry(habitId: string, date: string, completed: boolean) {
  return prisma.habitEntry.upsert({
    where: { habitId_date: { habitId, date } },
    create: { habitId, date, completed },
    update: { completed },
  })
}

export async function getEntriesForRange(habitId: string, from: string, to: string) {
  return prisma.habitEntry.findMany({
    where: {
      habitId,
      date: { gte: from, lte: to },
      completed: true,
    },
  })
}
