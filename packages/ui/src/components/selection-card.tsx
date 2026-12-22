'use client'

import { createContext, useContext, useId, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'

type GroupContext = { name: string; selected?: string; select: (value: string) => void; invalid: boolean }
const SelectionCardContext = createContext<GroupContext | null>(null)

export interface SelectionCardGroupProps {
  /** The question, shown as the fieldset's legend. */
  label: ReactNode
  /** Selected value when controlled. */
  value?: string
  /** Initial value when uncontrolled. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  /**
   * Cards per row on wide screens. They stack on phones.
   * @default 3
   */
  columns?: 2 | 3
  /** Error message, shown under the cards. */
  error?: ReactNode
  /** Form field name. Defaults to a generated one. */
  name?: string
  /** `SelectionCard`s. */
  children: ReactNode
  className?: string
}

/** Holds a set of `SelectionCard`s: a fieldset with a legend and one shared radio name. */
export function SelectionCardGroup({ label, value, defaultValue, onValueChange, columns = 3, error, name, children, className }: SelectionCardGroupProps) {
  const id = useId()
  const [internal, setInternal] = useState(defaultValue)
  const selected = value ?? internal
  const select = (next: string) => {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }
  return (
    <fieldset className={cx('li-selection-group', className)} aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="li-field-label">{label}</legend>
      <SelectionCardContext.Provider value={{ name: name ?? id, ...(selected !== undefined ? { selected } : {}), select, invalid: !!error }}>
        <div className="li-selection-cards" data-columns={columns}>{children}</div>
      </SelectionCardContext.Provider>
      {error ? <p id={`${id}-error`} className="li-field-error">{error}</p> : null}
    </fieldset>
  )
}

export interface SelectionCardProps {
  value: string
  /** The choice, 15 px medium. Also the radio's name. */
  title: ReactNode
  /** What the choice means, in one line. */
  description?: ReactNode
  /** A price or figure under the description, such as "$142 avg". */
  meta?: ReactNode
  disabled?: boolean
  className?: string
}

/** A large radio card with a title, a description and a price. The whole card is the label. Use inside `SelectionCardGroup`. */
export function SelectionCard({ value, title, description, meta, disabled = false, className }: SelectionCardProps) {
  const group = useContext(SelectionCardContext)
  if (!group) throw new Error('<SelectionCard> must be used inside <SelectionCardGroup>.')
  const id = useId()
  return (
    <label className={cx('li-selection-card', className)} data-invalid={group.invalid || undefined}>
      <span className="li-selection-card-head">
        <span id={`${id}-title`} className="li-selection-card-title">{title}</span>
        <input
          type="radio"
          className="li-radio"
          name={group.name}
          value={value}
          checked={group.selected === value}
          disabled={disabled}
          aria-labelledby={`${id}-title`}
          aria-describedby={description || meta ? `${id}-description` : undefined}
          onChange={() => group.select(value)}
        />
      </span>
      {description || meta ? (
        <span id={`${id}-description`} className="li-selection-card-body">
          {description ? <span>{description}</span> : null}
          {meta ? <span className="li-selection-card-meta">{meta}</span> : null}
        </span>
      ) : null}
    </label>
  )
}
