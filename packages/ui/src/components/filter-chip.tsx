'use client'

import { forwardRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { CheckIcon } from '../icons.js'

export interface FilterChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  /** The value being filtered on, such as "Instagram". */
  children: ReactNode
  /** Whether the filter is on, when controlled. */
  pressed?: boolean
  /**
   * Whether the filter starts on, when uncontrolled.
   * @default false
   */
  defaultPressed?: boolean
  /** Called with the new on or off state. */
  onPressedChange?: (pressed: boolean) => void
  /** How many records match, shown after the label. */
  count?: number
}

/** A toggle chip that turns ink when on, with a check so the state never relies on colour. Use several in a wrapping row. */
export const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(function FilterChip(
  { pressed, defaultPressed = false, onPressedChange, count, className, children, onClick, type = 'button', ...props },
  ref,
) {
  const [internal, setInternal] = useState(defaultPressed)
  const on = pressed ?? internal
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={on}
      className={cx('li-filter-chip', className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        if (pressed === undefined) setInternal(!on)
        onPressedChange?.(!on)
      }}
      {...props}
    >
      {on ? <CheckIcon size={14} /> : null}
      {children}
      {count !== undefined ? <span className="li-filter-chip-count">{count.toLocaleString('en-US')}</span> : null}
    </button>
  )
})
