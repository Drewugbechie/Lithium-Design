'use client'

import { forwardRef, useEffect, useId, useRef, type FormEvent, type ReactNode } from 'react'
import { cx } from '../cx.js'

export interface SheetProps {
  open: boolean
  /** Called with `false` on Cancel, Esc or a click on the scrim. */
  onOpenChange: (open: boolean) => void
  /** Names the sheet, centred in the header. Leave visible text out with `hideTitle` when an illustration names it. */
  title: ReactNode
  /**
   * Hides the header title visually; it still names the dialog.
   * @default false
   */
  hideTitle?: boolean
  /** Runs when Done is pressed, or Enter is pressed in a field. Leave out for a sheet with no Done. */
  onDone?: () => void
  /** @default 'Done' */
  doneLabel?: ReactNode
  /** Keeps Done disabled, such as until a required field is filled. */
  doneDisabled?: boolean
  /** Explains a disabled Done to screen readers, such as "Enter a name to continue". */
  doneHint?: string
  /** Shows Done as busy while saving. */
  loading?: boolean
  /** @default 'Cancel' */
  cancelLabel?: ReactNode
  /**
   * Closes on Esc and scrim clicks. Turn it off while saving.
   * @default true
   */
  dismissible?: boolean
  /** `SheetGroup`s, one per choice. */
  children: ReactNode
  className?: string
}

/** A tall panel in the middle of the screen for creation flows and filters, on the native dialog element. Done stays in the header; under 640 px it becomes a bottom sheet. */
export const Sheet = forwardRef<HTMLDialogElement, SheetProps>(function Sheet({
  open, onOpenChange, title, hideTitle = false, onDone, doneLabel = 'Done', doneDisabled = false, doneHint, loading = false,
  cancelLabel = 'Cancel', dismissible = true, children, className,
}, forwardedRef) {
  const ref = useRef<HTMLDialogElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)
  const id = useId()

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (open && !node.open) {
      returnTo.current = document.activeElement as HTMLElement | null
      node.showModal()
      const first = node.querySelector<HTMLElement>('.li-sheet-body :is(input, select, textarea, button):not(:disabled)')
      first?.focus()
    } else if (!open && node.open) {
      node.close()
      returnTo.current?.focus()
      returnTo.current = null
    }
  }, [open])

  const blocked = doneDisabled || loading
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!blocked) onDone?.()
  }

  return (
    <dialog
      ref={(node) => {
        ref.current = node
        if (typeof forwardedRef === 'function') forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
      }}
      aria-labelledby={`${id}-title`}
      className={cx('li-sheet', className)}
      onCancel={(event) => {
        event.preventDefault()
        if (dismissible && !loading) onOpenChange(false)
      }}
      onClick={(event) => {
        if (dismissible && !loading && event.target === event.currentTarget) onOpenChange(false)
      }}
    >
      <form className="li-sheet-form" onSubmit={submit} noValidate>
        <span className="li-sheet-handle" aria-hidden="true" />
        <div className="li-sheet-header">
          <button type="button" className="li-sheet-cancel" onClick={() => onOpenChange(false)} disabled={loading}>{cancelLabel}</button>
          <h2 id={`${id}-title`} className={cx('li-sheet-title', hideTitle && 'li-visually-hidden')}>{title}</h2>
          {onDone ? (
            <button
              type="submit"
              className="li-sheet-done"
              aria-disabled={blocked || undefined}
              aria-busy={loading || undefined}
              aria-describedby={doneDisabled && doneHint ? `${id}-hint` : undefined}
            >
              {loading ? <span className="li-sheet-spinner" aria-hidden="true" /> : null}
              {doneLabel}
            </button>
          ) : <span className="li-sheet-spacer" />}
          {doneHint ? <span id={`${id}-hint`} className="li-visually-hidden">{doneHint}</span> : null}
        </div>
        <div className="li-sheet-body">{children}</div>
      </form>
    </dialog>
  )
})

export interface SheetGroupProps {
  /** Short label for the choice. */
  label?: ReactNode
  children: ReactNode
  className?: string
}

/** One sunken group per choice inside a Sheet. */
export function SheetGroup({ label, children, className }: SheetGroupProps) {
  const id = useId()
  return (
    <div role={label ? 'group' : undefined} aria-labelledby={label ? id : undefined} className={cx('li-sheet-group', className)}>
      {label ? <span id={id} className="li-sheet-group-label">{label}</span> : null}
      {children}
    </div>
  )
}
