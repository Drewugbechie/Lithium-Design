'use client'

import { useCallback, useEffect, useRef, type HTMLAttributes, type KeyboardEvent } from 'react'
import { cx } from '../cx.js'

export interface ToolbarProps extends HTMLAttributes<HTMLDivElement> {
  /** Names the toolbar: "Text formatting". */
  'aria-label': string
  /**
   * `floating` lifts it over content, such as a selection toolbar.
   * @default 'flat'
   */
  variant?: 'flat' | 'floating'
}

const toolsIn = (bar: HTMLElement | null) => [...(bar?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]') ?? [])]

/** A row of related controls that acts as one tab stop. Arrow keys move inside it. */
export function Toolbar({ variant = 'flat', className, children, onKeyDown, ...props }: ToolbarProps) {
  const ref = useRef<HTMLDivElement>(null)
  const last = useRef<HTMLElement | null>(null)
  // The tools are the caller's own buttons, so the single tab stop is set on them here
  const settle = useCallback(() => {
    const items = toolsIn(ref.current)
    const stop = last.current && items.includes(last.current) ? last.current : items[0]
    for (const item of items) item.tabIndex = item === stop ? 0 : -1
  }, [])
  useEffect(() => {
    settle()
    const observer = new MutationObserver(settle)
    observer.observe(ref.current!, { subtree: true, childList: true, attributes: true, attributeFilter: ['disabled'] })
    return () => observer.disconnect()
  }, [settle])
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    const items = toolsIn(ref.current)
    const at = items.indexOf(event.target as HTMLElement)
    const to = event.key === 'ArrowRight' ? at + 1 : event.key === 'ArrowLeft' ? at - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : null
    if (at < 0 || to === null) return
    event.preventDefault()
    items[(to + items.length) % items.length]?.focus()
  }
  return <div ref={ref} role="toolbar" className={cx('li-toolbar', className)} data-variant={variant} onKeyDown={onKey} {...props} onFocus={(event) => { props.onFocus?.(event); const tool = toolsIn(ref.current).find((item) => item === event.target); if (tool) { last.current = tool; settle() } }}>{children}</div>
}

/** A thin line between groups of tools. */
export function ToolbarSeparator() {
  return <span role="separator" aria-orientation="vertical" className="li-toolbar-separator" />
}
