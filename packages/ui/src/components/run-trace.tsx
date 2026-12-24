'use client'

import { useState, type CSSProperties } from 'react'
import { StepMark, type StepState } from '../ai.js'
import { cx } from '../cx.js'

export interface TraceSpan {
  id: string
  name: string
  /** @default 'step' */
  kind?: 'agent' | 'model' | 'tool' | 'step'
  /** Start, in milliseconds from the beginning of the run. */
  start: number
  /** Length in milliseconds. */
  duration: number
  /** How deep it sits under the spans above it. */
  depth?: number
  /** @default 'done' */
  state?: StepState
}

export interface RunTraceProps {
  /** Names the run: "Weekly report, run 214". */
  label: string
  spans: TraceSpan[]
  /** Id of the selected span. */
  value?: string
  onSelect?: (id: string) => void
  className?: string
}

const time = (ms: number) => (ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`)
const kinds = { agent: 'Agent', model: 'Model', tool: 'Tool', step: 'Step' }

/** Everything that happened in an agent run, on one time axis. Shows what was slow, what ran together and what failed. */
export function RunTrace({ label, spans, value, onSelect, className }: RunTraceProps) {
  const [internal, setInternal] = useState<string>()
  const current = value ?? internal
  const total = Math.max(1, ...spans.map((span) => span.start + span.duration))
  return (
    <section aria-label={label} className={cx('li-panel li-trace', className)}>
      <div className="li-trace-head"><span className="li-strong">{label}</span><span className="li-note li-end">{time(total)}</span></div>
      <ul className="li-plain-list">
        {spans.map((span) => (
          <li key={span.id}>
            <button type="button" className="li-trace-row" aria-pressed={current === span.id} data-kind={span.kind ?? 'step'} data-state={span.state ?? 'done'} onClick={() => { setInternal(span.id); onSelect?.(span.id) }}>
              <span className="li-trace-name" style={{ '--li-depth': span.depth ?? 0 } as CSSProperties}><StepMark state={span.state ?? 'done'} /><span className="li-truncate">{span.name}</span><span className="li-note li-trace-kind">{kinds[span.kind ?? 'step']}</span></span>
              <span className="li-trace-track" aria-hidden="true"><i style={{ left: `${(span.start / total) * 100}%`, width: `${Math.max(0.75, (span.duration / total) * 100)}%` }} /></span>
              <span className="li-trace-time">{time(span.duration)}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
