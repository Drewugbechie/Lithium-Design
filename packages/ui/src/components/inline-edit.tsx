'use client'

import { useEffect, useRef, useState } from 'react'
import { cx } from '../cx.js'
import { CheckIcon, CloseIcon, EditIcon } from '../icons.js'
import { useValue } from '../use-value.js'
import { IconButton } from './icon-button.js'

export interface InlineEditProps {
  /** What the text is: "Project name". */
  label: string
  value?: string
  defaultValue?: string
  /** Called when the change is saved, never while typing. */
  onSave?: (value: string) => void
  /**
   * `title` uses the heading size.
   * @default 'text'
   */
  variant?: 'text' | 'title'
  /** Starts in editing. */
  defaultEditing?: boolean
  className?: string
}

/** Text you can change where it stands. Enter saves, Escape puts it back. */
export function InlineEdit({ label, value, defaultValue = '', onSave, variant = 'text', defaultEditing = false, className }: InlineEditProps) {
  const [text, setText] = useValue(value, defaultValue, onSave)
  const [draft, setDraft] = useState<string | null>(defaultEditing ? text : null)
  const input = useRef<HTMLInputElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const returning = useRef(false)
  const editing = draft !== null
  const started = useRef(defaultEditing)
  useEffect(() => {
    if (editing && !started.current) { input.current?.focus(); input.current?.select() }
    started.current = false
    if (!editing && returning.current) { button.current?.focus(); returning.current = false }
  }, [editing])
  const finish = (save: boolean) => {
    if (save && draft?.trim() && draft !== text) setText(draft.trim())
    returning.current = true
    setDraft(null)
  }
  return (
    <div className={cx('li-inline-edit', className)} data-variant={variant}>
      {editing ? (
        <form onSubmit={(event) => { event.preventDefault(); finish(true) }}>
          <input ref={input} aria-label={label} value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Escape') { event.stopPropagation(); finish(false) } }} />
          <IconButton size="sm" type="submit" aria-label="Save" icon={<CheckIcon />} />
          <IconButton size="sm" variant="ghost" aria-label="Cancel" icon={<CloseIcon />} onClick={() => finish(false)} />
        </form>
      ) : <button ref={button} type="button" aria-label={`${label}: ${text}. Edit`} onClick={() => setDraft(text)}><span className="li-truncate">{text}</span><EditIcon size={14} /></button>}
    </div>
  )
}
