import { lessons } from '../data/lessons'
import { useProgress, getBestAttempt, isUnlocked } from '../hooks/useProgress'
import LessonCard from '../components/LessonCard'
import type { Lesson } from '../types'

const STAGE_GROUPS: { label: string; stages: Lesson['stage'][] }[] = [
  { label: 'Stage 1 — Posture & Setup', stages: ['posture'] },
  { label: 'Stage 2 — Home Row', stages: ['home_row'] },
  { label: 'Stage 3 — Top & Bottom Rows', stages: ['top_row', 'bottom_row'] },
  { label: 'Stage 4 — Full Keyboard', stages: ['full_keyboard'] },
  { label: 'Stage 5 — Capitals, Numbers & Symbols', stages: ['capitals', 'numbers', 'symbols'] },
  { label: 'Stage 6 — Real-World Text', stages: ['real_world'] },
  { label: 'Stage 7 — Speed & Accuracy Drills', stages: ['speed', 'accuracy'] },
]

export default function LessonList() {
  const { progress } = useProgress()

  const completedCount = lessons.filter(l =>
    progress.attempts.some(a => a.lessonId === l.id && a.passed)
  ).length

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-8">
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

      <div className="space-y-10">
        {STAGE_GROUPS.map(group => {
          const groupLessons = lessons.filter(l => group.stages.includes(l.stage))
          if (groupLessons.length === 0) return null

          return (
            <div key={group.label}>
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                {group.label}
              </h2>
              <div className="space-y-3">
                {groupLessons.map(lesson => {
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
        })}
      </div>
    </div>
  )
}
