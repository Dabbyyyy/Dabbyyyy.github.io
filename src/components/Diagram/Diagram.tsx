import type { ReactNode } from 'react'
import styles from './Diagram.module.css'

type Drawing = {
  width: number
  height: number
  drawing: ReactNode
}

type DiagramProps = {
  /** What the diagram shows, for people who can't see it */
  label: string
  wide: Drawing
  /** Stacked version for phones, where the wide one would be too small */
  phone?: Drawing
}

/** A hand-drawn style diagram in a white frame */
function Diagram({ label, wide, phone }: DiagramProps) {
  const versions = phone
    ? [
        { ...wide, className: styles.notOnPhone },
        { ...phone, className: styles.onlyOnPhone },
      ]
    : [{ ...wide, className: undefined }]

  return (
    <div className={styles.frame}>
      {versions.map(({ width, height, drawing, className }) => (
        <svg
          key={width}
          className={className}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={label}
        >
          {drawing}
        </svg>
      ))}
    </div>
  )
}

/** Fill colours, named after what they mean in the diagrams */
type Tone = 'mine' | 'shared' | 'others' | 'plain' | 'good' | 'warning' | 'part'

type BoxProps = {
  x: number
  y: number
  width: number
  height: number
  /** An array puts the title on more than one line */
  title: string | string[]
  lines: string[]
  tone: Tone
}

/** A box with a title and one or more lines of text, all centred */
export function Box({ x, y, width, height, title, lines, tone }: BoxProps) {
  const middle = x + width / 2
  const titles = [title].flat()
  const firstLine = y + 28 + titles.length * 22

  return (
    <g className={styles[tone]}>
      <rect x={x} y={y} width={width} height={height} />
      {titles.map((text, index) => (
        <text
          key={text}
          x={middle}
          y={y + 27 + index * 22}
          className={styles.boxTitle}
        >
          {text}
        </text>
      ))}
      {lines.map((text, index) => (
        <text key={text} x={middle} y={firstLine + index * 21}>
          {text}
        </text>
      ))}
    </g>
  )
}

type Point = [x: number, y: number]

/** An arrow through the points given, with its head on the last one */
export function Arrow({ points }: { points: Point[] }) {
  const [tipX, tipY] = points[points.length - 1]
  const [fromX, fromY] = points[points.length - 2]
  const angle = (Math.atan2(tipY - fromY, tipX - fromX) * 180) / Math.PI

  return (
    <>
      <polyline points={points.join(' ')} className={styles.line} />
      <path
        d="M0 0L-11 -5.5V5.5Z"
        transform={`translate(${tipX} ${tipY}) rotate(${angle})`}
      />
    </>
  )
}

type KeyProps = { x: number; y: number; tone: Tone; children: string }

/** A small coloured square that says what a box colour means */
export function Key({ x, y, tone, children }: KeyProps) {
  return (
    <g className={styles[tone]}>
      <rect x={x} y={y} width="26" height="20" />
      <text x={x + 36} y={y + 16} className={styles.keyText}>
        {children}
      </text>
    </g>
  )
}

export default Diagram
