'use client'

import { useRef, type InputHTMLAttributes } from 'react'
import { cx } from '../cx.js'
import { CloseIcon, SearchIcon, SpinnerGlyph } from '../icons.js'
import { useValue } from '../use-value.js'

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'type' | 'size'> {
  /** Accessible name: "Search customers". */
  label: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Called on Enter. */
  onSearch?: (value: string) => void
  /** Shows that results are on their way. */
  loading?: boolean
  /** Shown while the field is empty, such as "⌘K". */
  shortcut?: string
  /** How many results there are, in words. Announced as it changes. */
  resultText?: string
}

/** A field for finding things, with a clear button and an announced result count. */
export function SearchField({ label, value, defaultValue = '', onValueChange, onSearch, loading, shortcut, resultText, placeholder = 'Search', className, ...props }: SearchFieldProps) {
  const ref = useRef<HTMLInputElement>(null)
  const [text, setText] = useValue(value, defaultValue, onValueChange)
  return (
    <div role="search" className={cx('li-field', className)}>
      <div className="li-input li-search">
        <span className="li-input-adornment" aria-hidden="true">{loading ? <SpinnerGlyph /> : <SearchIcon />}</span>
        <input
          ref={ref}
          type="search"
          aria-label={label}
          placeholder={placeholder}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') onSearch?.(text)
            if (event.key === 'Escape' && text) { event.preventDefault(); setText('') }
          }}
          {...props}
        />
        {text ? <button type="button" className="li-field-button" aria-label="Clear search" onClick={() => { setText(''); ref.current?.focus() }}><CloseIcon size={14} /></button> : shortcut ? <kbd className="li-key" aria-hidden="true">{shortcut}</kbd> : null}
      </div>
      <p role="status" className={resultText ? 'li-field-description' : 'li-visually-hidden'}>{resultText}</p>
    </div>
  )
}
