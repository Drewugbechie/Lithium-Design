import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'

export interface DividerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** @default 'horizontal' */
  orientation?: 'horizontal' | 'vertical'
  /** Words in the middle of the line, such as "or" or a date. */
  label?: ReactNode
}

/** A hairline between things that space alone does not separate. */
export function Divider({ orientation = 'horizontal', label, className, ...props }: DividerProps) {
  return <div role={label ? undefined : 'separator'} aria-orientation={label ? undefined : orientation} className={cx('li-divider', className)} data-orientation={orientation} {...props}>{label ? <span>{label}</span> : null}</div>
}
