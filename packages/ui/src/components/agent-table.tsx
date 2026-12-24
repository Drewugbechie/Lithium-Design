import type { ReactNode } from 'react'
import { AgentMark, type AgentState, type AgentTone } from '../ai.js'
import { cx } from '../cx.js'
import { AgentStatus } from './agent-status.js'

export interface AgentRun {
  id: string
  /** The job, as the person asked for it. */
  task: string
  agent: string
  tone?: AgentTone
  state: AgentState
  /** What is happening now, or the result. */
  detail?: string
  /** "2 min ago" or "4 min so far". */
  time: string
  /** Cost or tokens: "$0.12". */
  cost?: string
  /** A button for this run, such as Review. */
  action?: ReactNode
}

export interface AgentTableProps {
  /** @default 'Agent runs' */
  label?: string
  /** Put the runs that need a person first. */
  runs: AgentRun[]
  className?: string
}

/** Many agents working at once, in one list. Runs that need a person stand out; on a phone each run becomes a card. */
export function AgentTable({ label = 'Agent runs', runs, className }: AgentTableProps) {
  const waiting = runs.filter((run) => run.state === 'waiting').length
  return (
    <section aria-label={label} className={cx('li-panel li-runs', className)}>
      <p className="li-row li-runs-head"><span className="li-strong">{label}</span><span className="li-note li-end" role="status">{waiting ? `${waiting} ${waiting === 1 ? 'needs' : 'need'} you` : 'None need you'}</span></p>
      <ul className="li-plain-list">
        {runs.map((run) => (
          <li key={run.id} data-state={run.state}>
            <AgentMark size="md" kind="agent" tone={run.tone ?? 'ink'} />
            <span className="li-stack-xs li-grow"><span className="li-strong li-truncate">{run.task}</span><span className="li-note li-truncate">{run.agent}{run.detail ? ` · ${run.detail}` : ''}</span></span>
            <span className="li-runs-end"><AgentStatus state={run.state} size="xs" /><span className="li-note">{run.time}{run.cost ? ` · ${run.cost}` : ''}</span></span>
            {run.action}
          </li>
        ))}
      </ul>
    </section>
  )
}
