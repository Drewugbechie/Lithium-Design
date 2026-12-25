'use client'

import { forwardRef, useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { describedBy, FieldText } from '../field.js'
import { trapTab } from '../focus.js'
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from '../icons.js'
import { useDismiss, useKeepInView } from '../popover.js'

export type DateRange = { start: Date; end: Date }
type Value = Date | DateRange

const DAY = 86_400_000
const strip = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const same = (a?: Date, b?: Date) => !!a && !!b && a.getTime() === b.getTime()
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), 28))
const short = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace('Sept', 'Sep')
const full = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const isRange = (v?: Value): v is DateRange => !!v && !(v instanceof Date)

function calendarDate(year: number, month: number, day: number): Date | null {
  const date = new Date(year, month, day)
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null
  return date
}

/** Reads "14 Mar 2026", "14/03/2026" or "2026-03-14". */
function parseDate(text: string): Date | null {
  const s = text.trim()
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s)
  if (iso) return calendarDate(+iso[1]!, +iso[2]! - 1, +iso[3]!)
  const dmy = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(s)
  if (dmy) return calendarDate(+dmy[3]!, +dmy[2]! - 1, +dmy[1]!)
  const named = /^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{4})$/.exec(s)
  if (named) {
    const month = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(named[2]!.slice(0, 3).toLowerCase())
    if (month >= 0) return calendarDate(+named[3]!, month, +named[1]!)
  }
  return null
}

export interface DatePickerProps {
  /** Visible label. */
  label: ReactNode
  /**
   * `single` picks one date, `range` picks a start and an end.
   * @default 'range'
   */
  mode?: 'single' | 'range'
  /** Selected date or range when controlled. */
  value?: Date | DateRange
  /** Initial date or range when uncontrolled. */
  defaultValue?: Date | DateRange
  onValueChange?: (value: Date | DateRange) => void
  /** Earliest date that can be picked. Earlier days are disabled. */
  minDate?: Date
  /** Ranges people pick often, shown on the left of the calendar. */
  presets?: Array<{ label: string; value: DateRange }>
  /** Help text. Defaults to the accepted format. */
  description?: ReactNode
  /** Error message. Sets aria-invalid and replaces the description. */
  error?: ReactNode
  disabled?: boolean
  id?: string
  className?: string
}

