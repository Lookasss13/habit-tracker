'use client'

import { useEffect, useState, useCallback } from 'react'
import { format, subDays } from 'date-fns'
import HabitCheckbox from '@/components/HabitCheckbox'
import MiniStats from '@/components/MiniStats'
import { calculateStreak, calculateCompletionRate } from '@/lib/streak'
import Link from 'next/link'

interface Habit {
  id: string
  name: string
  color: string
  createdAt: string
}

function getLast7Days(): string[] {
  return Array.from({ length: 7 }, (_, i) =>
    format(subDays(new Date(), 6 - i), 'yyyy-MM-dd')
  )
}

export default function HomePage() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [completedToday, setCompletedToday] = useState<Set<string>>(new Set())
  const [streaks, setStreaks] = useState<Record<string, number>>({})
  const [rates, setRates] = useState<Record<string, number>>({})

  const loadData = useCallback(async () => {
    const TODAY = format(new Date(), 'yyyy-MM-dd')
    const [habitsRes, entriesRes] = await Promise.all([
      fetch('/api/habits'),
      fetch(`/api/entries?date=${TODAY}`),
    ])
    const habitsData: Habit[] = await habitsRes.json()
    const todayEntries: { habitId: string }[] = await entriesRes.json()

    setHabits(habitsData)
    setCompletedToday(new Set(todayEntries.map((e) => e.habitId)))

    const last30From = format(subDays(new Date(), 29), 'yyyy-MM-dd')
    const last7Days = getLast7Days()

    const streakMap: Record<string, number> = {}
    const rateMap: Record<string, number> = {}

    await Promise.all(
      habitsData.map(async (habit) => {
        const res = await fetch(
          `/api/entries/range?habitId=${habit.id}&from=${last30From}&to=${TODAY}`
        )
        const entries: { date: string }[] = await res.json()
        const dates = entries.map((e) => e.date)
        streakMap[habit.id] = calculateStreak(dates, TODAY)
        const last7Completed = dates.filter((d) => last7Days.includes(d))
        rateMap[habit.id] = calculateCompletionRate(last7Completed, 7)
      })
    )
    setStreaks(streakMap)
    setRates(rateMap)
  }, [])

  useEffect(() => { loadData() }, [loadData])

  const handleToggle = async (habitId: string, completed: boolean) => {
    const today = format(new Date(), 'yyyy-MM-dd')
    setCompletedToday((prev) => {
      const next = new Set(prev)
      completed ? next.add(habitId) : next.delete(habitId)
      return next
    })
    await fetch('/api/entries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ habitId, date: today, completed }),
    })
    loadData()
  }

  const doneCount = habits.filter((h) => completedToday.has(h.id)).length

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Today</h1>
            <p className="text-sm text-gray-400">
              {format(new Date(), 'EEEE, MMMM d')}
            </p>
          </div>
          <Link
            href="/manage"
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Manage
          </Link>
        </div>

        {habits.length > 0 && (
          <div className="bg-indigo-50 rounded-xl p-4 mb-6">
            <p className="text-sm text-indigo-700 font-medium">
              {doneCount} / {habits.length} completed today
            </p>
            <div className="w-full h-1.5 bg-indigo-100 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all"
                style={{ width: `${habits.length > 0 ? (doneCount / habits.length) * 100 : 0}%` }}
              />
            </div>
          </div>
        )}

        {habits.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 mb-4">No habits yet.</p>
            <Link href="/manage" className="text-indigo-600 font-medium">
              Add your first habit →
            </Link>
          </div>
        ) : (
          <div className="space-y-3 mb-8">
            {habits.map((habit) => (
              <Link key={habit.id} href={`/habits/${habit.id}`} className="block">
                <HabitCheckbox
                  habit={{ ...habit, createdAt: new Date(habit.createdAt) }}
                  completed={completedToday.has(habit.id)}
                  streak={streaks[habit.id] ?? 0}
                  onToggle={(id, c) => { handleToggle(id, c) }}
                />
              </Link>
            ))}
          </div>
        )}

        {habits.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <h2 className="text-sm font-semibold text-gray-500 mb-3">Last 7 days</h2>
            {habits.map((habit) => (
              <MiniStats
                key={habit.id}
                habitName={habit.name}
                completionRate={rates[habit.id] ?? 0}
                color={habit.color}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
