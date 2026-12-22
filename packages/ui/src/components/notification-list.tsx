'use client'

import { useMemo, useState, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { BellIcon, CheckIcon } from '../icons.js'
import { Avatar, type AvatarProps } from './avatar.js'
import { Tab, TabList, TabPanel, Tabs } from './tabs.js'

export interface NotificationItem {
  /** Stable id. */
  id: string
  /** Who did it. Shows an avatar with their initials. */
  actor?: Pick<AvatarProps, 'name' | 'src' | 'tone'>
  /** Icon shown instead of an avatar, for system events such as payouts. */
  icon?: ReactNode
  /** Who did what. Put the person or the key value in <strong>. */
  message: ReactNode
  /** When it happened, already formatted: "12 min ago", "Yesterday". */
  time: string
  /** Unread rows are tinted and say "Unread" to screen readers. */
  unread?: boolean
}

export interface NotificationListProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Newest first. Group or page older items rather than letting the list grow forever. */
  items: NotificationItem[]
  /**
   * Heading of the panel.
   * @default 'Notifications'
   */
  title?: string
  /** Shows Mark all as read in the header when any item is unread. */
  onMarkAllRead?: () => void
  /** Called when a row is opened. Mark the item read here. */
  onSelect?: (item: NotificationItem) => void
  /**
   * Shows three skeleton rows.
   * @default false
   */
  loading?: boolean
  /**
   * Title of the empty state.
   * @default 'You are all caught up'
   */
  emptyTitle?: string
  /**
   * Line under the empty title.
   * @default 'New activity shows up here.'
   */
  emptyText?: string
}

function Rows({ items, onSelect }: { items: NotificationItem[]; onSelect: ((item: NotificationItem) => void) | undefined }) {
  return (
    <ul className="li-notification-rows">
      {items.map((item) => (
        <li key={item.id}>
          <button type="button" className="li-notification-row" data-unread={item.unread || undefined} onClick={() => onSelect?.(item)}>
            {item.actor ? (
              <Avatar size="md" {...item.actor} />
            ) : (
              <span className="li-notification-glyph" aria-hidden="true">{item.icon}</span>
            )}
            <span className="li-notification-copy">
              <span className="li-notification-message">{item.message}</span>
              <span className="li-notification-time">{item.time}</span>
            </span>
            {item.unread ? (
              <span className="li-notification-dot">
                <span className="li-visually-hidden">Unread</span>
              </span>
            ) : null}
          </button>
        </li>
      ))}
    </ul>
  )
}

function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="li-notification-empty" role="status">
      <span className="li-notification-empty-icon" aria-hidden="true">
        <CheckIcon size={18} strokeWidth={2} />
      </span>
      <span className="li-notification-empty-title">{title}</span>
      <span className="li-notification-empty-text">{text}</span>
    </div>
  )
}

/** Notifications with unread rows, All and Unread tabs and Mark all as read. Open it from a NotificationBell. */
export function NotificationList({
  items,
  title = 'Notifications',
  onMarkAllRead,
  onSelect,
  loading = false,
  emptyTitle = 'You are all caught up',
  emptyText = 'New activity shows up here.',
  className,
  ...props
}: NotificationListProps) {
  const [tab, setTab] = useState('all')
  const unread = useMemo(() => items.filter((item) => item.unread), [items])
  const body = (list: NotificationItem[]) =>
    loading ? (
      <div className="li-notification-loading" role="status" aria-busy="true" aria-label="Loading notifications">
        {[0, 1, 2].map((i) => (
          <div key={i} className="li-notification-skeleton">
            <span />
            <span>
              <span />
              <span />
            </span>
          </div>
        ))}
      </div>
    ) : list.length ? (
      <Rows items={list} onSelect={onSelect} />
    ) : (
      <Empty title={emptyTitle} text={emptyText} />
    )

  return (
    <div className={cx('li-notification-list', className)} {...props}>
      <div className="li-notification-head">
        <h2 className="li-notification-title">{title}</h2>
        {onMarkAllRead && unread.length ? (
          <button type="button" className="li-notification-mark" onClick={onMarkAllRead}>
            Mark all as read
          </button>
        ) : null}
      </div>
      <Tabs value={tab} defaultValue="all" onValueChange={setTab}>
        <TabList aria-label={title} className="li-notification-tabs">
          <Tab value="all">All</Tab>
          <Tab value="unread" count={unread.length}>
            Unread
          </Tab>
        </TabList>
        <TabPanel value="all">{tab === 'all' ? body(items) : null}</TabPanel>
        <TabPanel value="unread">{tab === 'unread' ? body(unread) : null}</TabPanel>
      </Tabs>
      <span className="li-visually-hidden" aria-live="polite">
        {loading ? '' : `${unread.length} unread`}
      </span>
    </div>
  )
}

export interface NotificationBellProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /**
   * Unread count. Shows a red badge when above zero; 99+ above 99.
   * @default 0
   */
  count?: number
  /**
   * Accessible name before the count.
   * @default 'Notifications'
   */
  label?: string
}

/** The top bar button that opens the notification list. Its name includes the unread count. */
export function NotificationBell({ count = 0, label = 'Notifications', className, type = 'button', ...props }: NotificationBellProps) {
  return (
    <button type={type} className={cx('li-notification-bell', className)} aria-label={count ? `${label}, ${count} unread` : label} {...props}>
      <BellIcon size={18} />
      {count ? (
        <span className="li-notification-count" aria-hidden="true">
          {count > 99 ? '99+' : count}
        </span>
      ) : null}
    </button>
  )
}
