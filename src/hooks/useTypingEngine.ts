import { useState, useEffect, useRef, useCallback } from 'react'
import { CharState, TypingEngineState } from '../types'
import { calculateWpm, calculateAccuracy } from '../utils/typing'

const IGNORED_KEYS = new Set([
  'Shift', 'CapsLock', 'Meta', 'Control', 'Alt', 'Tab',
  'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
  'Escape',
])

export function useTypingEngine(content: string): TypingEngineState {
  const [typedChars, setTypedChars] = useState<CharState[]>(() =>
    Array(content.length).fill('pending') as CharState[]
  )
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isStarted, setIsStarted] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)

  // Use refs for mutable values accessed in callbacks
  const currentIndexRef = useRef(0)
  const typedCharsRef = useRef<CharState[]>(Array(content.length).fill('pending') as CharState[])
  const isStartedRef = useRef(false)
  const isCompleteRef = useRef(false)
  const totalKeystrokesRef = useRef(0)
  const errorCountRef = useRef(0)
  const startTimeRef = useRef<number | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const stopTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const handleKeyPress = useCallback((key: string) => {
    if (isCompleteRef.current) return
    if (IGNORED_KEYS.has(key)) return
    if (key.startsWith('F') && key.length <= 3 && !isNaN(Number(key.slice(1)))) return

    if (key === 'Backspace') {
      if (currentIndexRef.current === 0) return
      const newIndex = currentIndexRef.current - 1
      const newChars = [...typedCharsRef.current]
      newChars[newIndex] = 'pending'
      typedCharsRef.current = newChars
      currentIndexRef.current = newIndex
      setTypedChars([...newChars])
      setCurrentIndex(newIndex)
      return
    }

    // Normalize Enter key to \n for lessons that contain newlines
    const normalizedKey = key === 'Enter' ? '\n' : key

    if (normalizedKey.length !== 1) return

    // Start timer on first real keypress
    if (!isStartedRef.current) {
      isStartedRef.current = true
      setIsStarted(true)
      startTimeRef.current = Date.now()
      timerRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - (startTimeRef.current ?? Date.now())) / 1000)
        setElapsedSeconds(elapsed)
        const correctCount = typedCharsRef.current.filter(s => s === 'correct').length
        setWpm(calculateWpm(correctCount, Math.max(1, elapsed)))
      }, 1000)
    }

    const idx = currentIndexRef.current
    totalKeystrokesRef.current += 1

    if (normalizedKey === content[idx]) {
      const newChars = [...typedCharsRef.current]
      newChars[idx] = 'correct'
      typedCharsRef.current = newChars
      const newIndex = idx + 1
      currentIndexRef.current = newIndex
      setTypedChars([...newChars])
      setCurrentIndex(newIndex)

      if (newIndex === content.length) {
        isCompleteRef.current = true
        setIsComplete(true)
        stopTimer()
        // Final WPM calculation
        const elapsed = Math.floor((Date.now() - (startTimeRef.current ?? Date.now())) / 1000)
        setElapsedSeconds(elapsed)
        setWpm(calculateWpm(newChars.filter(s => s === 'correct').length, Math.max(1, elapsed)))
      }
    } else {
      errorCountRef.current += 1
      const newChars = [...typedCharsRef.current]
      newChars[idx] = 'incorrect'
      typedCharsRef.current = newChars
      setTypedChars([...newChars])
    }

    setAccuracy(calculateAccuracy(totalKeystrokesRef.current, errorCountRef.current))
  }, [content, stopTimer])

  const reset = useCallback(() => {
    stopTimer()
    const fresh: CharState[] = Array(content.length).fill('pending')
    typedCharsRef.current = fresh
    currentIndexRef.current = 0
    isStartedRef.current = false
    isCompleteRef.current = false
    totalKeystrokesRef.current = 0
    errorCountRef.current = 0
    startTimeRef.current = null
    setTypedChars([...fresh])
    setCurrentIndex(0)
    setIsStarted(false)
    setIsComplete(false)
    setWpm(0)
    setAccuracy(100)
    setElapsedSeconds(0)
  }, [content, stopTimer])

  // Reset when content changes
  useEffect(() => {
    reset()
  }, [content]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    return () => stopTimer()
  }, [stopTimer])

  return {
    typedChars,
    currentIndex,
    isStarted,
    isComplete,
    wpm,
    accuracy,
    elapsedSeconds,
    totalKeystrokes: totalKeystrokesRef.current,
    errorCount: errorCountRef.current,
    handleKeyPress,
    reset,
  }
}
