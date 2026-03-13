'use client'

interface Habit {
  id: string
  name: string
  color: string
  createdAt: Date
}

interface Props {
  habit: Habit
  completed: boolean
  streak: number
  onToggle: (habitId: string, completed: boolean) => void
}

export default function HabitCheckbox({ habit, completed, streak, onToggle }: Props) {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => onToggle(habit.id, e.target.checked)}
          className="w-5 h-5 rounded cursor-pointer"
          style={{ accentColor: habit.color }}
        />
        <div>
          <span className="font-medium text-gray-800">{habit.name}</span>
          {streak > 0 && (
            <p className="text-xs text-gray-400 mt-0.5">🔥 {streak} day streak</p>
          )}
        </div>
      </div>
      <div
        className="w-3 h-3 rounded-full"
        style={{ backgroundColor: habit.color }}
      />
    </div>
  )
}
