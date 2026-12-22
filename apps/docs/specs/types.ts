import type { ReactNode } from 'react'
import type { ForcedState } from '../components/state-cell'

/** One drawing in a Variants or States panel; labels match the design canvas. */
export type Cell = {
  label: string
  node: ReactNode
  /** Interaction states to pin on the target, e.g. hover or focus-visible */
  force?: ForcedState[]
  /** CSS selector for the element the state applies to; the first interactive element by default */
  target?: string
  /** Opens a popup by pressing the target and keeps it open; 'hover' points at it instead, for tooltips */
  open?: boolean | 'hover' | 'focus' | 'drag'
  /** Text typed into the target once it opens, for a filtered list */
  typed?: string
  /** Spans the whole row */
  wide?: boolean
  /** Room to leave for a popup that opens below */
  minHeight?: number
}

export type Spec = {
  variants?: Cell[]
  states?: Cell[]
  /** States drawn side by side on a wide screen; 3 by default. Use 2 when a drawing needs more than about 200 px */
  columns?: 2 | 3 | 4
}
