'use client'

import { useId, useRef, useState } from 'react'
import { cx } from '../cx.js'
import { FieldText, describedBy } from '../field.js'
import { useValue } from '../use-value.js'
import { InputChip } from './input-chip.js'

export interface TagInputProps {
  label: string
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  placeholder?: string
  description?: string
  error?: string
  /** The most tags allowed. */
  max?: number
  disabled?: boolean
  className?: string
}

/** Several short values in one field. Enter or comma adds one, Backspace removes the last. */
export function TagInput({ label, value, defaultValue = [], onValueChange, placeholder, description, error, max = Infinity, disabled, className }: TagInputProps) {
  const id = useId()
  const ref = useRef<HTMLInputElement>(null)
  const [tags, setTags] = useValue(value, defaultValue, onValueChange)
  const [text, setText] = useState('')
  const [news, setNews] = useState('')
  const add = (raw: string) => {
    const next = [...new Set([...tags, ...raw.split(',').map((tag) => tag.trim()).filter(Boolean)])].slice(0, max)
    if (next.length > tags.length) { setTags(next); setNews(`Added ${next.slice(tags.length).join(', ')}`) }
    setText('')
  }
  const remove = (tag: string) => { setTags(tags.filter((item) => item !== tag)); setNews(`Removed ${tag}`); ref.current?.focus() }
  return (
    <div className={cx('li-field', className)}>
      <label className="li-field-label" htmlFor={id}>{label}</label>
      <div className="li-input li-tags" data-invalid={error ? '' : undefined}>
        {tags.map((tag) => <InputChip key={tag} label={tag} onRemove={() => remove(tag)} />)}
        <input
          ref={ref}
          id={id}
          value={text}
          disabled={disabled}
          readOnly={tags.length >= max}
          placeholder={tags.length ? undefined : placeholder}
          aria-describedby={describedBy(error ? `${id}-error` : description ? `${id}-description` : undefined)}
          onChange={(event) => (event.target.value.includes(',') ? add(event.target.value) : setText(event.target.value))}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && text.trim() && !event.nativeEvent.isComposing) { event.preventDefault(); add(text) }
            if (event.key === 'Backspace' && !text && tags.length) remove(tags[tags.length - 1]!)
          }}
          onBlur={() => add(text)}
        />
      </div>
      <FieldText id={id} error={error} description={description} />
      <span role="status" className="li-visually-hidden">{news}</span>
    </div>
  )
}
