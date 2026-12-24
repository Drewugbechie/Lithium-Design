import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'

export interface ThinkingIndicatorProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * What the AI is doing now. Say the real step: "Reading 4 files".
   * @default 'Thinking'
   */
  label?: string
  /** Time so far, already formatted: "12 s". Worth showing after about five seconds. */
  elapsed?: string
  /** A quieter second line, such as the file being read. */
  detail?: ReactNode
  /**
   * `shimmer` sweeps light over the words, `dots` is for short waits in a chat.
   * @default 'shimmer'
   */
  variant?: 'shimmer' | 'dots'
}

/** Shows that the AI is working before any words arrive. Names the step instead of only spinning. */
export function ThinkingIndicator({ label = 'Thinking', elapsed, detail, variant = 'shimmer', className, ...props }: ThinkingIndicatorProps) {
  return (
    <div role="status" className={cx('li-thinking', className)} data-variant={variant} {...props}>
      {variant === 'dots' ? <span className="li-thinking-dots" aria-hidden="true"><i /><i /><i /></span> : null}
      <span className={variant === 'dots' ? 'li-visually-hidden' : 'li-thinking-label'}>{label}</span>
      {elapsed ? <span className="li-thinking-time" aria-hidden="true">{elapsed}</span> : null}
      {detail ? <span className="li-thinking-detail">{detail}</span> : null}
    </div>
  )
}
