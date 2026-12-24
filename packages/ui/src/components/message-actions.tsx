'use client'

import { useState, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { ChevronLeftIcon, ChevronRightIcon, RefreshIcon, ThumbDownIcon, ThumbUpIcon } from '../icons.js'
import { CopyButton } from './copy-button.js'
import { IconButton } from './icon-button.js'

export interface MessageActionsProps {
  /** Text the Copy button puts on the clipboard. Leave out to hide Copy. */
  copyText?: string
  /** The rating, when you control it. */
  rating?: 'good' | 'bad' | null
  defaultRating?: 'good' | 'bad' | null
  /** Called with the new rating, or null when it is taken back. */
  onRatingChange?: (rating: 'good' | 'bad' | null) => void
  /** Asks for another answer. */
  onRegenerate?: () => void
  /** Which version is showing, from 1, when there are several. */
  version?: number
  /** How many versions there are. The pager shows from two. */
  versions?: number
  onVersionChange?: (version: number) => void
  /** Extra controls at the end, such as a `Menu`. */
  children?: ReactNode
  className?: string
}

/** What you can do with a reply: copy it, rate it, ask again, and move between versions. */
export function MessageActions({ copyText, rating, defaultRating = null, onRatingChange, onRegenerate, version = 1, versions = 1, onVersionChange, children, className }: MessageActionsProps) {
  const [internal, setInternal] = useState(defaultRating)
  const current = rating === undefined ? internal : rating
  const rate = (next: 'good' | 'bad') => {
    const value = current === next ? null : next
    if (rating === undefined) setInternal(value)
    onRatingChange?.(value)
  }
  return (
    <div role="group" aria-label="Reply actions" className={cx('li-message-actions', className)}>
      {versions > 1 ? (
        <span className="li-message-versions">
          <IconButton size="sm" variant="ghost" aria-label="Previous version" icon={<ChevronLeftIcon />} disabled={version <= 1} onClick={() => onVersionChange?.(version - 1)} />
          <span aria-label={`Version ${version} of ${versions}`} role="status">{version} / {versions}</span>
          <IconButton size="sm" variant="ghost" aria-label="Next version" icon={<ChevronRightIcon />} disabled={version >= versions} onClick={() => onVersionChange?.(version + 1)} />
        </span>
      ) : null}
      {copyText ? <CopyButton value={copyText} iconOnly label="Copy reply" /> : null}
      <IconButton size="sm" variant="ghost" aria-label="Good reply" aria-pressed={current === 'good'} icon={<ThumbUpIcon />} onClick={() => rate('good')} />
      <IconButton size="sm" variant="ghost" aria-label="Bad reply" aria-pressed={current === 'bad'} icon={<ThumbDownIcon />} onClick={() => rate('bad')} />
      <IconButton size="sm" variant="ghost" aria-label="Try again" icon={<RefreshIcon />} onClick={onRegenerate} />
      {children}
    </div>
  )
}
