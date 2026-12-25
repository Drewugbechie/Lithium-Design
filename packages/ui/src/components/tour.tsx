'use client'

import { forwardRef, useEffect, useId, useRef } from 'react'
import { cx } from '../cx.js'
import { trapTab } from '../focus.js'
import { CloseIcon } from '../icons.js'
import { Button } from './button.js'
import { IconButton } from './icon-button.js'

export interface TourProps {
  /** Three to five steps. Each points out one thing. */
  steps: { title: string; text: string }[]
  /** Step showing, from 0. */
  step: number
  onStepChange: (step: number) => void
  /** Called by Skip, Escape and Done. Do not show it again. */
  onClose: () => void
  /**
   * Side of the card the pointer is on, toward the thing it describes.
   * @default 'top'
   */
  arrow?: 'top' | 'bottom' | 'left' | 'right' | 'none'
  className?: string
}

/** A short walk through what is new. Each step can be skipped, and place the card beside what it describes. */
export const Tour = forwardRef<HTMLDivElement, TourProps>(function Tour({
  steps, step, onStepChange, onClose, arrow = 'top', className,
}, forwardedRef) {
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  const shown = useRef(step)
  const returnTo = useRef<HTMLElement | null>(null)

  useEffect(() => {
    returnTo.current = document.activeElement as HTMLElement | null
    ref.current?.focus()
    return () => { returnTo.current?.focus() }
  }, [])

  useEffect(() => {
    if (shown.current !== step) ref.current?.focus()
    shown.current = step
  }, [step])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const item = steps[step]
  if (!item) return null
  const last = step === steps.length - 1
  return (
    <div
      ref={(node) => {
        ref.current = node
        if (typeof forwardedRef === 'function') forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-text`}
      tabIndex={-1}
      className={cx('li-tour', className)}
      data-arrow={arrow}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose()
        else trapTab(event, ref.current)
      }}
    >
      <div className="li-row"><span id={`${id}-title`} className="li-strong li-grow">{item.title}</span><IconButton size="sm" variant="ghost" aria-label="Close tour" icon={<CloseIcon />} onClick={onClose} /></div>
      <p id={`${id}-text`} className="li-copy">{item.text}</p>
      <div className="li-row"><span className="li-note">{step + 1} of {steps.length}</span><span className="li-row li-end">{step ? <Button size="sm" variant="ghost" onClick={() => onStepChange(step - 1)}>Back</Button> : null}<Button size="sm" variant="primary" onClick={() => (last ? onClose() : onStepChange(step + 1))}>{last ? 'Done' : 'Next'}</Button></span></div>
    </div>
  )
})
