'use client'

import { useId, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { describedBy, FieldText } from '../field.js'
import { MinusIcon, PlusIcon } from '../icons.js'

export interface NumberFieldProps {
  /** Visible label. */
  label: ReactNode
  /** Value when controlled. */
  value?: number
  /** Initial value when uncontrolled. */
  defaultValue?: number
  /** Called with the new value, already clamped to `min` and `max`. */
  onValueChange?: (value: number) => void
  /**
   * Lowest allowed value. The Decrease button disables here.
   * @default 0
   */
  min?: number
  /** Highest allowed value. The Increase button disables here. */
  max?: number
  /**
   * How much the buttons and arrow keys change the value.
   * @default 1
   */
  step?: number
  /** Help text, such as the allowed range. Hidden while an error shows. */
  description?: ReactNode
  /** Error message. Sets aria-invalid and replaces the description. */
  error?: ReactNode
  /** Submits the value with a form under this name. */
  name?: string
  disabled?: boolean
  id?: string
  className?: string
}

/** A numeric input with Decrease and Increase buttons, for small counts. Typed values outside the range are kept and flagged, then clamped on blur. */
export function NumberField({
  label, value, defaultValue = 0, onValueChange, min = 0, max, step = 1, description, error, name, disabled = false, id: providedId, className,
}: NumberFieldProps) {
  const generated = useId()
  const id = providedId ?? generated
  const [internal, setInternal] = useState(defaultValue)
  const current = value ?? internal
  const [draft, setDraft] = useState<string | null>(null)

  const clamp = (n: number) => Math.min(max ?? Infinity, Math.max(min, n))
  const commit = (n: number) => {
    const next = clamp(Math.round(n / step) * step)
    setDraft(null)
    if (value === undefined) setInternal(next)
    if (next !== current) onValueChange?.(next)
  }
  const typed = draft === null ? null : Number(draft)
  const outOfRange = typed !== null && Number.isFinite(typed) && (typed < min || (max !== undefined && typed > max))
  const shownError = error ?? (outOfRange ? `Pick a number from ${min} to ${max ?? 'up'}` : undefined)

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const moves: Record<string, number> = { ArrowUp: step, ArrowDown: -step, PageUp: step * 10, PageDown: -step * 10 }
    if (event.key in moves) {
      event.preventDefault()
      commit(current + moves[event.key]!)
    } else if (event.key === 'Home') {
      event.preventDefault()
      commit(min)
    } else if (event.key === 'End' && max !== undefined) {
      event.preventDefault()
      commit(max)
    } else if (event.key === 'Enter' && draft !== null) {
      commit(Number(draft) || 0)
    }
  }

  return (
    <div className={cx('li-field li-number-field', className)}>
      <label htmlFor={id} className="li-field-label">{label}</label>
      <div className="li-number-control" data-invalid={shownError ? true : undefined} data-disabled={disabled || undefined}>
        <button type="button" tabIndex={-1} aria-label="Decrease" disabled={disabled || current <= min} onClick={() => commit(current - step)}>
          <MinusIcon />
        </button>
        <input
          id={id}
          name={name}
          type="text"
          inputMode="numeric"
          role="spinbutton"
          aria-valuenow={current}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-invalid={shownError ? true : undefined}
          aria-describedby={describedBy(shownError ? `${id}-error` : description ? `${id}-description` : undefined)}
          disabled={disabled}
          value={draft ?? String(current)}
          onChange={(event) => setDraft(event.target.value.replace(/[^\d-]/g, ''))}
          onBlur={() => draft !== null && commit(Number(draft) || min)}
          onKeyDown={onKeyDown}
        />
        <button type="button" tabIndex={-1} aria-label="Increase" disabled={disabled || (max !== undefined && current >= max)} onClick={() => commit(current + step)}>
          <PlusIcon />
        </button>
      </div>
      <FieldText id={id} error={shownError} description={description} />
    </div>
  )
}
