'use client'

import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { describedBy } from '../field.js'
import { ArrowUpIcon, StopIcon } from '../icons.js'

export interface PromptInputProps {
  /**
   * Accessible name of the field.
   * @default 'Message'
   */
  label?: string
  /** An example of what to ask, not an instruction. */
  placeholder?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Called with the trimmed text on Enter or Send. The field clears itself when uncontrolled. */
  onSubmit?: (text: string) => void
  /** Called when Stop is pressed while a reply streams in. */
  onStop?: () => void
  /**
   * `streaming` turns Send into Stop, and the next message can still be typed.
   * @default 'ready'
   */
  status?: 'ready' | 'streaming' | 'disabled'
  /** `Attachment` items shown above the text. */
  attachments?: ReactNode
  /** Controls on the left of the bar, such as attach, tools and `ModelPicker`. */
  tools?: ReactNode
  /** Controls beside Send, such as `VoiceInput`. */
  actions?: ReactNode
  /** One line under the field, such as a reminder to check answers. */
  hint?: ReactNode
  /** Why the message could not be sent. Replaces the hint. */
  error?: ReactNode
  className?: string
}

/** The box people write to an AI in. Grows with the text, sends on Enter and turns Send into Stop while a reply streams. */
export function PromptInput({
  label = 'Message', placeholder, value, defaultValue = '', onValueChange, onSubmit, onStop, status = 'ready', attachments, tools, actions, hint, error, className,
}: PromptInputProps) {
  const id = useId()
  const ref = useRef<HTMLTextAreaElement>(null)
  const [internal, setInternal] = useState(defaultValue)
  const text = value ?? internal
  const disabled = status === 'disabled'
  const streaming = status === 'streaming'

  const change = (next: string) => {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }
  const send = () => {
    if (disabled || streaming || !text.trim()) return
    onSubmit?.(text.trim())
    if (value === undefined) setInternal('')
  }

  // Grows with the text; the stylesheet caps the height, after which it scrolls
  useLayoutEffect(() => {
    const field = ref.current
    if (!field) return
    field.style.height = 'auto'
    field.style.height = `${field.scrollHeight}px`
  }, [text])

  return (
    <form
      className={cx('li-prompt', className)}
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
    >
      <div className="li-prompt-box" data-disabled={disabled || undefined} data-invalid={error ? '' : undefined}>
        {attachments ? <div className="li-prompt-attachments">{attachments}</div> : null}
        <textarea
          ref={ref}
          rows={1}
          aria-label={label}
          aria-describedby={describedBy(error ? `${id}-error` : hint ? `${id}-hint` : undefined)}
          aria-invalid={error ? true : undefined}
          placeholder={placeholder}
          value={text}
          disabled={disabled}
          onChange={(event) => change(event.target.value)}
          onKeyDown={(event) => {
            // Enter also confirms a word in Japanese, Chinese and Korean input, which must not send
            if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return
            event.preventDefault()
            send()
          }}
        />
        <div className="li-prompt-bar">
          <div className="li-prompt-tools">{tools}</div>
          {actions}
          {streaming ? (
            <button type="button" className="li-prompt-send" aria-label="Stop reply" onClick={onStop}><StopIcon size={16} /></button>
          ) : (
            <button type="submit" className="li-prompt-send" aria-label="Send" disabled={disabled || !text.trim()}><ArrowUpIcon size={18} strokeWidth={2} /></button>
          )}
        </div>
      </div>
      {error ? <p id={`${id}-error`} role="alert" className="li-prompt-hint" data-error="">{error}</p> : hint ? <p id={`${id}-hint`} className="li-prompt-hint">{hint}</p> : null}
    </form>
  )
}
