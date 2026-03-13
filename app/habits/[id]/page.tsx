'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { format, subDays } from 'date-fns'
import HabitHeatmap from '@/components/HabitHeatmap'
import { calculateStreak } from '@/lib/streak'

interface Habit {
  id: string
  name: string
  color: string
  createdAt: string
}

const TODAY = format(new Date(), 'yyyy-MM-dd')
const FROM = format(subDays(new Date(), 179), 'yyyy-MM-dd')

export default function HabitDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [habit, setHabit] = useState<Habit | null>(null)
  const [dates, setDates] = useState<string[]>([])

  useEffect(() => {
    async function load() {
      const [habitsRes, entriesRes] = await Promise.all([
        fetch('/api/habits'),
        fetch(`/api/entries/range?habitId=${id}&from=${FROM}&to=${TODAY}`),
      ])
      const habits: Habit[] = await habitsRes.json()
      const entries: { date: string }[] = await entriesRes.json()
      setHabit(habits.find((h) => h.id === id) ?? null)
      setDates(entries.map((e) => e.date))
    }
    load()
  }, [id])

  if (!habit) return <div className="p-8 text-gray-400">Loading...</div>

  const streak = calculateStreak(dates, TODAY)
  const longestStreak = calculateLongestStreak(dates)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto px-4 py-8">
        <button
          onClick={() => router.back()}
          className="text-sm text-gray-400 hover:text-gray-600 mb-6 block"
        >
          ← Back
        </button>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: habit.color }} />
          <h1 className="text-2xl font-bold text-gray-900">{habit.name}</h1>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <StatCard label="Current streak" value={`${streak}d`} color={habit.color} />
          <StatCard label="Longest streak" value={`${longestStreak}d`} color={habit.color} />
          <StatCard label="Total" value={`${dates.length}d`} color={habit.color} />
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
          <h2 className="text-sm font-semibold text-gray-500 mb-4">Last 6 months</h2>
          <HabitHeatmap completedDates={dates} color={habit.color} />
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 text-center">
      <p className="text-xl font-bold" style={{ color }}>{value}</p>
      <p className="text-xs text-gray-400 mt-1">{label}</p>
    </div>
  )
}

function calculateLongestStreak(dates: string[]): number {
  if (dates.length === 0) return 0
  const sorted = [...dates].sort()
  let max = 1, cur = 1
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1])
    const curr = new Date(sorted[i])
    const diff = (curr.getTime() - prev.getTime()) / 86400000
    cur = diff === 1 ? cur + 1 : 1
    if (cur > max) max = cur
  }
  return max
}
