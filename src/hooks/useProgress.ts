import { useState, useCallback } from 'react'
import { Progress, LessonAttempt } from '../types'
import { lessons } from '../data/lessons'

const STORAGE_KEY = 'keystroke_progress'

const DEFAULT_PROGRESS: Progress = {
  attempts: [],
  unlockedLessonIds: ['lesson-1-1'],
}

export function getProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const stored = JSON.parse(raw) as Progress
    // If stored progress references no valid lesson IDs, the data is stale — reset
    const validIds = new Set(lessons.map(l => l.id))
    const hasValidUnlocked = stored.unlockedLessonIds.some(id => validIds.has(id))
    if (!hasValidUnlocked) {
      saveProgress(DEFAULT_PROGRESS)
      return DEFAULT_PROGRESS
    }
    return stored
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function saveProgress(progress: Progress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

export function isUnlocked(lessonId: string, progress: Progress): boolean {
  return progress.unlockedLessonIds.includes(lessonId)
}

export function getBestAttempt(lessonId: string, progress: Progress): LessonAttempt | null {
  const passed = progress.attempts.filter(a => a.lessonId === lessonId && a.passed)
  if (passed.length === 0) return null
  return passed.reduce((best, a) => (a.wpm > best.wpm ? a : best))
}

export function recordAttempt(attempt: LessonAttempt): Progress {
  const progress = getProgress()
  const newAttempts = [...progress.attempts, attempt]
  let newUnlocked = [...progress.unlockedLessonIds]

  if (attempt.passed) {
    const currentLesson = lessons.find(l => l.id === attempt.lessonId)
    if (currentLesson) {
      // When lesson 6.8 is passed, unlock all Stage 7 lessons at once
      if (currentLesson.id === 'lesson-6-8') {
        const stage7Ids = lessons
          .filter(l => l.stage === 'speed' || l.stage === 'accuracy')
          .map(l => l.id)
        for (const id of stage7Ids) {
          if (!newUnlocked.includes(id)) newUnlocked = [...newUnlocked, id]
        }
      } else {
        const nextLesson = lessons.find(l => l.sequenceNumber === currentLesson.sequenceNumber + 1)
        if (nextLesson && !newUnlocked.includes(nextLesson.id)) {
          newUnlocked = [...newUnlocked, nextLesson.id]
        }
      }
    }
  }

  const newProgress: Progress = { attempts: newAttempts, unlockedLessonIds: newUnlocked }
  saveProgress(newProgress)
  return newProgress
}

export function resetProgress(): void {
  localStorage.removeItem(STORAGE_KEY)
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(getProgress)

  const handleRecordAttempt = useCallback((attempt: LessonAttempt) => {
    const newProgress = recordAttempt(attempt)
    setProgress(newProgress)
    return newProgress
  }, [])

  const handleReset = useCallback(() => {
    resetProgress()
    setProgress(DEFAULT_PROGRESS)
  }, [])

  return { progress, recordAttempt: handleRecordAttempt, resetProgress: handleReset }
}
