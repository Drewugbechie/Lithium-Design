import type { ReactNode } from 'react'
import { cx } from '../cx.js'

export interface TimelineEvent {
  id: string
  title: ReactNode
  /** Already formatted: "3 Dec, 14:02". */
  time: string
  detail?: ReactNode
  icon?: ReactNode
  /** @default 'neutral' */
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger'
}

export interface TimelineProps {
  /** @default 'Activity' */
  label?: string
  /** Newest first for activity, oldest first for a history to follow. */
  events: TimelineEvent[]
  className?: string
}

/** What happened and when, joined by a line. */
export function Timeline({ label = 'Activity', events, className }: TimelineProps) {
  return (
    <ol aria-label={label} className={cx('li-plain-list li-timeline', className)}>
      {events.map((event) => (
        <li key={event.id} data-tone={event.tone ?? 'neutral'}>
          <span className="li-timeline-mark" data-icon={event.icon ? '' : undefined} aria-hidden="true">{event.icon}</span>
          <div className="li-stack-xs li-grow"><span className="li-row li-wrap li-timeline-head"><span>{event.title}</span><time className="li-note">{event.time}</time></span>{event.detail ? <div className="li-copy">{event.detail}</div> : null}</div>
        </li>
      ))}
    </ol>
  )
}
