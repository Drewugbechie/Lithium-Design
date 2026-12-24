import type { HTMLAttributes } from 'react'
import { cx } from '../cx.js'

export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  /** Names the area. It takes keyboard focus so it can be scrolled without a mouse. */
  label: string
  /** @default 240 */
  height?: number | string
  /** @default 'vertical' */
  direction?: 'vertical' | 'horizontal'
}

/** A box that scrolls, with a slim scrollbar and shadows that show there is more. */
export function ScrollArea({ label, height = 240, direction = 'vertical', className, style, ...props }: ScrollAreaProps) {
  return <div role="region" aria-label={label} tabIndex={0} className={cx('li-scroll-area', className)} data-direction={direction} style={{ ...style, ...(direction === 'vertical' ? { maxHeight: height } : {}) }} {...props} />
}
