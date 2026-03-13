'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import ColorPicker from '@/components/ColorPicker'

interface Habit {
  id: string
  name: string
  color: string
  createdAt: string
}

export default function ManagePage() {
  const router = useRouter()
  const [habits, setHabits] = useState<Habit[]>([])
  const [newName, setNewName] = useState('')
  const [newColor, setNewColor] = useState('#6366f1')
  const [loading, setLoading] = useState(false)

  async function loadHabits() {
    const res = await fetch('/api/habits')
    setHabits(await res.json())
  }

  useEffect(() => { loadHabits() }, [])

  async function addHabit(e: React.FormEvent) {
    e.preventDefault()
    if (!newName.trim()) return
    setLoading(true)
    await fetch('/api/habits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName.trim(), color: newColor }),
    })
    setNewName('')
    await loadHabits()
    setLoading(false)
  }

  async function deleteHabit(id: string) {
    if (!confirm('Delete this habit and all its history?')) return
    await fetch(`/api/habits/${id}`, { method: 'DELETE' })
    loadHabits()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.back()}
            className="text-sm text-gray-400 hover:text-gray-600"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Manage habits</h1>
        </div>

        <form onSubmit={addHabit} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
          <h2 className="text-sm font-semibold text-gray-500 mb-3">Add new habit</h2>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Habit name..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
          <ColorPicker value={newColor} onChange={setNewColor} />
          <button
            type="submit"
            disabled={loading || !newName.trim()}
            className="mt-3 w-full bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white text-sm font-medium py-2 rounded-lg transition-colors"
          >
            {loading ? 'Adding...' : 'Add habit'}
          </button>
        </form>

        <div className="space-y-2">
          {habits.map((habit) => (
            <div
              key={habit.id}
              className="flex items-center justify-between bg-white rounded-xl border border-gray-100 shadow-sm p-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: habit.color }} />
                <span className="font-medium text-gray-800">{habit.name}</span>
              </div>
              <button
                onClick={() => deleteHabit(habit.id)}
                className="text-xs text-red-400 hover:text-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
