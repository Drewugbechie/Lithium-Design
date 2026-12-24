'use client'

import { useId, type ReactNode } from 'react'
import { AgentMark, type AgentState } from '../ai.js'
import { cx } from '../cx.js'
import { CloseIcon, EditIcon } from '../icons.js'
import { AgentStatus } from './agent-status.js'
import { IconButton } from './icon-button.js'

export interface AssistantPanelProps {
  /** The assistant's name. */
  title: string
  /** What it can see right now: "Using this page". */
  context?: string
  /** Shows a status chip when the assistant is doing something. */
  state?: AgentState
  onNewChat?: () => void
  onClose?: () => void
  /** The conversation: `ChatThread`, or `PromptSuggestions` when it is empty. */
  children: ReactNode
  /** The `PromptInput`. It stays at the foot. */
  footer: ReactNode
  /** @default 560 */
  height?: number | string
  className?: string
}

/** A copilot beside the work: who is helping, what it can see, the conversation and the prompt box. */
export function AssistantPanel({ title, context, state = 'idle', onNewChat, onClose, children, footer, height = 560, className }: AssistantPanelProps) {
  const id = useId()
  return (
    <section aria-labelledby={id} className={cx('li-assistant', className)} style={{ height }}>
      <header>
        <AgentMark size="sm" />
        <span className="li-grow"><span id={id} className="li-strong li-truncate">{title}</span>{context ? <span className="li-note li-truncate">{context}</span> : null}</span>
        {state === 'idle' ? null : <AgentStatus state={state} size="xs" />}
        <IconButton size="sm" variant="ghost" aria-label="New chat" icon={<EditIcon />} onClick={onNewChat} />
        <IconButton size="sm" variant="ghost" aria-label={`Close ${title}`} icon={<CloseIcon />} onClick={onClose} />
      </header>
      <div className="li-assistant-body">{children}</div>
      <footer>{footer}</footer>
    </section>
  )
}
