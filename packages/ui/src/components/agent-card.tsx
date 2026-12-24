import type { HTMLAttributes, ReactNode } from 'react'
import { AgentMark, type AgentState, type AgentTone } from '../ai.js'
import { cx } from '../cx.js'
import { AgentStatus } from './agent-status.js'

export interface AgentCardProps extends HTMLAttributes<HTMLElement> {
  name: string
  /** What it is for, in one sentence. */
  description?: string
  /** @default 'idle' */
  state?: AgentState
  /** What it is doing or did last: "Reading 12 invoices". */
  activity?: string
  /** @default 'ink' */
  tone?: AgentTone
  /** Two or three facts, such as runs this week. */
  stats?: { label: string; value: string }[]
  /** Buttons at the foot. */
  actions?: ReactNode
  /** A control in the corner, such as a `Menu`. */
  menu?: ReactNode
}

/** An agent as something you can hire, watch and stop: its job, its state, what it is doing and what you can do about it. */
export function AgentCard({ name, description, state = 'idle', activity, tone = 'ink', stats = [], actions, menu, className, ...props }: AgentCardProps) {
  return (
    <article aria-label={name} className={cx('li-panel li-agent-card', className)} {...props}>
      <div className="li-row li-agent-card-top"><AgentMark tone={tone} size="lg" kind="agent" /><span className="li-end li-row"><AgentStatus state={state} />{menu}</span></div>
      <div className="li-stack-xs"><h3 className="li-strong li-agent-card-name">{name}</h3>{description ? <p className="li-copy">{description}</p> : null}</div>
      {activity ? <p className="li-agent-card-activity" role="status">{activity}</p> : null}
      {stats.length ? <dl className="li-agent-card-stats">{stats.map((stat) => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl> : null}
      {actions ? <div className="li-row li-wrap">{actions}</div> : null}
    </article>
  )
}
