'use client'

import { useId, useState, type CSSProperties, type ReactNode } from 'react'
import { cx } from '../cx.js'

export interface ThemeOption {
  value: string
  /** The theme's name, shown under the orb and used as its label. */
  name: string
  /** The orb's light and dark ends, for its radial gradient. */
  colors: [string, string]
}

/** The six themes drawn on the design canvas. Their colours are component data, not tokens, until theme tokens exist. */
export const defaultThemes: ThemeOption[] = [
  { value: 'paper', name: 'Paper', colors: ['#FFFFFF', '#E4E4E7'] },
  { value: 'dusk', name: 'Dusk', colors: ['#D9CFE0', '#A59AB4'] },
  { value: 'clay', name: 'Clay', colors: ['#E58E80', '#B4473A'] },
  { value: 'sage', name: 'Sage', colors: ['#A8D8BF', '#5FA584'] },
  { value: 'sky', name: 'Sky', colors: ['#9FC0EC', '#3F72C2'] },
  { value: 'ember', name: 'Ember', colors: ['#EFA486', '#C2543B'] },
]

export interface ThemePickerProps {
  /**
   * The question, shown as the legend.
   * @default 'Theme'
   */
  label?: ReactNode
  /** Up to six themes per row. Defaults to `defaultThemes`. */
  options?: ThemeOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Form field name. Defaults to a generated one. */
  name?: string
  disabled?: boolean
  className?: string
}

/** Named colour orbs for choosing a theme. Each is a radio named by the theme, so colour is never the only cue. */
export function ThemePicker({ label = 'Theme', options = defaultThemes, value, defaultValue, onValueChange, name, disabled = false, className }: ThemePickerProps) {
  const id = useId()
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value)
  const selected = value ?? internal
  return (
    <fieldset className={cx('li-theme-picker', className)} disabled={disabled}>
      <legend className="li-field-label">{label}</legend>
      <div className="li-theme-orbs">
        {options.map((option) => (
          <label key={option.value} className="li-theme-option">
            <input
              type="radio"
              className="li-visually-hidden"
              name={name ?? id}
              value={option.value}
              checked={selected === option.value}
              onChange={() => {
                if (value === undefined) setInternal(option.value)
                onValueChange?.(option.value)
              }}
            />
            <span className="li-theme-orb" aria-hidden="true" style={{ '--li-orb-a': option.colors[0], '--li-orb-b': option.colors[1] } as CSSProperties} />
            <span className="li-theme-name">{option.name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
