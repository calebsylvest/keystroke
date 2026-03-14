import { lessons } from '../data/lessons'
import { useProgress, getBestAttempt, isUnlocked } from '../hooks/useProgress'
import LessonCard from '../components/LessonCard'

export default function LessonList() {
  const { progress } = useProgress()

  const completedCount = lessons.filter(l =>
    progress.attempts.some(a => a.lessonId === l.id && a.passed)
  ).length

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900 mb-4">Lessons</h1>
        <div className="mb-2 flex items-center justify-between text-sm text-gray-500">
          <span>{completedCount} of {lessons.length} lessons completed</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-150"
            style={{ width: `${(completedCount / lessons.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-4">
        {lessons.map(lesson => {
          const unlocked = isUnlocked(lesson.id, progress)
          const passed = progress.attempts.some(a => a.lessonId === lesson.id && a.passed)
          const hasAttempt = progress.attempts.some(a => a.lessonId === lesson.id)
          const best = getBestAttempt(lesson.id, progress)
          const status = passed ? 'passed' : unlocked ? 'unlocked' : 'locked'

          return (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              status={status}
              bestAttempt={best}
              hasAttempt={hasAttempt}
            />
          )
        })}
      </div>
    </div>
  )
}
