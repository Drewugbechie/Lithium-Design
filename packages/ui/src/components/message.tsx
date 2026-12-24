import type { HTMLAttributes, ReactNode } from 'react'
import { AgentMark, type AgentTone } from '../ai.js'
import { cx } from '../cx.js'
import { ErrorIcon } from '../icons.js'

export interface MessageProps extends HTMLAttributes<HTMLElement> {
  /** Who wrote it. People get a bubble on the right; the AI writes on the page. `system` is a quiet centred note. */
  from: 'user' | 'assistant' | 'system'
  /** The writer's name. Read out for everyone, and shown for the AI. */
  author?: string
  /** Replaces the AI's mark, such as an `Avatar`. */
  avatar?: ReactNode
  /** Colour of the AI's mark, to tell several agents apart. */
  tone?: AgentTone
  /** When it was sent, already formatted. */
  time?: string
  /**
   * `streaming` adds a caret, `stopped` says the person ended it, `error` says it failed.
   * @default 'done'
   */
  status?: 'done' | 'streaming' | 'stopped' | 'error'
  /** What went wrong, shown with `status="error"`. */
  errorText?: ReactNode
  /** What the message carries, such as `Attachment` or `ToolCall`, above the text. */
  before?: ReactNode
  /** `MessageActions`, `SourceList` or anything that follows the text. */
  actions?: ReactNode
}

/** One turn in a conversation with an AI. Styles plain HTML inside it, so rendered markdown needs no classes. */
export function Message({ from, author, avatar, tone = 'ink', time, status = 'done', errorText, before, actions, children, className, ...props }: MessageProps) {
  const name = author ?? (from === 'user' ? 'You' : from === 'assistant' ? 'Assistant' : 'Note')
  if (from === 'system') return <p className={cx('li-message-note', className)} {...props}>{children}</p>
  return (
    <article className={cx('li-message', className)} data-from={from} data-status={status} aria-label={`${name}${time ? `, ${time}` : ''}`} aria-busy={status === 'streaming' || undefined} {...props}>
      {from === 'assistant' ? avatar ?? <AgentMark tone={tone} size="sm" /> : null}
      <div className="li-message-main">
        {from === 'assistant' ? <p className="li-message-meta"><span>{name}</span>{time ? <time>{time}</time> : null}</p> : null}
        {before}
        {children ? <div className="li-message-body li-prose">{children}</div> : null}
        {status === 'stopped' ? <p className="li-note">You stopped this reply.</p> : null}
        {status === 'error' ? <p className="li-message-error" role="alert"><ErrorIcon size={16} />{errorText ?? 'The reply did not finish. Try again.'}</p> : null}
        {actions}
      </div>
    </article>
  )
}
