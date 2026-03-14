import { useLocation, useNavigate, useParams, Link } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { useProgress, getBestAttempt } from '../hooks/useProgress'
import { getPersonalizedTarget } from '../utils/typing'
import { LessonAttempt, Lesson } from '../types'

interface ResultsState {
  attempt: LessonAttempt
  lesson: Lesson
}

const STAGE7_STAGES = new Set(['speed', 'accuracy'])

export default function Results() {
  const location = useLocation()
  const navigate = useNavigate()
  const { lessonId } = useParams<{ lessonId: string }>()
  const { progress } = useProgress()

  const state = location.state as ResultsState | null

  if (!state?.attempt || !state?.lesson) {
    navigate(`/lessons/${lessonId}`, { replace: true })
    return null
  }

  const { attempt, lesson } = state
  const passed = attempt.passed

  // Posture lessons: simple confirmation screen, no metrics
  if (lesson.stage === 'posture') {
    const nextLesson = lessons.find(l => l.sequenceNumber === lesson.sequenceNumber + 1)
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="rounded-lg border bg-white p-8 border-gray-200">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 mb-1">Got it!</h1>
          <p className="text-sm text-gray-500 mb-8">{lesson.title}</p>
          <div className="flex flex-wrap gap-3">
            {nextLesson && (
              <Link
                to={`/lessons/${nextLesson.id}`}
                className="px-4 py-2 rounded-md text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              >
                Next →
              </Link>
            )}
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

  // For Stage 7, compute personalized target from student's best WPM across all stage 7 attempts
  const isStage7 = STAGE7_STAGES.has(lesson.stage)
  const stage7BestWpm = isStage7
    ? lessons
        .filter(l => STAGE7_STAGES.has(l.stage))
        .reduce((best, l) => {
          const b = getBestAttempt(l.id, progress)
          return b && b.wpm > best ? b.wpm : best
        }, 0)
    : 0
  const effectiveTargetWpm = isStage7
    ? getPersonalizedTarget(lesson.targetWpm, stage7BestWpm)
    : lesson.targetWpm

  // Next lesson: stage 7 lessons don't chain sequentially
  const nextLesson = isStage7
    ? null
    : lessons.find(l => l.sequenceNumber === lesson.sequenceNumber + 1)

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
            target={`${effectiveTargetWpm} WPM`}
            met={attempt.wpm >= effectiveTargetWpm}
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
            {isStage7
              ? 'Keep practicing — Stage 7 lessons are always available to retry.'
              : "You haven't unlocked the next lesson yet, but you can keep practicing."}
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
