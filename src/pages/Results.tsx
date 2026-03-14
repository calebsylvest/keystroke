import { useLocation, useNavigate, useParams, Link } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { LessonAttempt, Lesson } from '../types'

interface ResultsState {
  attempt: LessonAttempt
  lesson: Lesson
}

export default function Results() {
  const location = useLocation()
  const navigate = useNavigate()
  const { lessonId } = useParams<{ lessonId: string }>()

  const state = location.state as ResultsState | null

  if (!state?.attempt || !state?.lesson) {
    // No state — redirect to lesson
    navigate(`/lessons/${lessonId}`, { replace: true })
    return null
  }

  const { attempt, lesson } = state
  const passed = attempt.passed

  const nextLesson = lessons.find(l => l.sequenceNumber === lesson.sequenceNumber + 1)

  const MetricRow = ({
    label,
    value,
    target,
    met,
  }: {
    label: string
    value: string
    target: string
    met: boolean
  }) => (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-500 w-28">{label}</span>
      <span className="text-lg font-semibold text-gray-900 w-24 text-right">{value}</span>
      <span className="text-sm text-gray-400 w-32 text-right">Target: {target}</span>
      <span className={`text-lg w-6 text-right ${met ? 'text-green-500' : 'text-red-500'}`}>
        {met ? '✓' : '✗'}
      </span>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="rounded-lg border bg-white p-8 border-gray-200">
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900 mb-1">
          {passed ? 'Lesson Complete!' : 'Good effort!'}
        </h1>
        <p className="text-sm text-gray-500 mb-6">{lesson.title}</p>

        <div className="mb-8">
          <MetricRow
            label="Your Speed"
            value={`${attempt.wpm} WPM`}
            target={`${lesson.targetWpm} WPM`}
            met={attempt.wpm >= lesson.targetWpm}
          />
          <MetricRow
            label="Your Accuracy"
            value={`${attempt.accuracy.toFixed(1)}%`}
            target={`${lesson.targetAccuracy}%`}
            met={attempt.accuracy >= lesson.targetAccuracy}
          />
        </div>

        {!passed && (
          <p className="text-sm text-gray-500 mb-6">
            You haven't unlocked the next lesson yet, but you can keep practicing.
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          {passed && nextLesson && (
            <Link
              to={`/lessons/${nextLesson.id}`}
              className="px-4 py-2 rounded-md text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors"
            >
              Next Lesson →
            </Link>
          )}
          <Link
            to={`/lessons/${lesson.id}`}
            className="px-4 py-2 rounded-md text-sm font-medium bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 transition-colors"
          >
            {passed ? 'Practice Again' : 'Try Again'}
          </Link>
          <Link
            to="/lessons"
            className="px-4 py-2 rounded-md text-sm font-medium bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 transition-colors"
          >
            All Lessons
          </Link>
        </div>
      </div>
    </div>
  )
}
