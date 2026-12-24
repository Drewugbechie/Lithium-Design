import { defaultFormat } from '../format.js'
import { cx } from '../cx.js'

export interface FunnelChartProps {
  /** Names the funnel: "Sign-up funnel". */
  label: string
  /** In order, largest first. */
  steps: { label: string; value: number }[]
  formatValue?: (value: number) => string
  className?: string
}

/** How many people get through each step, and where they drop off. */
export function FunnelChart({ label, steps, formatValue = defaultFormat, className }: FunnelChartProps) {
  const first = steps[0]?.value || 1
  return (
    <ol aria-label={label} className={cx('li-plain-list li-funnel', className)}>
      {steps.map((step, index) => {
        const kept = index ? Math.round((step.value / (steps[index - 1]?.value || 1)) * 100) : null
        return <li key={step.label}><span className="li-row"><span>{step.label}</span><span className="li-end li-funnel-value">{formatValue(step.value)}</span></span><span className="li-funnel-track" aria-hidden="true"><i style={{ width: `${(step.value / first) * 100}%` }} /></span><span className="li-note">{kept === null ? 'Everyone who started' : `${kept}% continued, ${100 - kept}% left`}</span></li>
      })}
    </ol>
  )
}
