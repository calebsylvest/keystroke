import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { useProgress, isUnlocked } from '../hooks/useProgress'
import { useTypingEngine } from '../hooks/useTypingEngine'
import { isPassing } from '../utils/typing'
import TypingArea from '../components/TypingArea'
import StatsBar from '../components/StatsBar'
import ProgressBar from '../components/ProgressBar'
import KeyboardDiagram from '../components/KeyboardDiagram'

export default function Lesson() {
  const { lessonId } = useParams<{ lessonId: string }>()
  const navigate = useNavigate()
  const { progress, recordAttempt } = useProgress()
  const [phase, setPhase] = useState<'pre' | 'active'>('pre')
  const hasRecordedRef = useRef(false)

  const lesson = lessons.find(l => l.id === lessonId)
  const engine = useTypingEngine(lesson?.content ?? '')

  useEffect(() => {
    if (!lesson || !isUnlocked(lesson.id, progress)) {
      navigate('/lessons', { replace: true })
    }
  }, [lesson, navigate]) // eslint-disable-line react-hooks/exhaustive-deps

  // Lock page scroll during active typing
  useEffect(() => {
    if (phase === 'active') {
      window.scrollTo(0, 0)
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = '' }
    }
  }, [phase])

  useEffect(() => {
    if (engine.isComplete && lesson && !hasRecordedRef.current) {
      hasRecordedRef.current = true
      const passed = isPassing(engine.wpm, engine.accuracy, lesson.targetWpm, lesson.targetAccuracy)
      const attempt = {
        lessonId: lesson.id,
        wpm: engine.wpm,
        accuracy: engine.accuracy,
        durationSeconds: engine.elapsedSeconds,
        passed,
        completedAt: new Date().toISOString(),
      }
      recordAttempt(attempt)
      navigate(`/lessons/${lesson.id}/results`, {
        state: { attempt, lesson },
      })
    }
  }, [engine.isComplete]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!lesson) return null

  const isPosture = lesson.stage === 'posture'

  const handleGotIt = () => {
    const attempt = {
      lessonId: lesson.id,
      wpm: 0,
      accuracy: 100,
      durationSeconds: 0,
      passed: true,
      completedAt: new Date().toISOString(),
    }
    recordAttempt(attempt)
    navigate(`/lessons/${lesson.id}/results`, { state: { attempt, lesson } })
  }

  const handleBegin = () => {
    hasRecordedRef.current = false
    engine.reset()
    setPhase('active')
    setTimeout(() => {
      document.querySelector<HTMLInputElement>('input[aria-label="Typing input"]')?.focus()
    }, 50)
  }

  // Posture lessons: show instructional text + "Got it" button, no typing
  if (isPosture) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-1">
          Lesson {lesson.sequenceNumber}
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900 mb-6">{lesson.title}</h1>
        <div className="prose prose-gray max-w-none mb-8">
          {lesson.description.split('\n\n').map((para, i) => (
            <p key={i} className="text-gray-600 leading-relaxed mb-4 whitespace-pre-line">{para}</p>
          ))}
        </div>
        <button
          onClick={handleGotIt}
          className="px-6 py-3 rounded-md text-base font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors"
        >
          Got it — continue
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {phase === 'active' && (
        <div className="sticky top-14">
          <StatsBar wpm={engine.wpm} accuracy={engine.accuracy} elapsedSeconds={engine.elapsedSeconds} />
        </div>
      )}

      <div className="max-w-2xl mx-auto px-4 py-8">
        {phase === 'pre' ? (
          <div>
            <div className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-1">
              Lesson {lesson.sequenceNumber}
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900 mb-2">{lesson.title}</h1>
            <p className="text-gray-600 leading-relaxed mb-6">{lesson.description}</p>

            <div className="flex gap-6 mb-6 text-sm text-gray-500">
              <span>Target: <strong className="text-gray-700">{lesson.targetWpm} WPM</strong></span>
              <span>Accuracy: <strong className="text-gray-700">{lesson.targetAccuracy}%</strong></span>
            </div>

            <KeyboardDiagram highlightedKeys={lesson.targetKeys} />

            <div className="mt-6">
              <button
                onClick={handleBegin}
                className="px-6 py-3 rounded-md text-base font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors w-full sm:w-auto"
              >
                Begin
              </button>
            </div>

            <div className="mt-8 p-4 bg-gray-100 rounded-lg font-mono text-sm text-gray-500 leading-8 select-none whitespace-pre-wrap">
              {lesson.content}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <TypingArea
              content={lesson.content}
              typedChars={engine.typedChars}
              currentIndex={engine.currentIndex}
              isStarted={engine.isStarted}
              onKeyPress={engine.handleKeyPress}
            />
            <ProgressBar current={engine.currentIndex} total={lesson.content.length} />
            <div className="flex justify-end">
              <button
                onClick={() => navigate('/lessons')}
                className="text-sm text-gray-400 hover:text-red-500 transition-colors"
              >
                Give Up
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
