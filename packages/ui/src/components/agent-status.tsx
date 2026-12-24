import type { HTMLAttributes, ReactNode } from 'react'
import type { AgentState } from '../ai.js'
import { ClockIcon, PauseIcon } from '../icons.js'
import { StatusChip, type Status } from './status-chip.js'

export interface AgentStatusProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** What the agent is doing. `waiting` means it needs a person. */
  state: AgentState
  /**
   * 20 px in tables and headers, 24 px in cards, 36 px on its own.
   * @default 'sm'
   */
  size?: 'xs' | 'sm' | 'md'
  /** Replaces the default words, such as "Waiting for approval". */
  children?: ReactNode
}

const states: Record<AgentState, { status: Status; text: string; busy?: boolean }> = {
  idle: { status: 'unknown', text: 'Ready' },
  thinking: { status: 'info', text: 'Thinking', busy: true },
  working: { status: 'info', text: 'Working', busy: true },
  waiting: { status: 'warning', text: 'Needs you' },
  paused: { status: 'unknown', text: 'Paused' },
  done: { status: 'success', text: 'Done' },
  failed: { status: 'danger', text: 'Failed' },
}

/** One agreed set of words and colours for what an agent is doing, so every screen says it the same way. */
export function AgentStatus({ state, size = 'sm', children, ...props }: AgentStatusProps) {
  const { status, text, busy = false } = states[state]
  const Glyph = state === 'idle' ? ClockIcon : state === 'paused' ? PauseIcon : null
  const icon = Glyph ? <Glyph size={size === 'xs' ? 12 : size === 'sm' ? 14 : 18} /> : undefined
  return <StatusChip status={status} size={size} busy={busy} icon={icon} appearance="soft" {...props}>{children ?? text}</StatusChip>
}
