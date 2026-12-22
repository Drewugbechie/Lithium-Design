'use client'

import { useId, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'

export interface IconOption {
  value: string
  /** The icon's name. It is the accessible label and shows next to the field label once picked. */
  name: string
  /** A 20 px filled glyph. */
  icon: ReactNode
}

export interface IconPickerProps {
  /** Visible label. */
  label: ReactNode
  /** Rows of eight work best. */
  options: IconOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Form field name. Defaults to a generated one. */
  name?: string
  disabled?: boolean
  className?: string
}

/** A grid of filled glyph tiles in a sunken group. Each tile is a named radio, so arrow keys move between them. */
export function IconPicker({ label, options, value, defaultValue, onValueChange, name, disabled = false, className }: IconPickerProps) {
  const id = useId()
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value)
  const selected = value ?? internal
  const current = options.find((option) => option.value === selected)
  return (
    <fieldset className={cx('li-icon-picker', className)} disabled={disabled}>
      <legend className="li-icon-picker-head">
        <span className="li-field-label">{label}</span>
        {current ? <span className="li-icon-picker-current" aria-hidden="true">{current.name}</span> : null}
      </legend>
      <div className="li-icon-grid">
        {options.map((option) => (
          <label key={option.value} className="li-icon-option">
            <input
              type="radio"
              className="li-visually-hidden"
              name={name ?? id}
              value={option.value}
              checked={selected === option.value}
              aria-label={option.name}
              onChange={() => {
                if (value === undefined) setInternal(option.value)
                onValueChange?.(option.value)
              }}
            />
            <span aria-hidden="true">{option.icon}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
