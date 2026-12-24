'use client'

import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { useValue } from '../use-value.js'

export interface ToggleButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed'> {
  pressed?: boolean
  /** @default false */
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  icon?: ReactNode
  /** @default 'md' */
  size?: 'sm' | 'md'
}

/** A button that stays on or off, such as Bold or Pin. The label never changes; the pressed state is announced. */
export function ToggleButton({ pressed, defaultPressed = false, onPressedChange, icon, size = 'md', children, className, onClick, ...props }: ToggleButtonProps) {
  const [on, setOn] = useValue(pressed, defaultPressed, onPressedChange)
  return (
    <button type="button" className={cx('li-toggle', className)} data-size={size} data-icon-only={children == null || undefined} aria-pressed={on} onClick={(event) => { onClick?.(event); if (!event.defaultPrevented) setOn(!on) }} {...props}>
      {icon}{children}
    </button>
  )
}
