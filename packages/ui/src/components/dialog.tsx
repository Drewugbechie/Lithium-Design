'use client'

import { forwardRef, useEffect, useId, useRef, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { CloseIcon } from '../icons.js'

export interface DialogProps {
  /** Whether the dialog is open. */
  open: boolean
  /** Called with `false` when the dialog asks to close: Esc, the close button or a click on the scrim. */
  onOpenChange: (open: boolean) => void
  /** Names the thing and the action, such as "Delete Iron boost Q3?". */
  title: ReactNode
  /** The consequence, in one or two sentences. */
  description?: ReactNode
  /** Tinted icon tile above the title. */
  icon?: ReactNode
  /**
   * `danger` is for destructive confirmations: it uses role="alertdialog" and tints the icon red.
   * @default 'default'
   */
  tone?: 'default' | 'danger'
  /**
   * `sm` (400 px) for confirmations, `md` (480 px) for a short task with up to three fields.
   * @default 'sm'
   */
  size?: 'sm' | 'md'
  /** Buttons for the footer, least destructive first. The primary button repeats the verb from the title. */
  actions?: ReactNode
  /**
   * Shows a close button in the corner. Use it for task dialogs; confirmations close with Cancel.
   * @default false
   */
  showClose?: boolean
  /**
   * Closes when the scrim is clicked. Turn it off while work is in progress.
   * @default true
   */
  dismissible?: boolean
  /** Form fields or other content between the description and the footer. */
  children?: ReactNode
  className?: string
}

/** A modal for confirmations and short tasks, built on the native dialog element. Traps focus, closes on Esc and returns focus to the button that opened it. */
export const Dialog = forwardRef<HTMLDialogElement, DialogProps>(function Dialog({
  open, onOpenChange, title, description, icon, tone = 'default', size = 'sm', actions, showClose = false,
  dismissible = true, children, className,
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
    } else if (!open && node.open) {
      node.close()
    }
  }, [open])

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const onClose = () => {
      returnTo.current?.focus()
      returnTo.current = null
    }
    node.addEventListener('close', onClose)
    return () => node.removeEventListener('close', onClose)
  }, [])

  return (
    <dialog
      ref={(node) => {
        ref.current = node
        if (typeof forwardedRef === 'function') forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
      }}
      role={tone === 'danger' ? 'alertdialog' : undefined}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      className={cx('li-dialog', className)}
      data-tone={tone}
      data-size={size}
      onCancel={(event) => {
        event.preventDefault()
        if (dismissible) onOpenChange(false)
      }}
      onClick={(event) => {
        if (dismissible && event.target === event.currentTarget) onOpenChange(false)
      }}
    >
      <div className="li-dialog-body">
        {icon ? <span className="li-dialog-icon">{icon}</span> : null}
        <div className="li-dialog-heading">
          <h2 id={`${id}-title`} className="li-dialog-title">{title}</h2>
          {showClose ? (
            <button type="button" className="li-dialog-close" aria-label="Close" onClick={() => onOpenChange(false)}>
              <CloseIcon />
            </button>
          ) : null}
        </div>
        {description ? <p id={`${id}-description`} className="li-dialog-description">{description}</p> : null}
        {children}
      </div>
      {actions ? <div className="li-dialog-footer">{actions}</div> : null}
    </dialog>
  )
})
