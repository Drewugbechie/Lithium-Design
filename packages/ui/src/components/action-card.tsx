import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { InfoIcon, WarningIcon } from '../icons.js'
import { Card, CardHeader, IconTile, type IconTileProps } from './card.js'

export interface ActionCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Names the metric. Rendered as a heading. */
  title: ReactNode
  /** A 16 px glyph for the icon tile. */
  icon: ReactNode
  /**
   * Icon tile colour.
   * @default 'blue'
   */
  tone?: Exclude<IconTileProps['tone'], 'neutral'>
  /** The number, already formatted: "$14.00", "07". */
  value: ReactNode
  /** Optional unit after the number, such as "assets". */
  unit?: ReactNode
  /** One line on why the number matters. */
  context?: ReactNode
  /**
   * `warning` tints the context line and swaps its icon, for numbers that need attention.
   * @default 'neutral'
   */
  contextTone?: 'neutral' | 'warning'
  /** One Button, bottom right, that names the action. Use the ink variant for money actions. */
  action: ReactNode
  /**
   * Shows skeletons in place of the value, context and action.
   * @default false
   */
  loading?: boolean
  /**
   * Heading level of the title.
   * @default 3
   */
  headingLevel?: 2 | 3 | 4
}

/** A metric with its one next step: balance and Add funds, a queue and Open queue. Put a row of them in a Tray. */
export function ActionCard({ title, icon, tone = 'blue', value, unit, context, contextTone = 'neutral', action, loading = false, headingLevel = 3, className, ...props }: ActionCardProps) {
  return (
    <Card className={cx('li-action-card', className)} {...props}>
      <CardHeader level={headingLevel} title={title} icon={<IconTile tone={tone}>{icon}</IconTile>} />
      <div className="li-action-card-body" aria-busy={loading || undefined}>
        {loading ? (
          <>
            <span className="li-action-card-skeleton">
              <span />
              <span />
            </span>
            <span className="li-action-card-skeleton-button" />
          </>
        ) : (
          <>
            <div className="li-action-card-copy">
              <span className="li-action-card-value">
                {value}
                {unit ? <span className="li-action-card-unit">{unit}</span> : null}
              </span>
              {context ? (
                <span className="li-action-card-context" data-tone={contextTone}>
                  {contextTone === 'warning' ? <WarningIcon size={14} /> : <InfoIcon size={14} />}
                  {context}
                </span>
              ) : null}
            </div>
            <div className="li-action-card-action">{action}</div>
          </>
        )}
      </div>
    </Card>
  )
}
