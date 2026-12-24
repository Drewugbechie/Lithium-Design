import type { ReactNode } from 'react'
import { defaultFormat } from '../format.js'
import { cx } from '../cx.js'

export interface UsageCardProps {
  /** @default 'Usage' */
  title?: string
  /** "Resets on 1 January". */
  period?: string
  items: { label: string; used: number; limit: number; unit?: string }[]
  /** What it has cost so far: "$18.40". */
  cost?: string
  /** A button, such as Upgrade or Set a limit. */
  action?: ReactNode
  formatValue?: (value: number) => string
  className?: string
}

/** How much of a plan has been used, and what it costs. Warns in words before anything stops working. */
export function UsageCard({ title = 'Usage', period, items, cost, action, formatValue = defaultFormat, className }: UsageCardProps) {
  return (
    <section aria-label={title} className={cx('li-panel li-usage', className)}>
      <div className="li-row li-wrap"><span className="li-stack-xs"><span className="li-strong">{title}</span>{period ? <span className="li-note">{period}</span> : null}</span>{cost ? <span className="li-usage-cost li-end">{cost}</span> : null}</div>
      {items.map((item) => {
        const percent = Math.min(100, Math.round((item.used / item.limit) * 100))
        const level = percent >= 100 ? 'full' : percent >= 80 ? 'high' : 'ok'
        const text = `${formatValue(item.used)} of ${formatValue(item.limit)}${item.unit ? ` ${item.unit}` : ''}`
        return (
          <div key={item.label} className="li-context" data-level={level}>
            <div className="li-row"><span>{item.label}</span><span className="li-note li-end">{text}</span></div>
            <div className="li-context-track" role="meter" aria-label={item.label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-valuetext={`${percent}%, ${text}`}><i data-color="blue" style={{ width: `${percent}%` }} /></div>
            {level === 'ok' ? null : <p className="li-context-warning">{level === 'full' ? 'Limit reached' : `${100 - percent}% left`}</p>}
          </div>
        )
      })}
      {action ? <div className="li-row">{action}</div> : null}
    </section>
  )
}
