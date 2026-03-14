# PRD: Keystroke MVP
## Typing Practice App — Static Frontend

**Version:** 1.0  
**Stack:** Vite + React + TypeScript + Tailwind CSS  
**Storage:** localStorage only — no backend, no auth, no database  
**Deployment:** Static build, deployable to Vercel/Netlify with zero config  

---

## Instructions for Claude Code

Build everything in this document top to bottom. When something is ambiguous, prefer the simpler implementation. Do not add features not listed here. The app is single-user — no login, no identity, no class management. Progress is stored in localStorage and persists across browser sessions.

Run `pnpm create vite@latest keystroke -- --template react-ts` to scaffold. Use Tailwind CSS for all styling.

---

## Table of Contents

1. [App Overview](#1-app-overview)
2. [Tech Stack & Setup](#2-tech-stack--setup)
3. [File Structure](#3-file-structure)
4. [Lesson Data](#4-lesson-data)
5. [localStorage Schema](#5-localstorage-schema)
6. [Pages & Routing](#6-pages--routing)
7. [Feature Specs](#7-feature-specs)
8. [Typing Engine](#8-typing-engine)
9. [UI & Design System](#9-ui--design-system)
10. [Post-MVP Phase Outline](#10-post-mvp-phase-outline)

---

## 1. App Overview

Keystroke is a browser-based touch typing practice app. A single user opens the app, sees a list of lessons, works through them in order, and their progress is saved to localStorage. No accounts, no server, no tracking.

### User Flow

```
Landing (/) → Lesson List (/lessons) → Lesson (/lessons/:id) → Results → Next Lesson
```

### MVP Success Criteria

- [ ] User can see all 6 lessons and their locked/unlocked state
- [ ] User can complete Lesson 1 and have Lesson 2 unlock
- [ ] Typing engine accurately tracks WPM and accuracy in real time
- [ ] Passing a lesson (meeting WPM + accuracy targets) unlocks the next
- [ ] Progress survives a browser refresh
- [ ] App builds with `pnpm build` and produces a static `/dist` folder

---

## 2. Tech Stack & Setup

### Dependencies

```bash
pnpm create vite@latest keystroke -- --template react-ts
cd keystroke
pnpm install
pnpm install -D tailwindcss postcss autoprefixer
pnpm install react-router-dom
npx tailwindcss init -p
```

### `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['Courier New', 'Courier', 'monospace'],
      },
    },
  },
  plugins: [],
}
```

### `src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### `vite.config.ts`

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
})
```

### `index.html` title

Set `<title>Keystroke</title>`

---

## 3. File Structure

```
keystroke/
├── public/
│   └── favicon.svg           # Simple keyboard icon SVG (generate inline)
├── src/
│   ├── data/
│   │   └── lessons.ts        # All lesson seed data
│   ├── hooks/
│   │   ├── useProgress.ts    # localStorage read/write for progress
│   │   └── useTypingEngine.ts # Core typing engine logic
│   ├── pages/
│   │   ├── Home.tsx          # Landing page
│   │   ├── LessonList.tsx    # All lessons overview
│   │   ├── Lesson.tsx        # Active lesson page
│   │   └── Results.tsx       # Post-lesson results screen
│   ├── components/
│   │   ├── Layout.tsx        # Nav + page wrapper
│   │   ├── LessonCard.tsx    # Single lesson card in list
│   │   ├── TypingArea.tsx    # The typing display + input capture
│   │   ├── KeyboardDiagram.tsx # SVG keyboard with highlighted keys
│   │   ├── StatsBar.tsx      # Live WPM / accuracy / time display
│   │   └── ProgressBar.tsx   # Visual progress through lesson text
│   ├── types/
│   │   └── index.ts          # All shared TypeScript types
│   ├── utils/
│   │   └── typing.ts         # WPM calc, accuracy calc, helper fns
│   ├── App.tsx
│   └── main.tsx
├── tailwind.config.js
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 4. Lesson Data

### Type Definition

```ts
// src/types/index.ts

export interface Lesson {
  id: string                // e.g. "lesson-1"
  sequenceNumber: number    // 1–6
  title: string
  description: string
  stage: 'home_row' | 'top_row' | 'bottom_row' | 'full_keyboard' | 'speed' | 'accuracy'
  targetKeys: string[]      // Keys featured in this lesson
  content: string           // The text the user types
  targetWpm: number
  targetAccuracy: number    // Percentage, e.g. 85
}

export interface LessonAttempt {
  lessonId: string
  wpm: number
  accuracy: number
  durationSeconds: number
  passed: boolean
  completedAt: string       // ISO date string
}

export interface Progress {
  attempts: LessonAttempt[]
  unlockedLessonIds: string[]
}
```

### Seed Data — `src/data/lessons.ts`

Lessons 1 and 2 have fully written content. Lessons 3–6 have placeholder content for Claude Code to generate following the same rules.

```ts
import { Lesson } from '../types'

export const lessons: Lesson[] = [
  {
    id: 'lesson-1',
    sequenceNumber: 1,
    title: 'The Home Row',
    description: 'Learn the foundation of touch typing. These eight keys are where your fingers rest. Keep them here when you are not typing other keys.',
    stage: 'home_row',
    targetKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l', ';'],
    targetWpm: 15,
    targetAccuracy: 85,
    content:
      'aaa sss ddd fff jjj kkk lll ;;; ' +
      'as as df df jk jk ls ls ' +
      'add ask fall sad flask lad lass ' +
      'all fall glad flask sad lass add ask ' +
      'a sad lass; a glad lad; fall all; ask a lass',
  },
  {
    id: 'lesson-2',
    sequenceNumber: 2,
    title: 'F and J — Your Index Fingers',
    description: 'F and J have small bumps so you can find them without looking. Your left index finger owns F, your right index finger owns J.',
    stage: 'home_row',
    targetKeys: ['f', 'j'],
    targetWpm: 18,
    targetAccuracy: 87,
    content:
      'ff jj ff jj ff jj ' +
      'fj fj jf jf fj fj ' +
      'fff jjj fff jjj ' +
      'fjf jfj fjf jfj ' +
      'ff jj fj jf ff jj fj jf ' +
      'fjjf ffjj jffj jjff',
  },
  {
    id: 'lesson-3',
    sequenceNumber: 3,
    title: 'D and K — Middle Fingers',
    description: 'Your left middle finger reaches D, your right middle finger reaches K. Keep your index fingers on F and J as anchors.',
    stage: 'home_row',
    targetKeys: ['d', 'k'],
    targetWpm: 18,
    targetAccuracy: 87,
    // Claude Code: generate ~200 chars of content using only d, k, f, j, a, s, l, ;
    // Pattern: start with isolated keys, then pairs, then short words using only these keys
    content: 'PLACEHOLDER — generate content using only d k f j a s l ; keys',
  },
  {
    id: 'lesson-4',
    sequenceNumber: 4,
    title: 'Full Home Row Words',
    description: 'Put it all together. Type real words using only the home row keys. Focus on keeping your wrists relaxed and your eyes on the screen.',
    stage: 'home_row',
    targetKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l', ';'],
    targetWpm: 20,
    targetAccuracy: 88,
    // Claude Code: generate ~300 chars of real English words using ONLY a s d f j k l ;
    // Valid words include: ask, sad, fall, lad, lass, flask, glad, all, adds, dads, fads, jabs (no b in home row - avoid), lads, lass, alls
    // Separate words with spaces, end some with semicolons for punctuation practice
    content: 'PLACEHOLDER — generate real English words using only a s d f j k l ; keys',
  },
  {
    id: 'lesson-5',
    sequenceNumber: 5,
    title: 'E and I — Top Row Begins',
    description: 'E and I are your first top-row keys. Stretch your left middle finger up for E, right middle finger up for I. Return to home row after each reach.',
    stage: 'top_row',
    targetKeys: ['e', 'i'],
    targetWpm: 20,
    targetAccuracy: 88,
    // Claude Code: generate ~250 chars using e, i, and all home row keys (a s d f j k l ;)
    // Pattern: isolated practice, then common short words: "if", "is", "aid", "idea", "side", "like", "file", "safe"
    content: 'PLACEHOLDER — generate content using e i and home row keys',
  },
  {
    id: 'lesson-6',
    sequenceNumber: 6,
    title: 'Common Words — Full Practice',
    description: 'Use everything you have learned. Type common English words at a steady pace. Accuracy over speed — slow down if you are making mistakes.',
    stage: 'full_keyboard',
    targetKeys: ['a', 's', 'd', 'e', 'f', 'i', 'j', 'k', 'l'],
    targetWpm: 22,
    targetAccuracy: 90,
    // Claude Code: generate ~400 chars of common English words using ONLY the keys learned so far: a s d e f i j k l ;
    // Include a mix of 2–5 letter words. No capitalization needed. Space-separated.
    content: 'PLACEHOLDER — generate common English words using only learned keys',
  },
]
```

---

## 5. localStorage Schema

Single key: `keystroke_progress`

Value is a JSON-serialized `Progress` object:

```ts
// Default state (first visit):
{
  attempts: [],
  unlockedLessonIds: ['lesson-1']
}

// Example after completing lesson 1:
{
  attempts: [
    {
      lessonId: 'lesson-1',
      wpm: 18,
      accuracy: 91.2,
      durationSeconds: 74,
      passed: true,
      completedAt: '2026-03-15T14:22:00.000Z'
    }
  ],
  unlockedLessonIds: ['lesson-1', 'lesson-2']
}
```

### `useProgress` Hook — `src/hooks/useProgress.ts`

```ts
// Implement these functions:

// Read progress from localStorage (return default if not found)
function getProgress(): Progress

// Save progress to localStorage
function saveProgress(progress: Progress): void

// Check if a lesson is unlocked
function isUnlocked(lessonId: string, progress: Progress): boolean

// Get the best attempt for a lesson (highest WPM among passed attempts)
function getBestAttempt(lessonId: string, progress: Progress): LessonAttempt | null

// Record a completed attempt and unlock next lesson if passed
function recordAttempt(attempt: LessonAttempt, progress: Progress): Progress

// Get the current active lesson (first unlocked + not yet passed)
function getCurrentLesson(progress: Progress): Lesson | null

// Reset all progress (for development / future "reset" feature)
function resetProgress(): void
```

**Unlock logic:**
- Lesson 1 is always unlocked
- Each lesson unlocks the next one when the current lesson is passed (WPM ≥ target AND accuracy ≥ target)
- A student can retry a locked-but-previously-attempted lesson, but failing does not lock already-unlocked lessons
- Retrying a passed lesson does not re-lock anything

---

## 6. Pages & Routing

Use `react-router-dom` v6 with `createBrowserRouter`.

```tsx
// src/App.tsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import LessonList from './pages/LessonList'
import Lesson from './pages/Lesson'
import Results from './pages/Results'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'lessons', element: <LessonList /> },
      { path: 'lessons/:lessonId', element: <Lesson /> },
      { path: 'lessons/:lessonId/results', element: <Results /> },
    ],
  },
])
```

### Route: `/` — Home

Simple landing page. Not a marketing page — just a clean entry point.

**Content:**
- App name: "Keystroke"
- Tagline: "Learn to type. One lesson at a time."
- Single CTA button: "Start Learning" → `/lessons`
- If progress exists (lessons completed > 0): show "Continue" button instead, linking directly to the current lesson

### Route: `/lessons` — Lesson List

Shows all 6 lessons as a vertical list of cards.

**Each `LessonCard` shows:**
- Lesson number and title
- Stage badge (e.g. "Home Row")
- Short description (1 line)
- Target WPM and accuracy
- Status:
  - `unlocked` + not yet attempted → "Start" button
  - `unlocked` + attempted but not passed → "Try Again" button + last attempt stats
  - `passed` → green checkmark + best WPM achieved + "Practice" button
  - `locked` → lock icon, grayed out, no button

**Progress summary at top:**
- "X of 6 lessons completed"
- Simple horizontal progress bar

### Route: `/lessons/:lessonId` — Active Lesson

The lesson interface. Redirects to `/lessons` if `lessonId` is not found or lesson is locked.

**Pre-lesson state (shown before typing begins):**
- Lesson title and description
- Keyboard diagram with target keys highlighted
- Target WPM and accuracy shown
- "Begin" button — clicking starts the lesson and focuses the input

**Active lesson state (after Begin is clicked):**
- See Section 8 — Typing Engine
- StatsBar at top (WPM, accuracy, time)
- TypingArea in the center
- Progress bar below typing area
- "Give Up" button (bottom right) → returns to `/lessons` without saving

**On lesson complete:**
- Navigate to `/lessons/:lessonId/results` passing result data via router state

### Route: `/lessons/:lessonId/results` — Results

Shown after a lesson is completed.

**Passed state (WPM ≥ target AND accuracy ≥ target):**

```
Lesson Complete! ✓

Your Speed      24 WPM      Target: 20 WPM    ✓
Your Accuracy   92.4%       Target: 85%       ✓

[Next Lesson →]    [Practice Again]    [All Lessons]
```

**Failed state (either metric below target):**

```
Good effort!

Your Speed      13 WPM      Target: 20 WPM    ✗
Your Accuracy   79.1%       Target: 85%       ✗

You haven't unlocked the next lesson yet, but you can keep practicing.

[Try Again]    [All Lessons]
```

**Behavior:**
- Results page reads result data from router state (`location.state`)
- If user navigates directly to `/lessons/:id/results` with no state, redirect to `/lessons/:id`
- "Next Lesson" only shown if passed AND a next lesson exists
- "Next Lesson" navigates to `/lessons/lesson-[n+1]`
- Attempt is already saved to localStorage before navigating here

---

## 7. Feature Specs

### 7.1 Layout Component

```tsx
// src/components/Layout.tsx
// Renders: Nav + <Outlet />

// Nav content:
// Left: "Keystroke" text logo (links to /)
// Right: "Lessons" link (links to /lessons)
// Simple, clean, no hamburger menu needed
// Height: 56px, border-bottom
```

### 7.2 Lesson Card Component

```tsx
// src/components/LessonCard.tsx
// Props: lesson: Lesson, status: 'locked' | 'unlocked' | 'passed', bestAttempt: LessonAttempt | null

// Locked: entire card slightly transparent, lock icon, no interaction
// Unlocked: full opacity, CTA button
// Passed: green left border accent, checkmark, best WPM shown
```

### 7.3 Stats Bar Component

```tsx
// src/components/StatsBar.tsx
// Props: wpm: number, accuracy: number, elapsedSeconds: number

// Display: three stats side by side
// WPM — live, updates every second
// Accuracy — live, updates every keypress
// Time — MM:SS format, counts up from 0:00

// Position: sticky at top of lesson view during active typing
```

### 7.4 Progress Bar Component

```tsx
// src/components/ProgressBar.tsx
// Props: current: number, total: number

// Shows characters typed / total characters
// Simple filled bar, animates on change
// Label: "X / Y characters"
```

### 7.5 Keyboard Diagram Component

```tsx
// src/components/KeyboardDiagram.tsx
// Props: highlightedKeys: string[]

// Render a simplified QWERTY keyboard as SVG
// Only show letter keys + space bar (skip function row, numpad)
// Keys in highlightedKeys array: filled with primary blue
// All other keys: light gray fill
// Key labels: lowercase

// Finger color coding (applied as a subtle tint, blue highlight takes priority):
// Left pinky (a, q, z, shift-L): purple-100
// Left ring (s, w, x): blue-100
// Left middle (d, e, c): green-100
// Left index (f, g, r, t, v, b): yellow-100
// Right index (j, h, u, y, m, n): yellow-100
// Right middle (k, i, ,): green-100
// Right ring (l, o, .): blue-100
// Right pinky (;, p, /): purple-100
// Thumbs (space): gray-100

// Keyboard layout rows:
// Row 1: q w e r t y u i o p
// Row 2: a s d f g h j k l ;
// Row 3: z x c v b n m , . /
// Row 4: [space bar — full width]

// Size: max-width 480px, centered, shown only on screens >= 640px
```

---

## 8. Typing Engine

The most important part of the app. Build this carefully.

### 8.1 `useTypingEngine` Hook — `src/hooks/useTypingEngine.ts`

This hook manages all typing state. It is consumed by the `TypingArea` component and the `Lesson` page.

```ts
interface TypingEngineState {
  // Input state
  typedChars: CharState[]    // One entry per character in lesson content
  currentIndex: number       // Index of the character the user is about to type
  isStarted: boolean         // True after first keypress
  isComplete: boolean        // True when all characters typed correctly

  // Stats
  wpm: number                // Live WPM, updates every second
  accuracy: number           // Live accuracy, 0–100
  elapsedSeconds: number     // Time since first keypress
  totalKeystrokes: number    // Every key pressed, including errors and backspace
  errorCount: number         // Total incorrect keypresses

  // Actions
  handleKeyPress: (key: string) => void
  reset: () => void
}

type CharState = 'pending' | 'correct' | 'incorrect'
```

**Implement the hook:**

```ts
function useTypingEngine(content: string): TypingEngineState {
  // Initialize typedChars as array of 'pending' with length content.length

  // On handleKeyPress(key):
  //   - If not started and key is not a modifier: set isStarted = true, start timer
  //   - Ignore: Tab, Shift, CapsLock, Meta, Control, Alt, ArrowKeys
  //   - Backspace: if currentIndex > 0, set typedChars[currentIndex - 1] = 'pending', decrement currentIndex
  //   - Any other key:
  //     - Increment totalKeystrokes
  //     - If key === content[currentIndex]: set typedChars[currentIndex] = 'correct', increment currentIndex
  //     - Else: set typedChars[currentIndex] = 'incorrect', increment errorCount
  //       (do NOT advance currentIndex on error — user must type correct char to advance)
  //   - If currentIndex === content.length: set isComplete = true, stop timer

  // WPM: recalculate every second via setInterval
  //   wpm = Math.round((correctChars / 5) / (elapsedSeconds / 60))
  //   where correctChars = typedChars.filter(s => s === 'correct').length

  // Accuracy: recalculate on every keypress
  //   accuracy = ((totalKeystrokes - errorCount) / totalKeystrokes) * 100
  //   if totalKeystrokes === 0: accuracy = 100

  // Reset: return all state to initial values, clear timer
}
```

**Key handling rules:**
- Incorrect character does NOT advance the cursor — user must type the correct character
- Backspace reverts the last character to `pending` and moves cursor back one
- Backspace at index 0 does nothing
- Paste is disabled (ignore multi-character input events)
- Only single printable characters advance the lesson

### 8.2 `TypingArea` Component — `src/components/TypingArea.tsx`

```tsx
// Props:
// content: string
// typedChars: CharState[]
// currentIndex: number
// isStarted: boolean
// onKeyPress: (key: string) => void

// Render:
// - A hidden <input> that captures keyboard input (always focused during lesson)
// - The lesson text rendered as individual <span> elements
// - Each span has a class based on its CharState:
//     'pending'   → text-gray-400
//     'correct'   → text-gray-800
//     'incorrect' → bg-red-100 text-red-600
// - The current position (currentIndex) gets a blinking cursor:
//     A <span> with a left border that blinks via CSS animation
//     If the char at currentIndex is 'incorrect', show red background + cursor

// Layout:
// - Font: monospace, text-xl (1.25rem), leading-8
// - Max width: 680px, centered
// - Text wraps naturally — do not force line breaks
// - Visible area shows all content (no scroll within the typing area)
// - On mobile (< 640px): text-lg, ensure touch triggers focus on the hidden input

// Focus behavior:
// - Auto-focus the hidden input when the lesson starts (after Begin is clicked)
// - If user clicks anywhere in the typing area, re-focus the hidden input
// - On mobile: tapping the text area should open keyboard (trigger focus)
```

### 8.3 Cursor

```css
/* Blinking cursor — add to index.css */
@keyframes blink {
  0%, 100% { border-color: transparent; }
  50% { border-color: #2563eb; }
}

.typing-cursor {
  border-left: 2px solid #2563eb;
  animation: blink 1s step-end infinite;
}
```

### 8.4 `src/utils/typing.ts`

```ts
// Utility functions — pure, no side effects, easy to unit test

// Calculate WPM
export function calculateWpm(correctChars: number, elapsedSeconds: number): number {
  if (elapsedSeconds === 0) return 0
  return Math.round((correctChars / 5) / (elapsedSeconds / 60))
}

// Calculate accuracy as a percentage
export function calculateAccuracy(totalKeystrokes: number, errorCount: number): number {
  if (totalKeystrokes === 0) return 100
  return Math.round(((totalKeystrokes - errorCount) / totalKeystrokes) * 1000) / 10
  // Returns one decimal place, e.g. 91.4
}

// Format elapsed seconds as MM:SS
export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

// Check if an attempt passes the lesson targets
export function isPassing(
  wpm: number,
  accuracy: number,
  targetWpm: number,
  targetAccuracy: number
): boolean {
  return wpm >= targetWpm && accuracy >= targetAccuracy
}
```

---

## 9. UI & Design System

### 9.1 Colors (Tailwind classes — no custom CSS needed)

| Element | Tailwind Class |
|---|---|
| Page background | `bg-gray-50` |
| Card background | `bg-white` |
| Card border | `border border-gray-200` |
| Primary button | `bg-blue-600 hover:bg-blue-700 text-white` |
| Secondary button | `bg-white hover:bg-gray-50 text-gray-700 border border-gray-300` |
| Danger/give up button | `text-gray-400 hover:text-red-500` (ghost style) |
| Success green | `text-green-600`, `bg-green-50`, `border-green-200` |
| Error red | `text-red-600`, `bg-red-50` |
| Locked state | `opacity-50 cursor-not-allowed` |
| Nav border | `border-b border-gray-200` |
| Body text | `text-gray-900` |
| Secondary text | `text-gray-500` |
| Stage badge | `bg-blue-50 text-blue-700 text-xs font-medium px-2 py-0.5 rounded` |

### 9.2 Typography

```
Headings:     font-semibold, tracking-tight
Body:         text-base text-gray-700 leading-relaxed
Small/meta:   text-sm text-gray-500
Typing text:  font-mono text-xl leading-8
Lesson num:   text-sm font-medium text-gray-400 uppercase tracking-wide
```

### 9.3 Spacing & Layout

```
Page container:  max-w-2xl mx-auto px-4 py-8
Card:            rounded-lg border border-gray-200 bg-white p-6
Card + hover:    hover:border-gray-300 hover:shadow-sm transition-all
Button:          px-4 py-2 rounded-md text-sm font-medium
Button lg:       px-6 py-3 rounded-md text-base font-medium
Stack gap:       space-y-4 (between cards), space-y-2 (within cards)
```

### 9.4 Responsive Behavior

- Everything works on 375px (iPhone SE) minimum
- Keyboard diagram hidden below 640px
- Typing text slightly smaller on mobile (`text-lg` vs `text-xl`)
- All buttons full-width on mobile (`w-full sm:w-auto`)

### 9.5 No Animation Library

Use only Tailwind's built-in `transition-all`, `duration-150`, `ease-in-out`. The only custom CSS animation is the cursor blink defined in Section 8.3.

---

## 10. Post-MVP Phase Outline

Do not build any of this. It exists so architectural decisions in MVP don't close these off.

### Phase 2 — Identity & Multi-User (first major addition)
- Name prompt on first visit, stored in localStorage
- Multiple "profiles" in localStorage (e.g. for a parent with multiple kids)
- Per-profile progress tracking

### Phase 3 — Backend + Accounts
- Supabase backend, organizer accounts, class management
- Student join via class code
- Server-side progress storage
- Stripe billing (Family / Co-op / School tiers)

### Phase 4 — Gamification
- Lesson completion badges
- WPM improvement tracking over time (graph)
- Practice streaks
- Stage completion certificates (printable)

### Phase 5 — Content Expansion
- Full 24-lesson curriculum
- Speed drills and accuracy challenges
- Custom lesson content (organizer-defined text)
- Spanish curriculum track

### Phase 6 — Reporting
- PDF progress reports
- Parent-facing read-only progress view
- Class-wide analytics for organizers

---

*PRD v1.0 — MVP only. Build Sections 1–9. Section 10 is reference only.*
