import { formatTime } from '../utils/typing'

interface StatsBarProps {
  wpm: number
  accuracy: number
  elapsedSeconds: number
}

export default function StatsBar({ wpm, accuracy, elapsedSeconds }: StatsBarProps) {
  return (
    <div className="flex items-center justify-center gap-8 py-3 bg-white border-b border-gray-200">
      <div className="text-center">
        <div className="text-2xl font-semibold text-gray-900">{wpm}</div>
        <div className="text-xs text-gray-500 uppercase tracking-wide">WPM</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-semibold text-gray-900">{accuracy.toFixed(1)}%</div>
        <div className="text-xs text-gray-500 uppercase tracking-wide">Accuracy</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-semibold text-gray-900">{formatTime(elapsedSeconds)}</div>
        <div className="text-xs text-gray-500 uppercase tracking-wide">Time</div>
      </div>
    </div>
  )
}
