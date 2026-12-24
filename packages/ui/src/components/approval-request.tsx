'use client'

import { useId, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { CheckIcon, CloseIcon, ShieldIcon } from '../icons.js'
import { Button } from './button.js'
import { Checkbox } from './checkbox.js'

export interface ApprovalRequestProps {
  /** The action as a question: "Send this email to 48 customers?" */
  title: string
  /** Why the agent wants to, and what happens next. */
  description?: ReactNode
  /** The exact facts being approved: who, how much, where. */
  details?: { label: string; value: ReactNode }[]
  /**
   * `high` is for things that cost money, reach people or cannot be undone. It turns the approve button red.
   * @default 'normal'
   */
  risk?: 'normal' | 'high'
  /** @default 'pending' */
  status?: 'pending' | 'approved' | 'denied' | 'expired'
  /**
   * Name the action: "Send email", not "OK".
   * @default 'Approve'
   */
  approveLabel?: string
  /** @default 'Deny' */
  denyLabel?: string
  /** Offers to skip this question next time: "Always allow reading files". Not shown for high risk. */
  rememberLabel?: string
  onApprove?: (remember: boolean) => void
  onDeny?: () => void
  /** The full content being approved, such as the email or a `DiffView`. */
  children?: ReactNode
  className?: string
}

const answers = { approved: 'You approved this', denied: 'You denied this', expired: 'This request timed out. Nothing was done.' }

/** Stops an agent before it does something that matters and asks a person. Shows exactly what will happen, then records the answer. */
export function ApprovalRequest({ title, description, details = [], risk = 'normal', status = 'pending', approveLabel = 'Approve', denyLabel = 'Deny', rememberLabel, onApprove, onDeny, children, className }: ApprovalRequestProps) {
  const id = useId()
  const [remember, setRemember] = useState(false)
  return (
    <section aria-labelledby={id} className={cx('li-panel li-approval', className)} data-risk={risk} data-status={status}>
      <div className="li-approval-head">
        <span className="li-approval-icon" aria-hidden="true"><ShieldIcon size={18} /></span>
        <div className="li-stack-xs"><h3 id={id} className="li-strong">{title}</h3>{description ? <p className="li-copy">{description}</p> : null}</div>
      </div>
      {details.length ? <dl className="li-facts">{details.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}</dl> : null}
      {children}
      {status === 'pending' ? (
        <div className="li-approval-foot">
          {rememberLabel && risk === 'normal' ? <Checkbox label={rememberLabel} checked={remember} onChange={(event) => setRemember(event.target.checked)} /> : null}
          <span className="li-row li-end"><Button variant="secondary" onClick={onDeny}>{denyLabel}</Button><Button variant={risk === 'high' ? 'danger' : 'primary'} onClick={() => onApprove?.(remember)}>{approveLabel}</Button></span>
        </div>
      ) : <p className="li-approval-answer" role="status">{status === 'approved' ? <CheckIcon /> : <CloseIcon />}{answers[status]}</p>}
    </section>
  )
}
