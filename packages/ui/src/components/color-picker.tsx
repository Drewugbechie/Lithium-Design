'use client'

import { useId, useState } from 'react'
import { cx } from '../cx.js'
import { CheckIcon } from '../icons.js'
import { useValue } from '../use-value.js'

export interface ColorSwatch {
  /** Say the colour in words: "Brand blue". */
  name: string
  /** Six-digit hex: "#2F7DE1". */
  value: string
}

export interface ColorPickerProps {
  /** @default 'Colour' */
  label?: string
  swatches: ColorSwatch[]
  /** Six-digit hex. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /**
   * Adds a hex field and the system colour picker.
   * @default true
   */
  allowCustom?: boolean
  className?: string
}

const hex = /^#[0-9a-f]{6}$/i
/** Black or white, whichever is easier to see on the colour. */
const inkOn = (value: string) => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((at) => parseInt(value.slice(at, at + 2), 16))
  return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? '#000' : '#fff'
}

/** Picks a colour from named swatches, or any colour by hex. */
export function ColorPicker({ label = 'Colour', swatches, value, defaultValue, onValueChange, allowCustom = true, className }: ColorPickerProps) {
  const id = useId()
  const [color, setColor] = useValue(value, defaultValue ?? swatches[0]?.value ?? '#000000', onValueChange)
  const [draft, setDraft] = useState<string | null>(null)
  const text = draft ?? color
  const invalid = draft !== null && !hex.test(draft)
  const pick = (next: string) => { setColor(next); setDraft(null) }
  return (
    <fieldset className={cx('li-color', className)}>
      <legend className="li-field-label">{label}</legend>
      <div className="li-color-swatches">
        {swatches.map((swatch) => {
          const on = swatch.value.toLowerCase() === color.toLowerCase()
          return <label key={swatch.value} title={swatch.name} style={{ background: swatch.value, color: inkOn(swatch.value) }}><input type="radio" className="li-visually-hidden" name={id} aria-label={swatch.name} checked={on} onChange={() => pick(swatch.value)} />{on ? <CheckIcon size={14} strokeWidth={2.5} /> : null}</label>
        })}
      </div>
      {allowCustom ? (
        <div className="li-input li-color-custom" data-invalid={invalid ? '' : undefined}>
          <input type="color" aria-label={`${label}, custom`} value={hex.test(color) ? color : '#000000'} onChange={(event) => pick(event.target.value)} />
          <input type="text" aria-label={`${label}, hex code`} aria-invalid={invalid || undefined} spellCheck={false} maxLength={7} value={text} onChange={(event) => { const next = event.target.value; if (hex.test(next)) pick(next); else setDraft(next) }} onBlur={() => setDraft(null)} />
        </div>
      ) : null}
    </fieldset>
  )
}
