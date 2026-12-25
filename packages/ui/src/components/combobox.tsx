'use client'

import { forwardRef, useCallback, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { describedBy, FieldText } from '../field.js'
import { ChevronDownIcon, CloseIcon, SearchIcon } from '../icons.js'
import { useDismiss } from '../popover.js'

export interface ComboboxOption {
  value: string
  label: string
  /** How many records the option holds, shown on the right. */
  count?: number
}

export interface ComboboxProps {
  /** Visible label. */
  label: ReactNode
  options: ComboboxOption[]
  /** Selected values when controlled. */
  value?: string[]
  /** Initially selected values when uncontrolled. */
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /**
   * Shown in the empty input.
   * @default 'Search'
   */
  placeholder?: string
  /** Noun after each count, such as "creators". */
  countLabel?: string
  /**
   * Chips shown before the rest collapse into +N.
   * @default 4
   */
  maxChips?: number
  description?: ReactNode
  error?: ReactNode
  disabled?: boolean
  id?: string
  className?: string
}

/** Searchable multi-select. Selected values become removable chips; options can show counts. Follows the WAI-ARIA combobox pattern with a multi-select listbox. */
export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(function Combobox({
  label, options, value, defaultValue = [], onValueChange, placeholder = 'Search', countLabel, maxChips = 4,
  description, error, disabled = false, id: providedId, className,
}, forwardedRef) {
  const generated = useId()
  const id = providedId ?? generated
  const listId = `${id}-listbox`
  const [internal, setInternal] = useState(defaultValue)
  const selected = value ?? internal
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [announcement, setAnnouncement] = useState('')
  const [showAll, setShowAll] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const chipRefs = useRef<Array<HTMLButtonElement | null>>([])

  const close = useCallback(() => setOpen(false), [])
  useDismiss(rootRef, open, close)

  const filtered = options.filter((option) => option.label.toLowerCase().includes(query.trim().toLowerCase()))
  const labelOf = (val: string) => options.find((option) => option.value === val)?.label ?? val

  const commit = (next: string[], changed: string, added: boolean) => {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
    setAnnouncement(`${labelOf(changed)} ${added ? 'added' : 'removed'}, ${next.length} selected`)
  }
  const toggle = (val: string) => {
    const added = !selected.includes(val)
    commit(added ? [...selected, val] : selected.filter((x) => x !== val), val, added)
  }
  const remove = (index: number) => {
    const val = selected[index]
    if (val === undefined) return
    commit(selected.filter((_, i) => i !== index), val, false)
    // Focus the chip that slid into place, or the input when none are left
    requestAnimationFrame(() => (chipRefs.current[Math.min(index, selected.length - 2)] ?? inputRef.current)?.focus())
  }

  const visible = showAll ? selected : selected.slice(0, maxChips)
  const hidden = selected.length - visible.length

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) setOpen(true)
      else setActive((index) => Math.min(Math.max(index + (event.key === 'ArrowDown' ? 1 : -1), 0), filtered.length - 1))
    } else if (event.key === 'Enter') {
      if (!open) return
      event.preventDefault()
      const option = filtered[active]
      if (option) toggle(option.value)
    } else if (event.key === 'Escape') {
      if (open) setOpen(false)
      else setQuery('')
    } else if (event.key === 'Backspace' && query === '' && selected.length > 0) {
      event.preventDefault()
      chipRefs.current[visible.length - 1]?.focus()
    } else if (event.key === 'ArrowLeft' && (event.currentTarget.selectionStart ?? 0) === 0) {
      chipRefs.current[visible.length - 1]?.focus()
    }
  }

  const onChipKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'Backspace' || event.key === 'Delete') {
      event.preventDefault()
      remove(index)
    } else if (event.key === 'ArrowLeft') {
      chipRefs.current[index - 1]?.focus()
    } else if (event.key === 'ArrowRight') {
      ;(chipRefs.current[index + 1] ?? inputRef.current)?.focus()
    }
  }

  return (
    <div ref={rootRef} className={cx('li-field li-combobox', className)}>
      <label htmlFor={id} className="li-field-label">{label}</label>
      <div className="li-popover-anchor">
      <div
        className="li-combobox-field"
        data-invalid={error ? true : undefined}
        data-disabled={disabled || undefined}
        onClick={() => !disabled && inputRef.current?.focus()}
      >
        <SearchIcon className="li-combobox-search" />
        <div className="li-combobox-chips">
          <div role="list" className="li-combobox-chip-list" aria-label={`Selected ${typeof label === 'string' ? label.toLowerCase() : 'values'}`}>
          {visible.map((val, index) => (
            <div key={val} role="listitem" className="li-combobox-chip">
              {labelOf(val)}
              <button
                ref={(node) => { chipRefs.current[index] = node }}
                type="button"
                aria-label={`Remove ${labelOf(val)}`}
                disabled={disabled}
                onClick={(event) => {
                  event.stopPropagation()
                  remove(index)
                }}
                onKeyDown={(event) => onChipKeyDown(event, index)}
              >
                <CloseIcon size={12} />
              </button>
            </div>
          ))}
          {hidden > 0 ? (
            <div role="listitem">
              <button type="button" className="li-combobox-more" aria-label={`Show ${hidden} more selected`} disabled={disabled} onClick={() => setShowAll(true)}>+{hidden}</button>
            </div>
          ) : null}
          </div>
          <div className="li-combobox-input">
            <input
              ref={(node) => {
                inputRef.current = node
                if (typeof forwardedRef === 'function') forwardedRef(node)
                else if (forwardedRef) forwardedRef.current = node
              }}
              id={id}
              type="text"
              role="combobox"
              autoComplete="off"
              aria-haspopup="listbox"
              aria-expanded={open}
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={open && filtered[active] ? `${id}-option-${active}` : undefined}
              aria-invalid={error ? true : undefined}
              aria-describedby={describedBy(error ? `${id}-error` : description ? `${id}-description` : undefined)}
              placeholder={selected.length ? undefined : placeholder}
              value={query}
              disabled={disabled}
              onChange={(event) => {
                setQuery(event.target.value)
                setActive(0)
                setOpen(true)
              }}
              onFocus={() => setOpen(true)}
              onKeyDown={onInputKeyDown}
            />
          </div>
        </div>
        <ChevronDownIcon className="li-select-chevron" />
      </div>
      {open && !disabled ? (
        <div id={listId} role="listbox" aria-multiselectable="true" aria-labelledby={id} className="li-listbox">
          {filtered.length === 0 ? (
            <div role="status" className="li-listbox-status">No matches for “{query}”. Check the spelling or try a broader word.</div>
          ) : filtered.map((option, index) => {
            const on = selected.includes(option.value)
            const match = query.trim() && option.label.toLowerCase().indexOf(query.trim().toLowerCase())
            const at = typeof match === 'number' ? match : -1
            return (
              <div
                key={option.value}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={on}
                className="li-option"
                data-active={index === active || undefined}
                onPointerMove={() => setActive(index)}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => toggle(option.value)}
              >
                <span className="li-option-box" data-checked={on || undefined} aria-hidden="true" />
                <span className="li-option-text">
                  {at >= 0 ? (
                    <span>{option.label.slice(0, at)}<b>{option.label.slice(at, at + query.trim().length)}</b>{option.label.slice(at + query.trim().length)}</span>
                  ) : option.label}
                </span>
                {option.count !== undefined ? (
                  <span className="li-option-count">{option.count.toLocaleString('en-US')}{countLabel ? ` ${countLabel}` : ''}</span>
                ) : null}
              </div>
            )
          })}
        </div>
      ) : null}
      </div>
      <span role="status" className="li-visually-hidden">{announcement}</span>
      <FieldText id={id} error={error} description={description} />
    </div>
  )
})
