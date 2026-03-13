import { prisma } from './prisma'

export async function getAllHabits() {
  return prisma.habit.findMany({ orderBy: { createdAt: 'asc' } })
}

export async function createHabit(name: string, color: string) {
  return prisma.habit.create({ data: { name, color } })
}

export async function updateHabit(id: string, data: { name?: string; color?: string }) {
  return prisma.habit.update({ where: { id }, data })
}

export async function deleteHabit(id: string) {
  return prisma.habit.delete({ where: { id } })
}
