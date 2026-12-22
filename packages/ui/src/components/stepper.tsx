import { cx } from '../cx.js'
import { CheckIcon, WarningIcon } from '../icons.js'

export interface StepperStep {
  label: string
  /** Marks a step that needs fixing. */
  error?: boolean
}

export interface StepperProps {
  /** Three to six steps. */
  steps: StepperStep[]
  /** Index of the current step, starting at 0. */
  current: number
  /** Lets people go back to a done step. Upcoming steps are never clickable. */
  onStepClick?: (index: number) => void
  /**
   * `horizontal` turns vertical by itself when its container is under 640 px. `vertical` stays vertical at any width.
   * @default 'horizontal'
   */
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

const statusText = { done: 'Done', current: 'In progress', upcoming: 'Not started', error: 'Needs attention' }

/** Numbered steps with done, current and upcoming states. An ordered list with aria-current="step". */
export function Stepper({ steps, current, onStepClick, orientation = 'horizontal', className }: StepperProps) {
  return (
    <ol className={cx('li-stepper', className)} data-orientation={orientation}>
      {steps.map((step, index) => {
        const state = step.error ? 'error' : index < current ? 'done' : index === current ? 'current' : 'upcoming'
        const dot = <span className="li-step-dot" aria-hidden="true">{state === 'done' ? <CheckIcon size={14} /> : state === 'error' ? <WarningIcon size={14} /> : index + 1}</span>
        const text = (
          <span className="li-step-text">
            <span className="li-step-label">{step.label}</span>
            <span className="li-step-status">{statusText[state]}</span>
          </span>
        )
        return (
          <li key={step.label} className="li-step" data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
            {state === 'done' && onStepClick ? (
              <button type="button" className="li-step-head" onClick={() => onStepClick(index)}>
                {dot}{text}
              </button>
            ) : <span className="li-step-head">{dot}{text}</span>}
          </li>
        )
      })}
    </ol>
  )
}
