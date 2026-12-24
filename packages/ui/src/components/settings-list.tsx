import type { ReactNode } from 'react'
import { cx } from '../cx.js'

export interface SettingsListProps {
  /** What the settings are about: "Notifications". */
  title: string
  description?: string
  /** `SettingsRow` children. */
  children: ReactNode
  className?: string
}

/** A group of settings, each with its name and explanation on one side and its control on the other. */
export function SettingsList({ title, description, children, className }: SettingsListProps) {
  return <section aria-label={title} className={cx('li-settings', className)}><div className="li-stack-xs"><h3>{title}</h3>{description ? <p className="li-copy">{description}</p> : null}</div><div className="li-panel">{children}</div></section>
}

export interface SettingsRowProps {
  title: string
  description?: string
  /** One control. Give it its own accessible name. */
  control: ReactNode
  /** For things that cannot be undone, such as deleting an account. */
  danger?: boolean
}

/** One setting. */
export function SettingsRow({ title, description, control, danger }: SettingsRowProps) {
  return <div className="li-settings-row" data-danger={danger || undefined}><div className="li-stack-xs li-grow"><span>{title}</span>{description ? <span className="li-note">{description}</span> : null}</div><div className="li-settings-control">{control}</div></div>
}
