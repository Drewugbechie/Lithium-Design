'use client'

import type { ReactNode } from 'react'
import { cx } from '../cx.js'
import { PlusIcon, SpinnerGlyph } from '../icons.js'
import { Button } from './button.js'

export interface ConversationItem {
  id: string
  title: string
  /** `running` while an agent works in it, `unread` when a reply is waiting. */
  state?: 'running' | 'unread'
  /** A menu or other control at the end of the row. */
  action?: ReactNode
}

export interface ConversationGroup {
  /** "Today", "Last 7 days", "Pinned". */
  label: string
  items: ConversationItem[]
}

export interface ConversationListProps {
  /** @default 'Conversations' */
  label?: string
  groups: ConversationGroup[]
  /** Id of the open conversation. */
  value?: string
  onSelect?: (id: string) => void
  onNew?: () => void
  /** @default 'New chat' */
  newLabel?: string
  className?: string
}

/** Past conversations, grouped by when they happened. Marks the ones still running and the ones with an unread reply. */
export function ConversationList({ label = 'Conversations', groups, value, onSelect, onNew, newLabel = 'New chat', className }: ConversationListProps) {
  return (
    <nav aria-label={label} className={cx('li-conversations', className)}>
      <Button variant="secondary" leadingIcon={<PlusIcon />} onClick={onNew}>{newLabel}</Button>
      {groups.filter((group) => group.items.length).map((group) => (
        <div key={group.label}>
          <p className="li-conversations-label">{group.label}</p>
          <ul className="li-plain-list">
            {group.items.map((item) => (
              <li key={item.id} data-current={item.id === value || undefined}>
                <button type="button" aria-current={item.id === value ? 'true' : undefined} onClick={() => onSelect?.(item.id)}>
                  <span className="li-truncate">{item.title}</span>
                  {item.state === 'running' ? <><SpinnerGlyph size={14} /><span className="li-visually-hidden">, running</span></> : item.state === 'unread' ? <><i className="li-dot" /><span className="li-visually-hidden">, unread reply</span></> : null}
                </button>
                {item.action}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
