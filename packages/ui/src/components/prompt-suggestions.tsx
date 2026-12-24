'use client'

import { useId, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { ArrowRightIcon } from '../icons.js'

export interface PromptSuggestion {
  /** What will happen, starting with a verb: "Summarise this week". */
  title: string
  /** The specifics, or the full prompt. */
  detail?: string
  icon?: ReactNode
  /** The text to send. Defaults to the title. */
  prompt?: string
}

export interface PromptSuggestionsProps {
  /** @default 'Try asking' */
  label?: string
  /** Three to six. They should show the range of what the AI can do. */
  suggestions: PromptSuggestion[]
  onSelect?: (prompt: string) => void
  /**
   * `cards` for an empty conversation, `list` for follow-ups under a reply.
   * @default 'cards'
   */
  layout?: 'cards' | 'list'
  className?: string
}

/** Ready-made prompts that show what the AI can do, so nobody starts from an empty box. */
export function PromptSuggestions({ label = 'Try asking', suggestions, onSelect, layout = 'cards', className }: PromptSuggestionsProps) {
  const id = useId()
  return (
    <div role="group" aria-labelledby={id} className={cx('li-prompts', className)} data-layout={layout}>
      <p id={id} className="li-note">{label}</p>
      <div className="li-prompts-items">
        {suggestions.map((item) => (
          <button key={item.title} type="button" onClick={() => onSelect?.(item.prompt ?? item.title)}>
            {item.icon ? <span className="li-prompts-icon" aria-hidden="true">{item.icon}</span> : null}
            <span className="li-prompts-text"><span className="li-strong">{item.title}</span>{item.detail ? <span className="li-note">{item.detail}</span> : null}</span>
            {layout === 'list' ? <ArrowRightIcon size={14} /> : null}
          </button>
        ))}
      </div>
    </div>
  )
}
