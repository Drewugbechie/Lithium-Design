'use client'

import { useEffect, useRef, useState } from 'react'
import { cx } from '../cx.js'
import { CheckIcon, CopyIcon } from '../icons.js'

export interface CopyButtonProps {
  /** The text to copy. */
  value: string
  /**
   * What it copies: "Copy link", "Copy key".
   * @default 'Copy'
   */
  label?: string
  /**
   * Shows only the icon. The label stays as the accessible name.
   * @default false
   */
  iconOnly?: boolean
  onCopied?: () => void
  className?: string
}

/** Copies text and says so for two seconds, in the button and to screen readers. */
export function CopyButton({ value, label = 'Copy', iconOnly = false, onCopied, className }: CopyButtonProps) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setState('copied')
      onCopied?.()
    } catch {
      setState('failed')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2000)
  }
  const text = state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : label
  return (
    <>
      <button type="button" className={cx(iconOnly ? 'li-icon-button' : 'li-button', className)} data-size="sm" data-variant={iconOnly ? 'ghost' : 'secondary'} data-shape={iconOnly ? 'square' : undefined} aria-label={iconOnly ? label : undefined} onClick={copy}>
        {state === 'copied' ? <CheckIcon className="li-copy-done" /> : <CopyIcon />}
        {iconOnly ? null : text}
      </button>
      <span role="status" className="li-visually-hidden">{state === 'idle' ? '' : text}</span>
    </>
  )
}
