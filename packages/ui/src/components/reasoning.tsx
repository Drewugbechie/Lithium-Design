'use client'

import { useId, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { ChevronDownIcon } from '../icons.js'

export interface ReasoningProps {
  /** "Thought for 12 seconds" once done, or the current step while it runs. */
  summary: string
  /**
   * True while the AI is still thinking.
   * @default false
   */
  active?: boolean
  /** @default false */
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** The reasoning itself, as paragraphs or a list. */
  children: ReactNode
  className?: string
}

/** The AI's working, folded away under one line. People who want to check can open it; everyone else reads the answer. */
export function Reasoning({ summary, active = false, defaultOpen = false, open: controlled, onOpenChange, children, className }: ReasoningProps) {
  const id = useId()
  const [internal, setInternal] = useState(defaultOpen)
  const open = controlled ?? internal
  return (
    <div className={cx('li-reasoning', className)} data-open={open || undefined}>
      <button
        type="button"
        className="li-reasoning-toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          if (controlled === undefined) setInternal(!open)
          onOpenChange?.(!open)
        }}
      >
        <span className={active ? 'li-thinking-label' : undefined}>{summary}</span>
        <ChevronDownIcon size={14} className="li-chevron" />
      </button>
      <div id={id} hidden={!open} className="li-reasoning-body li-prose">{children}</div>
    </div>
  )
}
