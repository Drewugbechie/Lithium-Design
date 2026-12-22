'use client'

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { useDismiss, useKeepInView } from '../popover.js'

export interface PopoverProps {
  /** What opens it: text, or an icon. Rendered inside a button. */
  trigger: ReactNode
  /** Names the trigger when it shows only an icon, such as "About return on spend". */
  triggerLabel?: string
  /** The panel's title; also its accessible name. */
  title: ReactNode
  /** One or two sentences, a link or a pair of buttons. */
  children: ReactNode
  /**
   * Where it opens. It flips to the other side when there is no room.
   * @default 'bottom'
   */
  placement?: 'bottom' | 'top'
  /** @default 'start' */
  align?: 'start' | 'end'
  open?: boolean
  onOpenChange?: (open: boolean) => void
  triggerClassName?: string
  className?: string
}

/** A small panel with a title, text and a link, opened on click from a button with aria-expanded. Focus moves into it; Esc and a click outside close it. */
export function Popover({ trigger, triggerLabel, title, children, placement = 'bottom', align = 'start', open: controlled, onOpenChange, triggerClassName, className }: PopoverProps) {
  const id = useId()
  const [internal, setInternal] = useState(false)
  const open = controlled ?? internal
  const [side, setSide] = useState(placement)
  const rootRef = useRef<HTMLSpanElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const setOpen = useCallback((next: boolean) => {
    if (controlled === undefined) setInternal(next)
    onOpenChange?.(next)
  }, [controlled, onOpenChange])
  const close = useCallback(() => setOpen(false), [setOpen])
  useDismiss(rootRef, open, close)
  useKeepInView(panelRef, open)

  useLayoutEffect(() => {
    if (!open || !triggerRef.current || !panelRef.current) return
    const t = triggerRef.current.getBoundingClientRect()
    const h = panelRef.current.offsetHeight + 8
    const below = window.innerHeight - t.bottom
    setSide(placement === 'bottom' ? (below < h && t.top > h ? 'top' : 'bottom') : (t.top < h && below > h ? 'bottom' : 'top'))
  }, [open, placement])

  useEffect(() => {
    if (open) panelRef.current?.focus()
  }, [open])

  return (
    <span ref={rootRef} className={cx('li-popover-anchor li-popover-root', className)}>
      <button
        ref={triggerRef}
        type="button"
        className={cx('li-popover-trigger', triggerClassName)}
        aria-label={triggerLabel}
        aria-expanded={open}
        aria-controls={open ? `${id}-panel` : undefined}
        onClick={() => setOpen(!open)}
      >
        {trigger}
      </button>
      {open ? (
        <div
          ref={panelRef}
          id={`${id}-panel`}
          role="dialog"
          aria-labelledby={`${id}-title`}
          tabIndex={-1}
          className="li-popover"
          data-side={side}
          data-align={align}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.stopPropagation()
              close()
              triggerRef.current?.focus()
            }
          }}
        >
          <span id={`${id}-title`} className="li-popover-title">{title}</span>
          <div className="li-popover-body">{children}</div>
        </div>
      ) : null}
    </span>
  )
}
