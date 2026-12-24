import type { HTMLAttributes } from 'react'
import { cx } from '../cx.js'
import type { SeriesColor } from './legend-list.js'

export interface ContextPart {
  label: string
  tokens: number
  color: SeriesColor
}

export interface ContextMeterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** @default 'Context' */
  label?: string
  /** What fills it. Leave out to pass only `used`. */
  parts?: ContextPart[]
  /** Tokens used, when there are no parts. */
  used?: number
  /** How many tokens fit. */
  limit: number
  /** `ring` is a small dial for a prompt box; `bar` shows what takes the room. @default 'bar' */
  variant?: 'bar' | 'ring'
}

const short = (tokens: number) => (tokens >= 1_000_000 ? `${+(tokens / 1_000_000).toFixed(1)}M` : tokens >= 1000 ? `${Math.round(tokens / 1000)}K` : String(tokens))

/** How much of the model's memory for this conversation is used, and by what. Warns in words before it runs out. */
export function ContextMeter({ label = 'Context', parts = [], used, limit, variant = 'bar', className, ...props }: ContextMeterProps) {
  const total = used ?? parts.reduce((sum, part) => sum + part.tokens, 0)
  const percent = Math.min(100, Math.round((total / limit) * 100))
  const level = percent >= 95 ? 'full' : percent >= 80 ? 'high' : 'ok'
  const text = `${short(total)} of ${short(limit)} tokens`
  const meter = { role: 'meter', 'aria-label': label, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': percent, 'aria-valuetext': `${percent}%, ${text}` } as const
  if (variant === 'ring') {
    return (
      <div className={cx('li-context-ring', className)} data-level={level} {...props}>
        <svg {...meter} width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" /><circle cx="10" cy="10" r="8" pathLength={100} strokeDasharray={`${percent} 100`} transform="rotate(-90 10 10)" /></svg>
        <span aria-hidden="true">{percent}%</span>
      </div>
    )
  }
  return (
    <div className={cx('li-context', className)} data-level={level} {...props}>
      <div className="li-row"><span className="li-strong">{label}</span><span className="li-note li-end">{text}</span></div>
      <div className="li-context-track" {...meter}>{parts.length ? parts.map((part) => <i key={part.label} data-color={part.color} style={{ width: `${(part.tokens / limit) * 100}%` }} />) : <i data-color="blue" style={{ width: `${percent}%` }} />}</div>
      {parts.length ? <ul className="li-plain-list li-context-legend">{parts.map((part) => <li key={part.label}><i data-color={part.color} aria-hidden="true" />{part.label}<span className="li-note">{short(part.tokens)}</span></li>)}</ul> : null}
      {level === 'ok' ? null : <p className="li-context-warning">{level === 'full' ? 'Full. Start a new chat or older messages will be summarised.' : 'Nearly full. Older messages may be summarised soon.'}</p>}
    </div>
  )
}
