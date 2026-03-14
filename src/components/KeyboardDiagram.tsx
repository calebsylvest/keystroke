interface KeyboardDiagramProps {
  highlightedKeys: string[]
}

const FINGER_COLORS: Record<string, string> = {
  // Left pinky
  a: '#f3e8ff', q: '#f3e8ff', z: '#f3e8ff',
  // Left ring
  s: '#dbeafe', w: '#dbeafe', x: '#dbeafe',
  // Left middle
  d: '#dcfce7', e: '#dcfce7', c: '#dcfce7',
  // Left index
  f: '#fef9c3', g: '#fef9c3', r: '#fef9c3', t: '#fef9c3', v: '#fef9c3', b: '#fef9c3',
  // Right index
  j: '#fef9c3', h: '#fef9c3', u: '#fef9c3', y: '#fef9c3', m: '#fef9c3', n: '#fef9c3',
  // Right middle
  k: '#dcfce7', i: '#dcfce7',
  // Right ring
  l: '#dbeafe', o: '#dbeafe',
  // Right pinky
  ';': '#f3e8ff', p: '#f3e8ff',
}

const ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
]

const KEY_W = 38
const KEY_H = 36
const GAP = 4
const ROW_OFFSETS = [0, 14, 28]

export default function KeyboardDiagram({ highlightedKeys }: KeyboardDiagramProps) {
  const highlighted = new Set(highlightedKeys.map(k => k.toLowerCase()))
  const totalW = 10 * KEY_W + 9 * GAP + 20 // padding
  const totalH = 3 * KEY_H + 2 * GAP + KEY_H + GAP + 20 // 3 rows + spacebar + padding

  return (
    <div className="hidden sm:flex justify-center w-full">
      <svg
        width={totalW}
        height={totalH}
        viewBox={`0 0 ${totalW} ${totalH}`}
        className="max-w-[480px] w-full"
      >
        {ROWS.map((row, rowIdx) => (
          row.map((key, colIdx) => {
            const x = 10 + ROW_OFFSETS[rowIdx] + colIdx * (KEY_W + GAP)
            const y = 10 + rowIdx * (KEY_H + GAP)
            const isHighlighted = highlighted.has(key)
            const fill = isHighlighted ? '#2563eb' : (FINGER_COLORS[key] ?? '#f3f4f6')
            const textColor = isHighlighted ? 'white' : '#374151'
            return (
              <g key={key}>
                <rect
                  x={x} y={y}
                  width={KEY_W} height={KEY_H}
                  rx={4}
                  fill={fill}
                  stroke={isHighlighted ? '#1d4ed8' : '#e5e7eb'}
                  strokeWidth={1}
                />
                <text
                  x={x + KEY_W / 2}
                  y={y + KEY_H / 2 + 5}
                  textAnchor="middle"
                  fontSize={13}
                  fill={textColor}
                  fontFamily="monospace"
                >
                  {key}
                </text>
              </g>
            )
          })
        ))}
        {/* Spacebar */}
        {(() => {
          const spaceY = 10 + 3 * (KEY_H + GAP)
          const spaceW = totalW - 20
          const isSpaceHighlighted = highlighted.has(' ')
          return (
            <g>
              <rect
                x={10} y={spaceY}
                width={spaceW} height={KEY_H}
                rx={4}
                fill={isSpaceHighlighted ? '#2563eb' : '#f3f4f6'}
                stroke={isSpaceHighlighted ? '#1d4ed8' : '#e5e7eb'}
                strokeWidth={1}
              />
              <text
                x={totalW / 2}
                y={spaceY + KEY_H / 2 + 5}
                textAnchor="middle"
                fontSize={11}
                fill={isSpaceHighlighted ? 'white' : '#9ca3af'}
                fontFamily="monospace"
              >
                space
              </text>
            </g>
          )
        })()}
      </svg>
    </div>
  )
}
