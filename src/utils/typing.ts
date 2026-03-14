export function calculateWpm(correctChars: number, elapsedSeconds: number): number {
  if (elapsedSeconds === 0) return 0
  return Math.round((correctChars / 5) / (elapsedSeconds / 60))
}

export function calculateAccuracy(totalKeystrokes: number, errorCount: number): number {
  if (totalKeystrokes === 0) return 100
  return Math.round(((totalKeystrokes - errorCount) / totalKeystrokes) * 1000) / 10
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export function isPassing(
  wpm: number,
  accuracy: number,
  targetWpm: number,
  targetAccuracy: number
): boolean {
  return wpm >= targetWpm && accuracy >= targetAccuracy
}
