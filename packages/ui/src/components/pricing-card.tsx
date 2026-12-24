import type { ReactNode } from 'react'
import { cx } from '../cx.js'
import { CheckIcon } from '../icons.js'
import { Badge } from './badge.js'

export interface PricingCardProps {
  name: string
  /** Who it suits, in one line. */
  description?: string
  /** "£24", or "Free". */
  price: string
  /** "per person, per month". */
  period?: string
  features: string[]
  /** The button to choose it. */
  action: ReactNode
  /** Marks the plan most people should pick. One per set. */
  recommended?: boolean
  className?: string
}

/** One plan: who it is for, what it costs and what you get. */
export function PricingCard({ name, description, price, period, features, action, recommended = false, className }: PricingCardProps) {
  return (
    <article aria-label={name} className={cx('li-panel li-pricing', className)} data-recommended={recommended || undefined}>
      <div className="li-stack-xs"><p className="li-row"><span className="li-strong">{name}</span>{recommended ? <Badge shape="tag">Recommended</Badge> : null}</p>{description ? <p className="li-copy">{description}</p> : null}</div>
      <p className="li-pricing-price"><span>{price}</span>{period ? <span className="li-note">{period}</span> : null}</p>
      {action}
      <ul className="li-plain-list li-pricing-features">{features.map((feature) => <li key={feature}><CheckIcon />{feature}</li>)}</ul>
    </article>
  )
}
