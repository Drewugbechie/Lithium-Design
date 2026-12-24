'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { cx } from '../cx.js'
import { FieldText, describedBy } from '../field.js'
import { ClockIcon } from '../icons.js'
import { useDismiss } from '../popover.js'
import { useValue } from '../use-value.js'

export interface TimePickerProps {
  label: string
  /** 24-hour time: "14:30". */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /**
   * Minutes between choices.
   * @default 30
   */
  step?: number
  /** @default '00:00' */
  min?: string
  /** @default '23:59' */
  max?: string
  /**
   * Shows 2:30 pm instead of 14:30.
   * @default false
   */
  hour12?: boolean
  description?: string
  error?: string
  disabled?: boolean
  className?: string
}

const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
const toTime = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
const show = (time: string, hour12: boolean) => {
  if (!hour12) return time
  const hour = Number(time.slice(0, 2))
  return `${hour % 12 || 12}:${time.slice(3)} ${hour < 12 ? 'am' : 'pm'}`
}

/** Picks a time from a list of sensible steps. */
export function TimePicker({ label, value, defaultValue = '', onValueChange, step = 30, min = '00:00', max = '23:59', hour12 = false, description, error, disabled, className }: TimePickerProps) {
  const id = useId()
  const [time, setTime] = useValue(value, defaultValue, onValueChange)
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])
  useDismiss(root, open, close)
  const times: string[] = []
  for (let minute = toMinutes(min); minute <= toMinutes(max); minute += step) times.push(toTime(minute))

  useEffect(() => {
    if (!open || !list.current) return
    const item = list.current.querySelector<HTMLElement>('[aria-selected="true"]') ?? list.current.querySelector<HTMLElement>('[role="option"]')
    if (!item) return
    // Scrolls the list only, never the page
    list.current.scrollTop = item.offsetTop - 80
    item.focus({ preventScroll: true })
  }, [open])

  const choose = (next: string) => {
    setTime(next)
    close()
    button.current?.focus()
  }
  return (
    <div className={cx('li-field', className)}>
      <span id={`${id}-label`} className="li-field-label">{label}</span>
      <div ref={root} className="li-popover-anchor">
        <button ref={button} type="button" id={id} className="li-select-trigger" aria-haspopup="listbox" aria-expanded={open} aria-labelledby={`${id}-label ${id}`} aria-describedby={describedBy(error ? `${id}-error` : description ? `${id}-description` : undefined)} data-invalid={error ? '' : undefined} disabled={disabled} onClick={() => setOpen(!open)}>
          <span className="li-select-value" data-placeholder={!time || undefined}>{time ? show(time, hour12) : 'Choose a time'}</span><ClockIcon className="li-select-clock" />
        </button>
        {open ? (
          <div
            ref={list}
            role="listbox"
            aria-labelledby={`${id}-label`}
            className="li-listbox li-time-list"
            onKeyDown={(event) => {
              const items = [...(list.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])]
              const at = items.indexOf(document.activeElement as HTMLElement)
              const to = event.key === 'ArrowDown' ? at + 1 : event.key === 'ArrowUp' ? at - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : null
              if (to !== null) { event.preventDefault(); items[(to + items.length) % items.length]?.focus() }
              else if (event.key === 'Escape') { event.preventDefault(); close(); button.current?.focus() }
              else if (event.key === 'Tab') close()
              else if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); if (times[at]) choose(times[at]) }
            }}
          >
            {times.map((item) => <div key={item} role="option" tabIndex={-1} aria-selected={item === time} className="li-option" onClick={() => choose(item)}>{show(item, hour12)}</div>)}
          </div>
        ) : null}
      </div>
      <FieldText id={id} error={error} description={description} />
    </div>
  )
}
