'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { cx } from '../cx.js'
import { CheckIcon, ChevronDownIcon } from '../icons.js'
import { useDismiss, useKeepInView } from '../popover.js'
import { Badge } from './badge.js'

export interface ModelOption {
  value: string
  name: string
  /** What it is best at, in a few words. */
  description?: string
  /** A short tag: "New", "Fast". */
  badge?: string
  disabled?: boolean
}

export interface ModelPickerProps {
  /** @default 'Model' */
  label?: string
  models: ModelOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /**
   * Opens above the button by default, because it usually sits in the prompt box at the foot of the screen.
   * @default 'top'
   */
  placement?: 'top' | 'bottom'
  disabled?: boolean
  className?: string
}

/** Chooses which model answers. Describes each by what it is good at, since names alone say little. */
export function ModelPicker({ label = 'Model', models, value, defaultValue, onValueChange, placement = 'top', disabled, className }: ModelPickerProps) {
  const id = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [internal, setInternal] = useState(defaultValue ?? models[0]?.value)
  const selected = value ?? internal
  const current = models.find((model) => model.value === selected)
  const close = useCallback(() => setOpen(false), [])
  useDismiss(rootRef, open, close)
  useKeepInView(listRef, open)

  useEffect(() => {
    if (open) listRef.current?.querySelector<HTMLElement>('[aria-selected="true"], [role="option"]')?.focus()
  }, [open])

  const choose = (model: ModelOption) => {
    if (model.disabled) return
    if (value === undefined) setInternal(model.value)
    onValueChange?.(model.value)
    close()
    buttonRef.current?.focus()
  }

  return (
    <div ref={rootRef} className={cx('li-model-picker', className)}>
      <button ref={buttonRef} type="button" className="li-model-trigger" aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? id : undefined} aria-label={`${label}: ${current?.name ?? 'none'}`} disabled={disabled} onClick={() => setOpen(!open)}>
        <span className="li-truncate">{current?.name ?? 'Choose a model'}</span><ChevronDownIcon size={14} />
      </button>
      {open ? (
        <div
          ref={listRef}
          id={id}
          role="listbox"
          aria-label={label}
          className="li-listbox li-model-list"
          data-side={placement}
          onKeyDown={(event) => {
            const options = [...(listRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])]
            const at = options.indexOf(document.activeElement as HTMLElement)
            const to = event.key === 'ArrowDown' ? at + 1 : event.key === 'ArrowUp' ? at - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1 : null
            if (to !== null) {
              event.preventDefault()
              options[(to + options.length) % options.length]?.focus()
            } else if (event.key === 'Escape') {
              event.preventDefault()
              close()
              buttonRef.current?.focus()
            } else if (event.key === 'Tab') close()
            else if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              if (models[at]) choose(models[at])
            }
          }}
        >
          {models.map((model) => (
            <div key={model.value} role="option" tabIndex={-1} aria-selected={model.value === selected} aria-disabled={model.disabled || undefined} className="li-option li-model-option" onClick={() => choose(model)}>
              <span className="li-option-text">
                <span className="li-option-label">{model.name}{model.badge ? <Badge variant="outline" shape="tag">{model.badge}</Badge> : null}</span>
                {model.description ? <span className="li-option-description">{model.description}</span> : null}
              </span>
              {model.value === selected ? <CheckIcon className="li-option-check" /> : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
