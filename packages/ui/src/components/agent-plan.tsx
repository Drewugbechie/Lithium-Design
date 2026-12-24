'use client'

import { useId, useState, type ReactNode } from 'react'
import { StepMark, type StepState } from '../ai.js'
import { cx } from '../cx.js'
import { ChevronDownIcon } from '../icons.js'

export interface PlanStep {
  id: string
  title: string
  /** What came of it, or what is happening now. */
  detail?: ReactNode
  state: StepState
}

export interface AgentPlanProps {
  /** @default 'Plan' */
  title?: string
  steps: PlanStep[]
  /**
   * Lets people fold the list down to the count.
   * @default true
   */
  collapsible?: boolean
  /** @default true */
  defaultOpen?: boolean
  /** Buttons under a plan that has not started, such as Start and Edit plan. */
  actions?: ReactNode
  className?: string
}

/** The steps an agent will take, ticked off as it goes. Shown before it starts, so the plan can be changed while that is cheap. */
export function AgentPlan({ title = 'Plan', steps, collapsible = true, defaultOpen = true, actions, className }: AgentPlanProps) {
  const id = useId()
  const [open, setOpen] = useState(defaultOpen)
  const done = steps.filter((step) => step.state === 'done' || step.state === 'skipped').length
  const count = `${done} of ${steps.length} done`
  const shown = !collapsible || open
  return (
    <section aria-labelledby={id} className={cx('li-panel li-plan', className)}>
      <div className="li-plan-header">
        <span id={id} className="li-strong">{title}</span>
        <span className="li-note" role="status">{count}</span>
        {collapsible ? <button type="button" className="li-icon-button li-end" data-variant="ghost" data-size="sm" data-shape="square" aria-label={`${title} steps`} aria-expanded={open} aria-controls={`${id}-steps`} onClick={() => setOpen(!open)}><ChevronDownIcon className="li-chevron" /></button> : null}
      </div>
      <ol id={`${id}-steps`} hidden={!shown} className="li-plain-list li-plan-steps">
        {steps.map((step) => (
          <li key={step.id} data-state={step.state} aria-current={step.state === 'running' ? 'step' : undefined}>
            <StepMark state={step.state} />
            <span className="li-stack-xs"><span className="li-plan-title">{step.title}</span>{step.detail ? <span className="li-note">{step.detail}</span> : null}</span>
          </li>
        ))}
      </ol>
      {actions && shown ? <div className="li-row li-wrap li-plan-actions">{actions}</div> : null}
    </section>
  )
}
