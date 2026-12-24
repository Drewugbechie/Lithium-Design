'use client'

import { useId, useRef } from 'react'
import { cx } from '../cx.js'
import { FieldText, describedBy } from '../field.js'
import { useValue } from '../use-value.js'

export interface PinInputProps {
  /** @default 'Verification code' */
  label?: string
  /** @default 6 */
  length?: number
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Called once every box is filled. */
  onComplete?: (value: string) => void
  description?: string
  error?: string
  disabled?: boolean
  className?: string
}

/** A short code in separate boxes. It is one real field underneath, so pasting, autofill and screen readers just work. */
export function PinInput({ label = 'Verification code', length = 6, value, defaultValue = '', onValueChange, onComplete, description, error, disabled, className }: PinInputProps) {
  const id = useId()
  const ref = useRef<HTMLInputElement>(null)
  const [text, setText] = useValue(value, defaultValue, onValueChange)
  return (
    <div className={cx('li-field', className)}>
      <label className="li-field-label" htmlFor={id}>{label}</label>
      <div className="li-pin" data-invalid={error ? '' : undefined} data-disabled={disabled || undefined}>
        <input
          ref={ref}
          id={id}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={length}
          value={text}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(error ? `${id}-error` : description ? `${id}-description` : undefined)}
          onChange={(event) => {
            const next = event.target.value.replace(/\D/g, '').slice(0, length)
            setText(next)
            if (next.length === length) onComplete?.(next)
          }}
        />
        {Array.from({ length }, (_, index) => <span key={index} aria-hidden="true" data-active={index === Math.min(text.length, length - 1) || undefined}>{text[index]}</span>)}
      </div>
      <FieldText id={id} error={error} description={description} />
    </div>
  )
}
