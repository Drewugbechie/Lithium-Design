'use client'

import type { MouseEventHandler, ReactNode } from 'react'
import { cx } from '../cx.js'
import { ChevronUpIcon, SpinnerGlyph } from '../icons.js'
import { Menu } from './menu.js'

export interface SplitButtonProps {
  /** The main action, such as "Approve post". */
  children: ReactNode
  /** Runs the main action. */
  onClick?: MouseEventHandler<HTMLButtonElement>
  /** Icon before the label that says what the main action does. */
  icon?: ReactNode
  /** Names the subject for the group and the menu button, such as "post": "More post actions". */
  subject: string
  /** Related actions: `MenuItem`, `MenuGroup` and `MenuSeparator`. */
  menu: ReactNode
  /**
   * Shows a spinner and the `loadingLabel` while the main action runs.
   * @default false
   */
  loading?: boolean
  /** Label while loading, such as "Approving". */
  loadingLabel?: ReactNode
  disabled?: boolean
  className?: string
}

/** A floating ink pill with one main action and a menu of related actions. Once per detail view, bottom right. */
export function SplitButton({ children, onClick, icon, subject, menu, loading = false, loadingLabel, disabled = false, className }: SplitButtonProps) {
  return (
    <div role="group" aria-label={`${subject[0]?.toUpperCase()}${subject.slice(1)} actions`} className={cx('li-split-button', className)} data-disabled={disabled || undefined}>
      <button type="button" className="li-split-main" onClick={onClick} disabled={disabled || loading} aria-busy={loading || undefined}>
        {loading ? <SpinnerGlyph size={16} /> : icon}
        {loading && loadingLabel ? loadingLabel : children}
      </button>
      <span className="li-split-divider" aria-hidden="true" />
      {disabled ? (
        <button type="button" className="li-menu-trigger li-split-menu" aria-label={`More ${subject} actions`} disabled><ChevronUpIcon /></button>
      ) : (
        <Menu label={`More ${subject} actions`} trigger={<ChevronUpIcon />} placement="top" triggerClassName="li-split-menu">
          {menu}
        </Menu>
      )}
    </div>
  )
}
