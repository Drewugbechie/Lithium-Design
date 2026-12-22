import { useId, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { Skeleton } from './skeleton.js'
import { SparkleIcon } from '../icons.js'

export interface GaugeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Score from 0 to 100. */
  value: number
  /**
   * `arc` is a gradient arc with a knob. `ticks` fills 36 ticks.
   * @default 'arc'
   */
  variant?: 'arc' | 'ticks'
  /** What the score is based on: "from 374 projects". */
  caption?: ReactNode
  /** One sentence of insight under the gauge. */
  insight?: { title: string; text: ReactNode }
  /** Shows a placeholder in the component's shape while data loads. */
  loading?: boolean
}

const TICKS = 36

/** A half-circle score from 0 to 100. The score and scale are text; the arc is decorative. */
export function Gauge({ value, variant = 'arc', caption, insight, loading = false, className, ...props }: GaugeProps) {
  const id = useId()
  const score = Math.round(Math.min(100, Math.max(0, value)))
  const length = Math.PI * 100
  const angle = Math.PI * (1 - score / 100)
  const filled = Math.round((score / 100) * TICKS)
  if (loading) {
    return (
      <div className={cx('li-gauge', className)} data-variant={variant} aria-busy="true" {...props}>
        <span className="li-gauge-loading" aria-hidden="true"><Skeleton shape="block" className="li-gauge-loading-dial" /><Skeleton width="36%" /></span>
      </div>
    )
  }
  return (
    <div className={cx('li-gauge', className)} data-variant={variant} {...props}>
      <div className="li-gauge-dial">
        <div className="li-gauge-arc">
          <svg viewBox="0 -6 260 150" aria-hidden="true" focusable="false">
            {variant === 'arc' ? (
              <>
                <defs>
                  <linearGradient id={`${id}-g`} x1="0" x2="1">
                    <stop offset="0" className="li-gauge-stop-start" />
                    <stop offset="1" className="li-gauge-stop-end" />
                  </linearGradient>
                </defs>
                <path className="li-gauge-track" d="M30 130 A100 100 0 0 1 230 130" />
                {score > 0 ? <path d="M30 130 A100 100 0 0 1 230 130" fill="none" stroke={`url(#${id}-g)`} strokeWidth={14} strokeLinecap="round" strokeDasharray={`${(length * score) / 100} 400`} /> : null}
                <circle className="li-gauge-knob" cx={130 + 100 * Math.cos(angle)} cy={130 - 100 * Math.sin(angle)} r={9} />
              </>
            ) : (
              Array.from({ length: TICKS }, (_, i) => {
                const a = Math.PI * (1 - i / (TICKS - 1))
                return <line key={i} className="li-gauge-tick" data-filled={i < filled || undefined} x1={130 + 98 * Math.cos(a)} y1={130 - 98 * Math.sin(a)} x2={130 + 122 * Math.cos(a)} y2={130 - 122 * Math.sin(a)} />
              })
            )}
          </svg>
          <div className="li-gauge-center">
            <span className="li-gauge-score">
              {score}
              <span className="li-gauge-max">
                <span className="li-visually-hidden"> out of </span>
                <span aria-hidden="true">/</span>100
              </span>
            </span>
            {caption ? <span className="li-gauge-caption">{caption}</span> : null}
          </div>
        </div>
        <div className="li-gauge-scale" aria-hidden="true">
          <span>0</span>
          <span>100</span>
        </div>
      </div>
      {insight ? (
        <div className="li-gauge-insight">
          <span className="li-gauge-insight-icon" aria-hidden="true">
            <SparkleIcon size={18} />
          </span>
          <span className="li-gauge-insight-copy">
            <span className="li-gauge-insight-title">{insight.title}</span>
            <span className="li-gauge-insight-text">{insight.text}</span>
          </span>
        </div>
      ) : null}
    </div>
  )
}
