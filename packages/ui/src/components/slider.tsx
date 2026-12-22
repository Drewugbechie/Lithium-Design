'use client'

import { useId, useState, type CSSProperties, type ReactNode } from 'react'
import { cx } from '../cx.js'

type SliderValue = number | [number, number]

export interface SliderProps {
  /** Visible label. */
  label: ReactNode
  /** A number for one thumb, a pair for a range. */
  value?: SliderValue
  /** Initial value when uncontrolled. A pair makes a range slider. */
  defaultValue?: SliderValue
  onValueChange?: (value: SliderValue) => void
  /** @default 0 */
  min?: number
  /** @default 100 */
  max?: number
  /** @default 1 */
  step?: number
  /** Formats a value for the label, the bubble and screen readers, such as `(n) => `${n}K``. */
  formatValue?: (value: number) => string
  /**
   * Shows the minimum and maximum under the track.
   * @default false
   */
  showScale?: boolean
  disabled?: boolean
  className?: string
}

/** Single value and range sliders built on native range inputs. The value is always shown next to the label; a bubble shows it while a thumb is active. */
export function Slider({
  label, value, defaultValue = 50, onValueChange, min = 0, max = 100, step = 1, formatValue = String, showScale = false, disabled = false, className,
}: SliderProps) {
  const id = useId()
  const [internal, setInternal] = useState<SliderValue>(defaultValue)
  const current = value ?? internal
  const range = Array.isArray(current)
  const [lo, hi] = range ? current : [min, current]
  const [active, setActive] = useState<0 | 1 | null>(null)
  const pct = (n: number) => ((n - min) / (max - min)) * 100

  const set = (index: 0 | 1, n: number) => {
    let next: SliderValue
    if (range) next = index === 0 ? [Math.min(n, hi), hi] : [lo, Math.max(n, lo)]
    else next = n
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  const text = range ? `${formatValue(lo)} to ${formatValue(hi)}` : formatValue(hi)
  const thumbs: Array<{ index: 0 | 1; value: number; name: string }> = range
    ? [{ index: 0, value: lo, name: 'Minimum' }, { index: 1, value: hi, name: 'Maximum' }]
    : [{ index: 1, value: hi, name: '' }]

  return (
    <div
      role={range ? 'group' : undefined}
      aria-labelledby={range ? `${id}-label` : undefined}
      className={cx('li-slider', className)}
      data-active={active !== null || undefined}
      data-disabled={disabled || undefined}
    >
      <div className="li-slider-head">
        <span id={`${id}-label`} className="li-field-label">{label}</span>
        <span className="li-slider-value" aria-hidden="true">{text}</span>
      </div>
      <div className="li-slider-track" style={{ '--li-slider-from': `${range ? pct(lo) : 0}%`, '--li-slider-to': `${pct(hi)}%` } as CSSProperties}>
        <span className="li-slider-fill" />
        {thumbs.map((thumb) => (
          <input
            key={thumb.index}
            type="range"
            className="li-slider-input"
            min={min}
            max={max}
            step={step}
            value={thumb.value}
            disabled={disabled}
            aria-labelledby={range ? undefined : `${id}-label`}
            aria-label={range ? thumb.name : undefined}
            aria-valuetext={formatValue(thumb.value)}
            // The upper thumb sits on top unless both are at the maximum
            style={{ zIndex: range && thumb.index === 0 && lo >= max - step ? 2 : 1 }}
            onChange={(event) => set(thumb.index, Number(event.target.value))}
            onPointerDown={() => setActive(thumb.index)}
            onPointerUp={() => setActive(null)}
            onFocus={(event) => event.target.matches(':focus-visible') && setActive(thumb.index)}
            onBlur={() => setActive(null)}
          />
        ))}
        {active !== null ? (
          <span className="li-slider-bubble" style={{ left: `${pct(active === 0 ? lo : hi)}%` }} aria-hidden="true">
            {formatValue(active === 0 ? lo : hi)}
          </span>
        ) : null}
      </div>
      {showScale ? (
        <div className="li-slider-scale" aria-hidden="true"><span>{formatValue(min)}</span><span>{formatValue(max)}</span></div>
      ) : null}
    </div>
  )
}
