'use client'

import { useState } from 'react'
import { cx } from '../cx.js'
import { ChevronLeftIcon, ChevronRightIcon } from '../icons.js'
import { IconButton } from './icon-button.js'
import type { SeriesColor } from './legend-list.js'

export interface CalendarEvent {
  id: string
  title: string
  /** "2026-12-14". */
  date: string
  /** "14:30". */
  time?: string
  color?: SeriesColor
}

export interface EventCalendarProps {
  /** @default 'Calendar' */
  label?: string
  /** The month to open on: "2026-12". */
  defaultMonth: string
  /** Marks this day: "2026-12-23". */
  today?: string
  events: CalendarEvent[]
  onSelectEvent?: (id: string) => void
  onMonthChange?: (month: string) => void
  className?: string
}

const pad = (value: number) => String(value).padStart(2, '0')
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

/** A month of events. On a phone it becomes a list of the days that have something on them. */
export function EventCalendar({ label = 'Calendar', defaultMonth, today, events, onSelectEvent, onMonthChange, className }: EventCalendarProps) {
  const [month, setMonth] = useState(defaultMonth)
  const year = Number(month.slice(0, 4))
  const index = Number(month.slice(5)) - 1
  const first = (new Date(Date.UTC(year, index, 1)).getUTCDay() + 6) % 7
  const count = new Date(Date.UTC(year, index + 1, 0)).getUTCDate()
  const title = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(year, index, 1))
  const cells = Array.from({ length: Math.ceil((first + count) / 7) * 7 }, (_, cell) => { const day = cell - first + 1; return day > 0 && day <= count ? day : null })
  const go = (by: number) => {
    const next = new Date(Date.UTC(year, index + by, 1))
    const value = `${next.getUTCFullYear()}-${pad(next.getUTCMonth() + 1)}`
    setMonth(value)
    onMonthChange?.(value)
  }
  return (
    <section aria-label={label} className={cx('li-panel li-calendar-month', className)}>
      <div className="li-row li-calendar-month-head"><span className="li-strong" aria-live="polite">{title}</span><span className="li-row li-end"><IconButton size="sm" variant="ghost" aria-label="Previous month" icon={<ChevronLeftIcon />} onClick={() => go(-1)} /><IconButton size="sm" variant="ghost" aria-label="Next month" icon={<ChevronRightIcon />} onClick={() => go(1)} /></span></div>
      <table>
        <thead><tr>{weekdays.map((day) => <th key={day} scope="col">{day}</th>)}</tr></thead>
        <tbody>
          {Array.from({ length: cells.length / 7 }, (_, week) => (
            <tr key={week}>
              {cells.slice(week * 7, week * 7 + 7).map((day, column) => {
                const date = day ? `${month}-${pad(day)}` : ''
                const list = day ? events.filter((event) => event.date === date) : []
                return (
                  <td key={column} data-empty={!list.length || undefined} data-today={(day && date === today) || undefined}>
                    {day ? <span className="li-month-day"><span className="li-month-weekday">{weekdays[column]} </span>{day}{date === today ? <span className="li-visually-hidden">, today</span> : null}</span> : null}
                    {list.map((event) => <button key={event.id} type="button" data-color={event.color ?? 'blue'} title={event.title} onClick={() => onSelectEvent?.(event.id)}>{event.time ? <span>{event.time}</span> : null}{event.title}</button>)}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
