'use client'

import { useState } from 'react'
import { AgentMark, StepMark, type AgentTone, type StepState } from '../ai.js'
import { cx } from '../cx.js'

export interface FlowNode {
  id: string
  title: string
  /** What it does, in a few words. */
  detail?: string
  /** @default 'agent' */
  kind?: 'agent' | 'human'
  tone?: AgentTone
  state?: StepState
}

export interface AgentFlowProps {
  /** Names the flow: "Refund flow". */
  label: string
  /** Stages in order. Nodes in the same stage run at the same time. */
  stages: FlowNode[][]
  value?: string
  onSelect?: (id: string) => void
  className?: string
}

/** How several agents and people pass work along. Stages run in order; nodes in one stage run together. */
export function AgentFlow({ label, stages, value, onSelect, className }: AgentFlowProps) {
  const [internal, setInternal] = useState<string>()
  const current = value ?? internal
  return (
    <div role="region" aria-label={label} tabIndex={0} className={cx('li-flow', className)}>
      <ol className="li-plain-list">
        {stages.map((stage, index) => (
          <li key={index} aria-label={`Stage ${index + 1}${stage.length > 1 ? `, ${stage.length} at once` : ''}`} data-parallel={stage.length > 1 || undefined}>
            {stage.map((node) => (
              <button key={node.id} type="button" className="li-flow-node" aria-pressed={current === node.id} data-state={node.state ?? 'pending'} onClick={() => { setInternal(node.id); onSelect?.(node.id) }}>
                <AgentMark size="sm" kind={node.kind ?? 'agent'} tone={node.tone ?? 'ink'} />
                <span className="li-stack-xs li-grow"><span className="li-strong li-truncate">{node.title}</span>{node.detail ? <span className="li-note li-truncate">{node.detail}</span> : null}</span>
                <StepMark state={node.state ?? 'pending'} />
              </button>
            ))}
          </li>
        ))}
      </ol>
    </div>
  )
}
