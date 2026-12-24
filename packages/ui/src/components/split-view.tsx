'use client'

import { useRef, type CSSProperties, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { useValue } from '../use-value.js'

export interface SplitViewProps {
  /** What the divider resizes: "File list". */
  label: string
  start: ReactNode
  end: ReactNode
  /** Width of the first pane, in percent. */
  value?: number
  /** @default 40 */
  defaultValue?: number
  onValueChange?: (value: number) => void
  /** @default 20 */
  min?: number
  /** @default 80 */
  max?: number
  /** @default 320 */
  height?: number | string
  className?: string
}

/** Two panes with a divider to drag, or move with the arrow keys. On a phone they stack. */
export function SplitView({ label, start, end, value, defaultValue = 40, onValueChange, min = 20, max = 80, height = 320, className }: SplitViewProps) {
  const root = useRef<HTMLDivElement>(null)
  const [size, setSize] = useValue(value, defaultValue, onValueChange)
  const set = (next: number) => setSize(Math.round(Math.min(max, Math.max(min, next))))
  return (
    <div ref={root} className={cx('li-split-view', className)} style={{ '--li-split': `${size}%`, height } as CSSProperties}>
      <div className="li-split-pane">{start}</div>
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label={label}
        aria-valuenow={size}
        aria-valuemin={min}
        aria-valuemax={max}
        tabIndex={0}
        className="li-split-handle"
        onPointerDown={(event) => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId) }}
        onPointerMove={(event) => { const box = root.current?.getBoundingClientRect(); if (box && event.currentTarget.hasPointerCapture(event.pointerId)) set(((event.clientX - box.left) / box.width) * 100) }}
        onKeyDown={(event) => { const next = event.key === 'ArrowLeft' ? size - 5 : event.key === 'ArrowRight' ? size + 5 : event.key === 'Home' ? min : event.key === 'End' ? max : null; if (next !== null) { event.preventDefault(); set(next) } }}
      />
      <div className="li-split-pane">{end}</div>
    </div>
  )
}
