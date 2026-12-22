'use client'

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { SparkleIcon, SpinnerGlyph } from '../icons.js'

export interface SuggestionChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** A verb and its object, such as "Add hashtags". Keep it to about four words. */
  children: ReactNode
  /**
   * Swaps the sparkle for a spinner while the suggestion runs. Pass the -ing form as the label, such as "Adding hashtags".
   * @default false
   */
  loading?: boolean
}

/** A brand-tinted chip for an AI or quick action. A real button whose label says exactly what will happen. Show three at most. */
export const SuggestionChip = forwardRef<HTMLButtonElement, SuggestionChipProps>(function SuggestionChip(
  { loading = false, className, children, type = 'button', ...props },
  ref,
) {
  return (
    <button ref={ref} type={type} className={cx('li-suggestion-chip', className)} aria-busy={loading || undefined} {...props}>
      <span className="li-suggestion-chip-icon">{loading ? <SpinnerGlyph size={14} /> : <SparkleIcon size={14} />}</span>
      {children}
    </button>
  )
})
