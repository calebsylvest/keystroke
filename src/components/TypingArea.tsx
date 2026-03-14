import { useRef, useEffect, useState } from 'react'
import { CharState } from '../types'

type ScrollMode = 'typewriter' | 'word'
type CursorStyle = 'bar' | 'underline' | 'box'

const MODE_STORAGE_KEY = 'keystroke_scroll_mode'
const CURSOR_STORAGE_KEY = 'keystroke_cursor_style'

interface TypingAreaProps {
  content: string
  typedChars: CharState[]
  currentIndex: number
  isStarted: boolean
  onKeyPress: (key: string) => void
}

function getWordMidIndex(content: string, index: number): number {
  const clampedIndex = Math.min(index, content.length - 1)
  let start = clampedIndex
  while (start > 0 && content[start - 1] !== ' ') start--
  let end = clampedIndex
  while (end < content.length && content[end] !== ' ') end++
  return Math.floor((start + end) / 2)
}

export default function TypingArea({ content, typedChars, currentIndex, isStarted, onKeyPress }: TypingAreaProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const anchorRef = useRef<HTMLSpanElement>(null)
  const [translateX, setTranslateX] = useState(0)
  const mode: ScrollMode = (localStorage.getItem(MODE_STORAGE_KEY) as ScrollMode) ?? 'typewriter'
  const cursorStyle: CursorStyle = (localStorage.getItem(CURSOR_STORAGE_KEY) as CursorStyle) ?? 'bar'
  const cursorClass = `cursor-${cursorStyle}`

  useEffect(() => {
    if (isStarted) inputRef.current?.focus()
  }, [isStarted])

  useEffect(() => {
    if (anchorRef.current && containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth
      const anchorLeft = anchorRef.current.offsetLeft
      setTranslateX(containerWidth / 2 - anchorLeft)
    }
  }, [currentIndex])

  const focusInput = () => inputRef.current?.focus()

  const handleKeyDown = (e: React.KeyboardEvent) => {
    e.preventDefault()
    onKeyPress(e.key)
  }

  const handleInput = (e: React.FormEvent<HTMLInputElement>) => {
    ;(e.target as HTMLInputElement).value = ''
  }

  const anchorIndex =
    mode === 'typewriter'
      ? currentIndex
      : currentIndex < content.length
        ? getWordMidIndex(content, currentIndex)
        : content.length

  const transitionClass =
    mode === 'typewriter'
      ? 'transition-transform duration-100 ease-out'
      : 'transition-transform duration-200 ease-in-out'

  return (
    <div className="cursor-text" onClick={focusInput}>
      <input
        ref={inputRef}
        className="absolute opacity-0 w-0 h-0"
        onKeyDown={handleKeyDown}
        onInput={handleInput}
        readOnly={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Typing input"
      />
      <div ref={containerRef} className="overflow-hidden w-full">
        <div
          className={`font-mono text-lg sm:text-xl leading-8 whitespace-nowrap select-none ${transitionClass}`}
          style={{ transform: `translateX(${translateX}px)` }}
        >
          {content.split('').map((char, idx) => {
            const state = typedChars[idx]
            const isCursor = idx === currentIndex
            const isAnchor = idx === anchorIndex

            let className = ''
            if (state === 'correct') className = 'text-gray-800'
            else if (state === 'incorrect') className = 'bg-red-100 text-red-600'
            else className = 'text-gray-400'

            if (isCursor) className += ` ${cursorClass}`

            return (
              <span
                key={idx}
                ref={isAnchor ? anchorRef : undefined}
                className={className}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            )
          })}
          {currentIndex === content.length && (
            <span ref={anchorRef} className={cursorClass}>&nbsp;</span>
          )}
        </div>
      </div>
    </div>
  )
}