/** A field that opens a calendar for a single date or a range. Typed dates work too. The calendar is a grid of labelled day buttons. */
export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(function DatePicker({
  label, mode = 'range', value, defaultValue, onValueChange, minDate, presets, description = 'Day month year, like 14 Mar 2026', error, disabled = false,
  id: providedId, className,
}, forwardedRef) {
  const generated = useId()
  const id = providedId ?? generated
  const [internal, setInternal] = useState<Value | undefined>(defaultValue)
  const current = value ?? internal
  const [open, setOpen] = useState(false)
  const [text, setText] = useState<string | null>(null)
  const [typedError, setTypedError] = useState<string>()
  const [draftStart, setDraftStart] = useState<Date>()
  const [draftEnd, setDraftEnd] = useState<Date>()
  const [hover, setHover] = useState<Date>()
  const [focus, setFocus] = useState<Date>(strip(new Date()))
  const rootRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const min = minDate ? strip(minDate) : undefined

  const format = (v?: Value) => (!v ? '' : isRange(v) ? `${short(v.start)} to ${short(v.end)}` : short(v))
  const commit = (next: Value) => {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  const close = useCallback((restore = false) => {
    setOpen(false)
    setHover(undefined)
    if (restore) toggleRef.current?.focus()
  }, [])
  const dismiss = useCallback(() => close(false), [close])
  useDismiss(rootRef, open, dismiss)
  useKeepInView(panelRef, open)

  const show = () => {
    const start = isRange(current) ? current.start : current
    const end = isRange(current) ? current.end : current
    setDraftStart(start)
    setDraftEnd(end)
    setFocus(start ? strip(start) : min && min > strip(new Date()) ? min : strip(new Date()))
    setOpen(true)
  }

  // Keep keyboard focus on the focused day while the calendar is open
  useEffect(() => {
    if (!open) return
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${focus.getTime()}"]`)?.focus()
  }, [open, focus])

  const pick = (day: Date) => {
    if (min && day < min) return
    if (mode === 'single' || !draftStart || draftEnd) {
      setDraftStart(day)
      setDraftEnd(mode === 'single' ? day : undefined)
    } else if (day < draftStart) {
      setDraftEnd(draftStart)
      setDraftStart(day)
    } else setDraftEnd(day)
    setFocus(day)
  }
  const apply = () => {
    if (!draftStart) return
    commit(mode === 'single' ? draftStart : { start: draftStart, end: draftEnd ?? draftStart })
    setText(null)
    setTypedError(undefined)
    close(true)
  }

  const onGridKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focus, -1), ArrowRight: () => addDays(focus, 1), ArrowUp: () => addDays(focus, -7), ArrowDown: () => addDays(focus, 7),
      PageUp: () => addMonths(focus, -1), PageDown: () => addMonths(focus, 1),
      Home: () => addDays(focus, -focus.getDay()), End: () => addDays(focus, 6 - focus.getDay()),
    }
    const move = moves[event.key]
    if (move) {
      event.preventDefault()
      setFocus(move())
    } else if (event.key === 'Escape') {
      event.preventDefault()
      close(true)
    }
  }

  const onTextBlur = () => {
    if (text === null) return
    if (text.trim() === '') return setText(null)
    const parts = text.split(/\s+(?:to|-|–)\s+/)
    const dates = parts.map(parseDate)
    if (dates.some((d) => !d) || (mode === 'range' && dates.length !== 2) || (mode === 'single' && dates.length !== 1)) {
      setTypedError(mode === 'range' ? 'Use two dates like 14 Mar 2026 to 20 Mar 2026' : 'Use a date like 14 Mar 2026')
      return
    }
    const [a, b] = dates as Date[]
    if (b && b < a!) {
      setTypedError('The end date is before the start date')
      return
    }
    if (min && (a! < min || (b && b < min))) {
      setTypedError(`Pick a date on or after ${short(min)}`)
      return
    }
    setTypedError(undefined)
    setText(null)
    commit(mode === 'single' ? a! : { start: a!, end: b! })
  }

  // Month grid around the focused day
  const first = new Date(focus.getFullYear(), focus.getMonth(), 1)
  const days = new Date(focus.getFullYear(), focus.getMonth() + 1, 0).getDate()
  const end = draftEnd ?? (draftStart && hover && hover > draftStart ? hover : undefined)
  const count = draftStart && end ? Math.round((end.getTime() - draftStart.getTime()) / DAY) + 1 : draftStart ? 1 : 0
  const shownError = error ?? typedError

  return (
    <div ref={rootRef} className={cx('li-field li-date-picker', className)}>
      <label htmlFor={id} className="li-field-label">{label}</label>
      <div className="li-popover-anchor">
        <div className="li-input li-date-field" data-invalid={shownError ? true : undefined}>
          <button
            ref={toggleRef}
            type="button"
            className="li-date-toggle"
            aria-label={open ? 'Close calendar' : 'Choose dates'}
            aria-haspopup="dialog"
            aria-expanded={open}
            disabled={disabled}
            onClick={() => (open ? close() : show())}
          >
            <CalendarIcon />
          </button>
          <input
            ref={(node) => {
              inputRef.current = node
              if (typeof forwardedRef === 'function') forwardedRef(node)
              else if (forwardedRef) forwardedRef.current = node
            }}
            id={id}
            type="text"
            autoComplete="off"
            placeholder={mode === 'range' ? 'Start date to end date' : 'Pick a date'}
            value={text ?? format(current)}
            // Size to the text so the field never clips a range where it is sized by its content
            size={Math.max(20, (text ?? format(current)).length + 1)}
            disabled={disabled}
            aria-invalid={shownError ? true : undefined}
            aria-describedby={describedBy(shownError ? `${id}-error` : description ? `${id}-description` : undefined)}
            onChange={(event) => setText(event.target.value)}
            onBlur={onTextBlur}
          />
        </div>
        {open ? (
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Choose dates"
            className="li-calendar-popover"
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault()
                close(true)
              } else trapTab(event, panelRef.current)
            }}
          >
            <div className="li-calendar-body">
              {presets?.length ? (
                <div className="li-calendar-presets">
                  {presets.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      data-active={(same(draftStart, strip(preset.value.start)) && same(draftEnd, strip(preset.value.end))) || undefined}
                      onClick={() => {
                        setDraftStart(strip(preset.value.start))
                        setDraftEnd(strip(preset.value.end))
                        setFocus(strip(preset.value.start))
                      }}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              ) : null}
              <div className="li-calendar">
                <div className="li-calendar-nav">
                  <button type="button" aria-label="Previous month" onClick={() => setFocus(addMonths(focus, -1))}><ChevronLeftIcon /></button>
                  <span aria-live="polite">{focus.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</span>
                  <button type="button" aria-label="Next month" onClick={() => setFocus(addMonths(focus, 1))}><ChevronRightIcon /></button>
                </div>
                <div ref={gridRef} role="grid" className="li-calendar-grid" onKeyDown={onGridKeyDown} onPointerLeave={() => setHover(undefined)}>
                  <div role="row" className="li-calendar-week">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <span key={d} role="columnheader" className="li-calendar-weekday">{d}</span>)}
                  </div>
                  {Array.from({ length: Math.ceil((first.getDay() + days) / 7) }, (_, week) => (
                    <div role="row" key={week} className="li-calendar-week">
                      {Array.from({ length: 7 }, (_, col) => {
                        const n = week * 7 + col - first.getDay() + 1
                        if (n < 1 || n > days) return <span key={col} role="gridcell" />
                        const day = new Date(focus.getFullYear(), focus.getMonth(), n)
                        const isStart = same(day, draftStart)
                        const isEnd = same(day, end)
                        const between = !!draftStart && !!end && day > draftStart && day < end
                        const off = !!min && day < min
                        const note = isStart && isEnd ? ', selected' : isStart ? ', start of range' : isEnd ? ', end of range' : ''
                        return (
                          <span
                            key={col}
                            role="gridcell"
                            className="li-calendar-cell"
                            data-band={mode === 'range' && (between || ((isStart || isEnd) && !same(draftStart, end))) ? (isStart ? 'start' : isEnd ? 'end' : 'mid') : undefined}
                            data-preview={!draftEnd && between ? true : undefined}
                          >
                            <button
                              type="button"
                              data-day={day.getTime()}
                              className="li-calendar-day"
                              tabIndex={same(day, focus) ? 0 : -1}
                              aria-label={`${full(day)}${note}`}
                              aria-pressed={isStart || isEnd}
                              aria-current={same(day, strip(new Date())) ? 'date' : undefined}
                              data-selected={isStart || isEnd || undefined}
                              disabled={off}
                              onClick={() => pick(day)}
                              onPointerEnter={() => setHover(day)}
                              onKeyDown={(event) => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                  event.preventDefault()
                                  pick(day)
                                }
                              }}
                            >
                              {n}
                            </button>
                          </span>
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="li-calendar-footer">
              <span>{count ? `${count} ${count === 1 ? 'day' : 'days'}` : 'Pick a start date'}</span>
              <div>
                <button type="button" className="li-button" data-variant="ghost" data-size="sm" onClick={() => close(true)}>Cancel</button>
                <button type="button" className="li-button" data-variant="ink" data-size="sm" onClick={apply} disabled={!draftStart}>Apply</button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
      <FieldText id={id} error={shownError} description={description} />
    </div>
  )
})
