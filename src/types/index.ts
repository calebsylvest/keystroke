export interface Lesson {
  id: string
  sequenceNumber: number
  title: string
  description: string
  stage: 'posture' | 'home_row' | 'top_row' | 'bottom_row' | 'full_keyboard' | 'capitals' | 'numbers' | 'symbols' | 'real_world' | 'speed' | 'accuracy'
  targetKeys: string[]
  content: string
  targetWpm: number
  targetAccuracy: number
}

export interface LessonAttempt {
  lessonId: string
  wpm: number
  accuracy: number
  durationSeconds: number
  passed: boolean
  completedAt: string
}

export interface Progress {
  attempts: LessonAttempt[]
  unlockedLessonIds: string[]
}

export type CharState = 'pending' | 'correct' | 'incorrect'

export interface TypingEngineState {
  typedChars: CharState[]
  currentIndex: number
  isStarted: boolean
  isComplete: boolean
  wpm: number
  accuracy: number
  elapsedSeconds: number
  totalKeystrokes: number
  errorCount: number
  handleKeyPress: (key: string) => void
  reset: () => void
}
