'use client'

import { useId, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'

export interface RadioOption {
  value: string
  label: ReactNode
  /** A second line that explains the option. */
  description?: ReactNode
  disabled?: boolean
}

export interface RadioGroupProps {
  /** The question, shown as the fieldset's legend. */
  label: ReactNode
  /** Two to seven options. More than seven is a Select. */
  options: RadioOption[]
  /** Selected value when controlled. */
  value?: string
  /** Initial value when uncontrolled. Leave it empty if every option has a cost. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Error message, shown under the options. */
  error?: ReactNode
  /** Form field name. Defaults to a generated one. */
  name?: string
  disabled?: boolean
  className?: string
}

/** A vertical list of mutually exclusive options: native radios in a fieldset with a legend. Arrow keys move the selection. */
export function RadioGroup({ label, options, value, defaultValue, onValueChange, error, name, disabled = false, className }: RadioGroupProps) {
  const id = useId()
  const [internal, setInternal] = useState(defaultValue)
  const selected = value ?? internal
  return (
    <fieldset className={cx('li-radio-group', className)} disabled={disabled} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="li-field-label">{label}</legend>
      {options.map((option, index) => {
        const optionId = `${id}-${index}`
        return (
          <div key={option.value} className="li-radio-option">
            <input
              id={optionId}
              type="radio"
              className="li-radio"
              name={name ?? id}
              value={option.value}
              checked={selected === option.value}
              disabled={option.disabled}
              data-invalid={error ? true : undefined}
              aria-describedby={option.description ? `${optionId}-description` : undefined}
              onChange={() => {
                if (value === undefined) setInternal(option.value)
                onValueChange?.(option.value)
              }}
            />
            <div className="li-radio-text">
              <label htmlFor={optionId}>{option.label}</label>
              {option.description ? <p id={`${optionId}-description`}>{option.description}</p> : null}
            </div>
          </div>
        )
      })}
      {error ? <p id={`${id}-error`} className="li-field-error">{error}</p> : null}
    </fieldset>
  )
}
