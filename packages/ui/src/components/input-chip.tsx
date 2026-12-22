'use client'

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { CloseIcon } from '../icons.js'

export interface InputChipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The picked value, such as a person's name. Also names the remove button: "Remove Sam Reyes". */
  label: string
  /** A 24 px avatar before the label. Use for people. */
  avatar?: ReactNode
  /** Removes the value. Move focus to the next chip, or back to the input, afterwards. */
  onRemove?: () => void
  disabled?: boolean
}

/** A picked value with an optional avatar and a labelled remove button. */
export const InputChip = forwardRef<HTMLSpanElement, InputChipProps>(function InputChip(
  { label, avatar, onRemove, disabled = false, className, ...props },
  ref,
) {
  return (
    <span ref={ref} className={cx('li-input-chip', className)} data-avatar={avatar ? true : undefined} data-disabled={disabled || undefined} {...props}>
      {avatar}
      <span className="li-input-chip-label">{label}</span>
      {onRemove ? (
        <button type="button" aria-label={`Remove ${label}`} disabled={disabled} onClick={onRemove}>
          <CloseIcon size={12} />
        </button>
      ) : null}
    </span>
  )
})
