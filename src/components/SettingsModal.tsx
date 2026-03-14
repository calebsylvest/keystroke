import { useState, useEffect, useRef } from 'react'

const MODE_STORAGE_KEY = 'keystroke_scroll_mode'
const CURSOR_STORAGE_KEY = 'keystroke_cursor_style'
type ScrollMode = 'typewriter' | 'word'
type CursorStyle = 'bar' | 'underline' | 'box'

export default function SettingsModal() {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<ScrollMode>(() => {
    return (localStorage.getItem(MODE_STORAGE_KEY) as ScrollMode) ?? 'typewriter'
  })
  const [cursorStyle, setCursorStyle] = useState<CursorStyle>(() => {
    return (localStorage.getItem(CURSOR_STORAGE_KEY) as CursorStyle) ?? 'bar'
  })
  const dialogRef = useRef<HTMLDivElement>(null)

  const handleMode = (next: ScrollMode) => {
    setMode(next)
    localStorage.setItem(MODE_STORAGE_KEY, next)
  }

  const handleCursor = (next: CursorStyle) => {
    setCursorStyle(next)
    localStorage.setItem(CURSOR_STORAGE_KEY, next)
  }

  // Close on outside click
  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (dialogRef.current && !dialogRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  // Close on Escape
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open])

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        aria-label="Settings"
        className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
        </svg>
      </button>

      {open && (
        <div
          ref={dialogRef}
          className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50"
        >
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Settings</h3>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Scroll mode</p>
              <div className="space-y-1">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="scroll-mode"
                    value="typewriter"
                    checked={mode === 'typewriter'}
                    onChange={() => handleMode('typewriter')}
                    className="mt-0.5 accent-blue-600"
                  />
                  <div>
                    <div className="text-sm font-medium text-gray-800">Typewriter</div>
                    <div className="text-xs text-gray-500">Text slides with each keystroke</div>
                  </div>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="scroll-mode"
                    value="word"
                    checked={mode === 'word'}
                    onChange={() => handleMode('word')}
                    className="mt-0.5 accent-blue-600"
                  />
                  <div>
                    <div className="text-sm font-medium text-gray-800">Word</div>
                    <div className="text-xs text-gray-500">Each word centers when you reach it</div>
                  </div>
                </label>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Cursor style</p>
              <div className="space-y-1">
                {([
                  { value: 'bar', label: 'Bar', description: 'Blinking vertical line before the character' },
                  { value: 'underline', label: 'Underline', description: 'Blinking line beneath the character' },
                  { value: 'box', label: 'Box', description: 'Blinking outline around the character' },
                ] as { value: CursorStyle; label: string; description: string }[]).map(({ value, label, description }) => (
                  <label key={value} className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="cursor-style"
                      value={value}
                      checked={cursorStyle === value}
                      onChange={() => handleCursor(value)}
                      className="mt-0.5 accent-blue-600"
                    />
                    <div>
                      <div className="text-sm font-medium text-gray-800">{label}</div>
                      <div className="text-xs text-gray-500">{description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
