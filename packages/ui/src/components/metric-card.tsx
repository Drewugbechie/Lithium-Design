import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { Card, CardHeader, IconTile } from './card.js'
import { Delta, type DeltaProps } from './delta.js'

export interface MetricCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Names the metric. Rendered as a heading. */
  title: ReactNode
  /** A 16 px glyph for the neutral icon tile. */
  icon?: ReactNode
  /** The one big number, already formatted. Leave it out to show the empty state. */
  value?: ReactNode
  /** The change, shown under the number. Set lowerIsBetter for costs. */
  change?: Omit<DeltaProps, 'comparison'>
  /** What the change is measured against: "vs $14,850". */
  comparison?: string
  /**
   * Shown when there is no value yet.
   * @default 'No data in this period yet'
   */
  emptyText?: string
  /**
   * Shows skeletons in place of the number and change.
   * @default false
   */
  loading?: boolean
  /**
   * Heading level of the title.
   * @default 3
   */
  headingLevel?: 2 | 3 | 4
}

/** A header strip, one big number and its change. Put four in a Tray. */
export function MetricCard({ title, icon, value, change, comparison, emptyText = 'No data in this period yet', loading = false, headingLevel = 3, className, ...props }: MetricCardProps) {
  const empty = value === undefined || value === null
  return (
    <Card className={cx('li-metric-card', className)} {...props}>
      <CardHeader level={headingLevel} title={title} icon={icon ? <IconTile>{icon}</IconTile> : undefined} />
      <div className="li-metric-card-body" aria-busy={loading || undefined}>
        {loading ? (
          <span className="li-metric-card-skeleton">
            <span />
            <span />
          </span>
        ) : empty ? (
          <>
            <span className="li-metric-card-value" data-empty="" aria-hidden="true">
              —
            </span>
            <span className="li-metric-card-empty">{emptyText}</span>
          </>
        ) : (
          <>
            <span className="li-metric-card-value">{value}</span>
            {change || comparison ? (
              <div className="li-metric-card-change">
                {change ? <Delta {...change} /> : <span />}
                {comparison ? <span className="li-metric-card-comparison">{comparison}</span> : null}
              </div>
            ) : null}
          </>
        )}
      </div>
    </Card>
  )
}
