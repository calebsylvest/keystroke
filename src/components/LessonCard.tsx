import { Link } from 'react-router-dom'
import { Lesson, LessonAttempt } from '../types'

interface LessonCardProps {
  lesson: Lesson
  status: 'locked' | 'unlocked' | 'passed'
  bestAttempt: LessonAttempt | null
  hasAttempt: boolean
}

const STAGE_LABELS: Record<string, string> = {
  posture: 'Setup',
  home_row: 'Home Row',
  top_row: 'Top Row',
  bottom_row: 'Bottom Row',
  full_keyboard: 'Full Keyboard',
  capitals: 'Capitals',
  numbers: 'Numbers',
  symbols: 'Symbols',
  real_world: 'Real World',
  speed: 'Speed',
  accuracy: 'Accuracy',
}

export default function LessonCard({ lesson, status, bestAttempt, hasAttempt }: LessonCardProps) {
  const locked = status === 'locked'
  const passed = status === 'passed'

  return (
    <div
      className={[
        'rounded-lg border bg-white p-6 transition-all',
        locked ? 'opacity-50 cursor-not-allowed' : 'hover:border-gray-300 hover:shadow-sm',
        passed ? 'border-green-200' : 'border-gray-200',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-gray-400 uppercase tracking-wide">
              Lesson {lesson.sequenceNumber}
            </span>
            <span className="bg-blue-50 text-blue-700 text-xs font-medium px-2 py-0.5 rounded">
              {STAGE_LABELS[lesson.stage] ?? lesson.stage}
            </span>
            {passed && (
              <span className="text-green-600 text-sm font-medium">✓</span>
            )}
            {locked && (
              <span className="text-gray-400 text-sm">🔒</span>
            )}
          </div>
          <h2 className="text-base font-semibold text-gray-900 mb-1">{lesson.title}</h2>
          <p className="text-sm text-gray-500 line-clamp-1">{lesson.description}</p>
          {lesson.stage !== 'posture' && (
            <div className="flex gap-4 mt-2 text-xs text-gray-500">
              <span>Target: {lesson.targetWpm} WPM</span>
              <span>{lesson.targetAccuracy}% accuracy</span>
              {passed && bestAttempt && bestAttempt.wpm > 0 && (
                <span className="text-green-600 font-medium">Best: {bestAttempt.wpm} WPM</span>
              )}
            </div>
          )}
          {!passed && hasAttempt && !locked && lesson.stage !== 'posture' && (
            <div className="mt-1 text-xs text-gray-400">Keep practicing — you haven't passed yet</div>
          )}
        </div>
        {!locked && (
          <div className="flex-shrink-0">
            {passed ? (
              <div className="flex flex-col gap-2 items-end">
                <Link
                  to={`/lessons/${lesson.id}`}
                  className="px-4 py-2 rounded-md text-sm font-medium bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 w-full sm:w-auto text-center"
                >
                  Practice
                </Link>
              </div>
            ) : hasAttempt ? (
              <Link
                to={`/lessons/${lesson.id}`}
                className="px-4 py-2 rounded-md text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto text-center block"
              >
                Try Again
              </Link>
            ) : (
              <Link
                to={`/lessons/${lesson.id}`}
                className="px-4 py-2 rounded-md text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto text-center block"
              >
                {lesson.stage === 'posture' ? 'Read' : 'Start'}
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
