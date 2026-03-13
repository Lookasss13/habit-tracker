'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { format, subDays } from 'date-fns'
import HabitHeatmap from '@/components/HabitHeatmap'
import { calculateStreak, calculateLongestStreak } from '@/lib/streak'

interface Habit {
  id: string
  name: string
  color: string
  createdAt: string
}

export default function HabitDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [habit, setHabit] = useState<Habit | null>(null)
  const [dates, setDates] = useState<string[]>([])

  useEffect(() => {
    async function load() {
      const today = format(new Date(), 'yyyy-MM-dd')
      const from = format(subDays(new Date(), 179), 'yyyy-MM-dd')
      const [habitsRes, entriesRes] = await Promise.all([
        fetch('/api/habits'),
        fetch(`/api/entries/range?habitId=${id}&from=${from}&to=${today}`),
      ])
      const habits: Habit[] = await habitsRes.json()
      const entries: { date: string }[] = await entriesRes.json()
      setHabit(habits.find((h) => h.id === id) ?? null)
      setDates(entries.map((e) => e.date))
    }
    load()
  }, [id])

  if (!habit) return <div className="p-8 text-gray-400">Loading...</div>

  const today = format(new Date(), 'yyyy-MM-dd')
  const streak = calculateStreak(dates, today)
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

