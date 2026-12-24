import { AlertIcon, BotIcon, CheckIcon, CloseIcon, MinusIcon, SparkleIcon, SpinnerGlyph, UsersIcon } from './icons.js'

/** Where an agent is in its work. Shared by every agent component. */
export type AgentState = 'idle' | 'thinking' | 'working' | 'waiting' | 'paused' | 'done' | 'failed'

/** Where one step, tool call or node is. */
export type StepState = 'pending' | 'running' | 'waiting' | 'done' | 'failed' | 'skipped'

export type AgentTone = 'ink' | 'blue' | 'teal' | 'orange' | 'purple' | 'pink'

export const stepText: Record<StepState, string> = {
  pending: 'Not started', running: 'Running', waiting: 'Waiting for you', done: 'Done', failed: 'Failed', skipped: 'Skipped',
}

/** A round marker for a step. The state is also given as text for screen readers. */
export function StepMark({ state }: { state: StepState }) {
  return (
    <span className="li-step-mark" data-state={state}>
      <span aria-hidden="true">
        {state === 'running' ? <SpinnerGlyph size={14} /> : state === 'done' ? <CheckIcon size={12} strokeWidth={2.5} /> : state === 'failed' ? <CloseIcon size={12} strokeWidth={2.5} /> : state === 'waiting' ? <AlertIcon size={12} strokeWidth={2.5} /> : state === 'skipped' ? <MinusIcon size={12} strokeWidth={2.5} /> : null}
      </span>
      <span className="li-visually-hidden">{stepText[state]}</span>
    </span>
  )
}

/** The square mark that stands for an AI, so it never looks like a person's round avatar. */
export function AgentMark({ tone = 'ink', size = 'md', kind = 'assistant' }: { tone?: AgentTone; size?: 'sm' | 'md' | 'lg'; kind?: 'assistant' | 'agent' | 'human' }) {
  const Glyph = kind === 'assistant' ? SparkleIcon : kind === 'human' ? UsersIcon : BotIcon
  return <span className="li-agent-mark" data-tone={tone} data-size={size} aria-hidden="true"><Glyph size={size === 'sm' ? 14 : size === 'lg' ? 22 : 18} /></span>
}
