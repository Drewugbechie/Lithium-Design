'use client'

import { cloneElement, isValidElement, useEffect, useId, useRef, useState, type FocusEvent, type ReactElement } from 'react'
import { cx } from '../cx.js'

type TriggerProps = {
  'aria-describedby'?: string | undefined
  onFocus?: (event: FocusEvent) => void
  onBlur?: (event: FocusEvent) => void
}

export interface TooltipProps {
  /** One line of plain text. Anything with a link or more than a sentence belongs in a Popover. */
  content: string
  /** Keyboard shortcut shown after the label, such as "R" or "⌘K". */
  shortcut?: string
  /**
   * Preferred side. Top by default.
   * @default 'top'
   */
  placement?: 'top' | 'bottom' | 'left' | 'right'
  /**
   * Hover delay in milliseconds. Keyboard focus shows the tooltip at once.
   * @default 300
   */
  delay?: number
  /** The trigger: one focusable element, usually an IconButton that has its own aria-label. */
  children: ReactElement<TriggerProps>
  className?: string
}

/** A one-line label shown on hover and on keyboard focus, linked to its trigger with aria-describedby. */
export function Tooltip({ content, shortcut, placement = 'top', delay = 300, children, className }: TooltipProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  if (!isValidElement(children)) return children
  const props = children.props
  const hide = () => {
    clearTimeout(timer.current)
    setOpen(false)
  }

  const trigger = cloneElement(children, {
    'aria-describedby': cx(props['aria-describedby'], open && id) || undefined,
    onFocus: (event: FocusEvent) => {
      props.onFocus?.(event)
      if ((event.target as HTMLElement).matches(':focus-visible')) setOpen(true)
    },
    onBlur: (event: FocusEvent) => {
      props.onBlur?.(event)
      hide()
    },
  })

  return (
    // Hover is tracked on the anchor, so the pointer can move onto the tooltip without it closing (WCAG 1.4.13)
    <span
      className="li-tooltip-anchor"
      onPointerEnter={() => {
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setOpen(true), delay)
      }}
      onPointerLeave={hide}
    >
      {trigger}
      {open ? (
        <span id={id} role="tooltip" className={cx('li-tooltip', className)} data-placement={placement}>
          {content}
          {shortcut ? <kbd className="li-tooltip-shortcut">{shortcut}</kbd> : null}
        </span>
      ) : null}
    </span>
  )
}
