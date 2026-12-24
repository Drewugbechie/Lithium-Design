'use client'

import { cx } from '../cx.js'
import { EditIcon, TrashIcon } from '../icons.js'
import { IconButton } from './icon-button.js'

export interface MemoryItem {
  id: string
  /** What the AI remembers, as a plain sentence. */
  text: string
  /** Where it came from: "From a chat on 3 Dec". */
  source: string
}

export interface MemoryListProps {
  /** @default 'What it remembers' */
  label?: string
  items: MemoryItem[]
  onEdit?: (id: string) => void
  onForget?: (id: string) => void
  className?: string
}

/** What an AI has kept about someone, in sentences they can check, correct and delete. */
export function MemoryList({ label = 'What it remembers', items, onEdit, onForget, className }: MemoryListProps) {
  return (
    <section aria-label={label} className={cx('li-panel li-memory', className)}>
      <p className="li-row"><span className="li-strong">{label}</span><span className="li-note li-end">{items.length}</span></p>
      {items.length ? (
        <ul className="li-plain-list">
          {items.map((item) => (
            <li key={item.id}>
              <span className="li-stack-xs li-grow"><span>{item.text}</span><span className="li-note">{item.source}</span></span>
              <span className="li-row"><IconButton size="sm" variant="ghost" aria-label={`Edit: ${item.text}`} icon={<EditIcon />} onClick={() => onEdit?.(item.id)} /><IconButton size="sm" variant="ghost" aria-label={`Forget: ${item.text}`} icon={<TrashIcon />} onClick={() => onForget?.(item.id)} /></span>
            </li>
          ))}
        </ul>
      ) : <p className="li-copy">Nothing yet. Things worth keeping from your chats will show here.</p>}
    </section>
  )
}
