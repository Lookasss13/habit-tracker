import { format, subDays } from 'date-fns'

interface Props {
  completedDates: string[]
  color: string
}

const DAYS = 180

export default function HabitHeatmap({ completedDates, color }: Props) {
  const completedSet = new Set(completedDates)
  const today = new Date()

  const cells = Array.from({ length: DAYS }, (_, i) => {
    const date = format(subDays(today, DAYS - 1 - i), 'yyyy-MM-dd')
    return { date, done: completedSet.has(date) }
  })

  // Group into weeks (columns of 7)
  const weeks: typeof cells[] = []
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7))
  }

  return (
    <div className="overflow-x-auto">
      <div className="grid grid-flow-col gap-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-rows-7 gap-1">
            {week.map((cell) => (
              <div
                key={cell.date}
                data-date={cell.date}
                title={cell.date}
                className="w-3 h-3 rounded-sm transition-colors"
                style={{
                  backgroundColor: cell.done ? color : '#e5e7eb',
                  opacity: cell.done ? 1 : 0.5,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
