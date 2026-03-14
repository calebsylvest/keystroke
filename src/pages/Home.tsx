import { Link } from 'react-router-dom'
import { getProgress } from '../hooks/useProgress'
import { lessons } from '../data/lessons'

export default function Home() {
  const progress = getProgress()
  const completedCount = lessons.filter(l =>
    progress.attempts.some(a => a.lessonId === l.id && a.passed)
  ).length
  const hasProgress = completedCount > 0

  // Find current lesson (first unlocked not yet passed)
  const currentLesson = lessons.find(l =>
    progress.unlockedLessonIds.includes(l.id) &&
    !progress.attempts.some(a => a.lessonId === l.id && a.passed)
  )

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl font-semibold tracking-tight text-gray-900 mb-3">Keystroke</h1>
      <p className="text-lg text-gray-500 mb-10">Learn to type. One lesson at a time.</p>
      {hasProgress && currentLesson ? (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to={`/lessons/${currentLesson.id}`}
            className="px-6 py-3 rounded-md text-base font-medium bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto transition-colors"
          >
            Continue
          </Link>
          <Link
            to="/lessons"
            className="px-6 py-3 rounded-md text-base font-medium bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 w-full sm:w-auto transition-colors"
          >
            All Lessons
          </Link>
        </div>
      ) : (
        <Link
          to="/lessons"
          className="inline-block px-6 py-3 rounded-md text-base font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors"
        >
          Start Learning
        </Link>
      )}
    </div>
  )
}
