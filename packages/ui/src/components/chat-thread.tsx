'use client'

import { useEffect, useRef, useState, type HTMLAttributes } from 'react'
import { cx } from '../cx.js'
import { scrollBehavior } from '../focus.js'
import { ArrowDownIcon } from '../icons.js'

export interface ChatThreadProps extends HTMLAttributes<HTMLDivElement> {
  /** Names the conversation for screen readers. */
  label: string
  /** Height of the scrolling area. Fills its parent when left out. */
  height?: number | string
  /**
   * True while a reply streams in, so it is announced once at the end instead of word by word.
   * @default false
   */
  busy?: boolean
}

/** The scrolling conversation. Follows new text while you are at the end, and leaves you alone when you scroll up to read. */
export function ChatThread({ label, height, busy = false, children, className, style, ...props }: ChatThreadProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const follow = useRef(true)
  const [away, setAway] = useState(false)

  useEffect(() => {
    const box = scroller.current
    if (!box || !content.current || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => {
      if (follow.current) box.scrollTop = box.scrollHeight
    })
    observer.observe(content.current)
    return () => observer.disconnect()
  }, [])

  const toEnd = () => {
    follow.current = true
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: scrollBehavior() })
    scroller.current?.focus({ preventScroll: true })
  }

  return (
    <div className={cx('li-thread', className)} style={{ ...style, height: height ?? style?.height }} {...props}>
      <div
        ref={scroller}
        className="li-thread-scroll"
        role="log"
        aria-label={label}
        aria-busy={busy || undefined}
        tabIndex={0}
        onScroll={(event) => {
          const box = event.currentTarget
          follow.current = box.scrollHeight - box.scrollTop - box.clientHeight < 48
          setAway(!follow.current)
        }}
      >
        <div ref={content} className="li-thread-content">{children}</div>
      </div>
      {away ? <button type="button" className="li-thread-latest" onClick={toEnd}><ArrowDownIcon size={14} />Latest</button> : null}
    </div>
  )
}
