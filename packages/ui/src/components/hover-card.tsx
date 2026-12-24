'use client'

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { useKeepInView } from '../popover.js'

export interface HoverCardProps {
  /** A link or button. The card adds to it, so nothing in the card may be the only way to reach something. */
  children: ReactNode
  /** The preview. */
  content: ReactNode
  /** @default 'top' */
  placement?: 'top' | 'bottom'
  /**
   * Milliseconds to wait before opening.
   * @default 250
   */
  delay?: number
  /** Shows the card from the start. */
  defaultOpen?: boolean
  className?: string
}

/** A preview of what a link leads to, on hover or keyboard focus. The pointer can move into it, and Escape closes it. */
export function HoverCard({ children, content, placement = 'top', delay = 250, defaultOpen = false, className }: HoverCardProps) {
  const id = useId()
  const root = useRef<HTMLSpanElement>(null)
  const card = useRef<HTMLSpanElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [open, setOpen] = useState(defaultOpen)
  const [side, setSide] = useState(placement)
  useKeepInView(card, open)
  const later = useCallback((next: boolean, wait: number) => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(next), wait) }, [])
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  useEffect(() => {
    const target = root.current?.querySelector('a, button')
    if (open) target?.setAttribute('aria-describedby', id)
    else target?.removeAttribute('aria-describedby')
  }, [open, id])
  useLayoutEffect(() => {
    if (!open || !root.current || !card.current) return
    const box = root.current.getBoundingClientRect()
    const need = card.current.offsetHeight + 12
    setSide(placement === 'top' && box.top < need ? 'bottom' : placement === 'bottom' && window.innerHeight - box.bottom < need && box.top > need ? 'top' : placement)
  }, [open, placement])
  return (
    <span ref={root} className={cx('li-hover-card', className)} onPointerEnter={(event) => { if (event.pointerType !== 'touch') later(true, delay) }} onPointerLeave={() => later(false, 120)} onFocus={() => later(true, 0)} onBlur={() => later(false, 0)}>
      {children}
      {open ? <span ref={card} id={id} role="tooltip" className="li-hover-card-panel" data-side={side}>{content}</span> : null}
    </span>
  )
}
