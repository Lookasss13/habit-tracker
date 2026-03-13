interface Props {
  habitName: string
  completionRate: number
  color: string
}

export default function MiniStats({ habitName, completionRate, color }: Props) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
        <span className="text-sm text-gray-600">{habitName}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${completionRate}%`, backgroundColor: color }}
          />
        </div>
        <span className="text-xs text-gray-400 w-8 text-right">{completionRate}%</span>
      </div>
    </div>
  )
}
