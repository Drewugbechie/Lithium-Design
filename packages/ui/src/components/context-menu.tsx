'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { MenuContext } from '../menu-context.js'
import { useDismiss } from '../popover.js'

export interface ContextMenuProps {
  /** Names the menu with the thing it acts on: "Actions for report.pdf". */
  label: string
  /** The area to right-click. */
  children: ReactNode
  /** `MenuItem`, `MenuGroup` and `MenuSeparator`. Offer the same actions somewhere visible too. */
  items: ReactNode
  className?: string
}

/** Actions at the pointer, on right-click, long press or Shift and F10. A shortcut, never the only way. */
export function ContextMenu({ label, children, items, className }: ContextMenuProps) {
  const root = useRef<HTMLDivElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState<{ x: number; y: number } | null>(null)
  const open = at !== null
  const close = useCallback(() => setAt(null), [])
  const closeAndReturn = useCallback(() => { setAt(null); root.current?.focus() }, [])
  useDismiss(menu, open, close)
  useLayoutEffect(() => {
    const panel = menu.current
    if (!at || !panel) return
    // Placed from the root, so it stays right inside transformed or zoomed parents
    panel.style.left = `${Math.max(8, Math.min(at.x, window.innerWidth - panel.offsetWidth - 8))}px`
    panel.style.top = `${Math.max(8, Math.min(at.y, window.innerHeight - panel.offsetHeight - 8))}px`
    panel.querySelector<HTMLElement>('[data-menu-item]')?.focus({ preventScroll: true })
  }, [at])
  useEffect(() => {
    if (!open) return
    window.addEventListener('scroll', close, true)
    window.addEventListener('resize', close)
    return () => { window.removeEventListener('scroll', close, true); window.removeEventListener('resize', close) }
  }, [open, close])
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const list = [...(menu.current?.querySelectorAll<HTMLElement>('[data-menu-item]:not([aria-disabled])') ?? [])]
    const index = list.indexOf(document.activeElement as HTMLElement)
    const to = event.key === 'ArrowDown' ? index + 1 : event.key === 'ArrowUp' ? index - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? list.length - 1 : null
    if (to !== null) { event.preventDefault(); list[(to + list.length) % list.length]?.focus() }
    else if (event.key === 'Escape' || event.key === 'Tab') { event.preventDefault(); closeAndReturn() }
  }
  return (
    <>
      <div
        ref={root}
        role="group"
        tabIndex={0}
        aria-label={label}
        className={cx('li-context-area', className)}
        data-open={open || undefined}
        onContextMenu={(event) => {
          event.preventDefault()
          // The keyboard gives no pointer position, so the menu opens at the area's corner
          const box = event.currentTarget.getBoundingClientRect()
          setAt(event.clientX || event.clientY ? { x: event.clientX, y: event.clientY } : { x: box.left + 16, y: box.top + 16 })
        }}
      >
        {children}
      </div>
      {open ? <MenuContext.Provider value={{ query: '', close: closeAndReturn }}><div ref={menu} role="menu" aria-label={label} className="li-menu" onKeyDown={onKeyDown}>{items}</div></MenuContext.Provider> : null}
    </>
  )
}
