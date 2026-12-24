import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { LinkIcon } from '../icons.js'
import { Button } from './button.js'
import { StatusChip } from './status-chip.js'

export interface ConnectorCardProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** The service or tool server. */
  name: string
  /** What the AI can do with it: "Read and draft emails". */
  description: string
  icon?: ReactNode
  /** @default 'available' */
  status?: 'available' | 'connected' | 'connecting' | 'error'
  /** What it may do, one phrase each. Shown once connected. */
  permissions?: string[]
  onConnect?: () => void
  /** Opens its settings, where access can be changed or removed. */
  onManage?: () => void
}

/** A service an AI can use, such as a mailbox or tool server, with what it may do there and whether it is connected. */
export function ConnectorCard({ name, description, icon, status = 'available', permissions = [], onConnect, onManage, className, ...props }: ConnectorCardProps) {
  return (
    <article aria-label={name} className={cx('li-panel li-connector', className)} {...props}>
      <span className="li-connector-icon" aria-hidden="true">{icon ?? <LinkIcon size={20} />}</span>
      <div className="li-stack-xs li-grow">
        <span className="li-row li-wrap"><span className="li-strong">{name}</span>{status === 'connected' ? <StatusChip status="success" size="xs" appearance="soft">Connected</StatusChip> : status === 'error' ? <StatusChip status="danger" size="xs" appearance="soft">Sign in again</StatusChip> : null}</span>
        <span className="li-copy">{description}</span>
        {status === 'connected' && permissions.length ? <ul className="li-plain-list li-connector-permissions">{permissions.map((item) => <li key={item}>{item}</li>)}</ul> : null}
      </div>
      {status === 'connected'
        ? <Button variant="secondary" size="sm" aria-label={`Manage ${name}`} onClick={onManage}>Manage</Button>
        : <Button variant="secondary" size="sm" loading={status === 'connecting'} aria-label={`${status === 'error' ? 'Reconnect' : 'Connect'} ${name}`} onClick={onConnect}>{status === 'error' ? 'Reconnect' : 'Connect'}</Button>}
    </article>
  )
}
