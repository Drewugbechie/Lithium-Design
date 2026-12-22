import { useId, type FormHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { ErrorIcon, InfoIcon, SpinnerGlyph, SuccessIcon } from '../icons.js'

export interface FormLayoutProps extends FormHTMLAttributes<HTMLFormElement> {
  /** `FormSection`s, then one `FormFooter`. */
  children: ReactNode
}

/** A form card: section headings on the left, fields in two columns, actions pinned in a footer that shows the save state. One column below 768 px. */
export function FormLayout({ className, children, ...props }: FormLayoutProps) {
  return <form className={cx('li-form-layout', className)} {...props}>{children}</form>
}

export interface FormSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Section heading, rendered as an h3. */
  title: ReactNode
  /** One line on why the section matters. */
  description?: ReactNode
  /**
   * Field columns on wide screens. Wrap a field in `FormFull` to span both.
   * @default 2
   */
  columns?: 1 | 2
}

/** A group of fields with its heading. */
export function FormSection({ title, description, columns = 2, className, children, ...props }: FormSectionProps) {
  const id = useId()
  return (
    <section role="group" aria-labelledby={id} className={cx('li-form-section', className)} {...props}>
      <div className="li-form-section-head">
        <h3 id={id}>{title}</h3>
        {description ? <p>{description}</p> : null}
      </div>
      <div className="li-form-fields" data-columns={columns}>{children}</div>
    </section>
  )
}

/** Makes one field span both columns, for long answers. */
export function FormFull({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('li-form-full', className)} {...props} />
}

export interface FormFooterProps extends HTMLAttributes<HTMLDivElement> {
  /** Where saving stands. */
  saveState?: 'saved' | 'dirty' | 'saving' | 'error'
  /** Overrides the default words for the save state, such as "Saved 2 minutes ago". */
  saveText?: ReactNode
  /** Buttons, with the primary action last. */
  children: ReactNode
}

const saveCopy = { saved: 'Saved', dirty: 'Unsaved changes', saving: 'Saving', error: 'Couldn’t save. Check your connection and try again.' }
const saveIcon = { saved: <SuccessIcon size={14} />, dirty: <InfoIcon size={14} />, saving: <SpinnerGlyph size={14} />, error: <ErrorIcon size={14} /> }

/** The form's footer: the save state on the left in a polite live region, actions on the right. */
export function FormFooter({ saveState, saveText, className, children, ...props }: FormFooterProps) {
  return (
    <div className={cx('li-form-footer', className)} {...props}>
      <span role="status" className="li-form-save" data-state={saveState}>
        {saveState ? <>{saveIcon[saveState]}{saveText ?? saveCopy[saveState]}</> : null}
      </span>
      <div className="li-form-actions">{children}</div>
    </div>
  )
}
