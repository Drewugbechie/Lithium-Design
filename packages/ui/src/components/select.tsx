'use client'

import { forwardRef, useCallback, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { describedBy, FieldText } from '../field.js'
import { CheckIcon, ChevronDownIcon } from '../icons.js'
import { useDismiss } from '../popover.js'

export interface SelectOption {
  value: string
  /** What the option shows. A string is also used for type-ahead. */
  label: ReactNode
  /** Plain text for type-ahead when `label` is not a string. */
  textValue?: string
  /** Second line under the label. */
  description?: ReactNode
  /** Avatar, status chip or icon before the label. Also shown in the trigger once selected. */
  leading?: ReactNode
  disabled?: boolean
}

export interface SelectProps {
  /** Visible label. Required: placeholders are not labels. */
  label: ReactNode
  /** The options, in the order people expect: by stage, by time or alphabetically. */
  options: SelectOption[]
  /** Selected value when controlled. */
  value?: string
  /** Initially selected value when uncontrolled. */
  defaultValue?: string
  /** Called with the newly selected value. */
  onValueChange?: (value: string) => void
  /**
   * Shown in the trigger while nothing is selected.
   * @default 'Choose an option'
   */
  placeholder?: string
  /** Help text under the field. Hidden while an error shows. */
  description?: ReactNode
  /** Error message. Sets `aria-invalid` and replaces the description. */
  error?: ReactNode
  /**
   * Shows a loading row in place of the options.
   * @default false
   */
  loading?: boolean
  /** Submits the value with a form under this name. */
  name?: string
  disabled?: boolean
  required?: boolean
  /** Hides the label visually while keeping it for screen readers. */
  hideLabel?: boolean
  id?: string
  className?: string
}

const textOf = (option: SelectOption) => option.textValue ?? (typeof option.label === 'string' ? option.label : option.value)

/** Picks one option from a list in a popover. Follows the WAI-ARIA select-only combobox pattern; the trigger always shows the current value. */
export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select({
  label, options, value, defaultValue, onValueChange, placeholder = 'Choose an option', description, error,
  loading = false, name, disabled = false, required, hideLabel = false, id: providedId, className,
}, forwardedRef) {
  const generated = useId()
  const id = providedId ?? generated
  const listId = `${id}-listbox`
  const [internal, setInternal] = useState(defaultValue)
  const selected = value ?? internal
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const rootRef = useRef<HTMLDivElement>(null)
  const typed = useRef({ text: '', at: 0 })
  const current = options.find((option) => option.value === selected)
  const enabled = options.map((option, index) => (option.disabled ? -1 : index)).filter((index) => index >= 0)

  const close = useCallback(() => setOpen(false), [])
  useDismiss(rootRef, open, close)

  const openList = (at?: number) => {
    if (disabled) return
    const start = options.findIndex((option) => option.value === selected)
    setActive(at ?? (start >= 0 ? start : enabled[0] ?? -1))
    setOpen(true)
  }
  const choose = (index: number) => {
    const option = options[index]
    if (!option || option.disabled) return
    if (value === undefined) setInternal(option.value)
    onValueChange?.(option.value)
    setOpen(false)
  }
  const step = (direction: 1 | -1) => {
    const position = enabled.indexOf(active)
    const next = enabled[Math.min(Math.max(position + direction, 0), enabled.length - 1)]
    if (next !== undefined) setActive(next)
  }
  const typeAhead = (key: string) => {
    const now = Date.now()
    typed.current = { text: now - typed.current.at > 600 ? key : typed.current.text + key, at: now }
    const query = typed.current.text.toLowerCase()
    const from = open ? active + 1 : 0
    const order = [...options.keys()].map((offset) => (from + offset) % options.length)
    const match = order.find((index) => !options[index]?.disabled && textOf(options[index]!).toLowerCase().startsWith(query))
    if (match === undefined) return
    if (open) setActive(match)
    else openList(match)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return
    const { key } = event
    if (!open) {
      if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(key)) {
        event.preventDefault()
        openList()
      } else if (key.length === 1 && /\S/.test(key)) typeAhead(key)
      return
    }
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault()
      step(key === 'ArrowDown' ? 1 : -1)
    } else if (key === 'Home' || key === 'End') {
      event.preventDefault()
      setActive(key === 'Home' ? enabled[0]! : enabled[enabled.length - 1]!)
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault()
      choose(active)
    } else if (key === 'Escape') {
      event.preventDefault()
      setOpen(false)
    } else if (key === 'Tab') {
      choose(active)
    } else if (key.length === 1 && /\S/.test(key)) typeAhead(key)
  }

  return (
    <div ref={rootRef} className={cx('li-field li-select', className)}>
      <span id={`${id}-label`} className={cx('li-field-label', hideLabel && 'li-visually-hidden')}>
        {label}
        {required ? <span className="li-field-required"> (required)</span> : null}
      </span>
      <div className="li-popover-anchor">
      <button
        ref={forwardedRef}
        id={id}
        type="button"
        role="combobox"
        className="li-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${id}-label ${id}`}
        aria-activedescendant={open && active >= 0 ? `${id}-option-${active}` : undefined}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(error ? `${id}-error` : description ? `${id}-description` : undefined)}
        data-invalid={error ? true : undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        <span className="li-select-value" data-placeholder={current ? undefined : true}>
          {current?.leading}
          <span className="li-select-text">{current ? current.label : placeholder}</span>
        </span>
        <ChevronDownIcon className="li-select-chevron" />
      </button>
      {open ? (
        <div id={listId} role="listbox" aria-labelledby={`${id}-label`} className="li-listbox" aria-busy={loading || undefined}>
          {loading ? (
            <div role="status" className="li-listbox-status">Loading options</div>
          ) : options.map((option, index) => (
            <div
              key={option.value}
              id={`${id}-option-${index}`}
              role="option"
              className="li-option"
              aria-selected={option.value === selected}
              aria-disabled={option.disabled || undefined}
              data-active={index === active || undefined}
              onPointerMove={() => !option.disabled && setActive(index)}
              onPointerDown={(event) => event.preventDefault()}
              onClick={() => choose(index)}
            >
              {option.leading}
              <span className="li-option-text">
                <span className="li-option-label">{option.label}</span>
                {option.description ? <span className="li-option-description">{option.description}</span> : null}
              </span>
              {option.value === selected ? <CheckIcon className="li-option-check" /> : null}
            </div>
          ))}
        </div>
      ) : null}
      </div>
      {name ? <input type="hidden" name={name} value={selected ?? ''} /> : null}
      <FieldText id={id} error={error} description={description} />
    </div>
  )
})
