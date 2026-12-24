'use client'

import { useId, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, FileIcon } from '../icons.js'
import { IconButton } from './icon-button.js'
import { SegmentedControl } from './segmented-control.js'

export interface ArtifactPanelProps {
  /** Name of the document, page or app. */
  title: string
  /** What it is: "Document", "Web page", "Spreadsheet". */
  kind: string
  icon?: ReactNode
  /** Ways to look at it. Shown from two. */
  views?: { value: string; label: string }[]
  view?: string
  onViewChange?: (view: string) => void
  /** @default 1 */
  version?: number
  /** @default 1 */
  versions?: number
  onVersionChange?: (version: number) => void
  /** Says the AI is still writing it. */
  writing?: boolean
  /** Buttons on the right, such as Copy and Share. */
  actions?: ReactNode
  /** Shows the close button. */
  onClose?: () => void
  children: ReactNode
  className?: string
}

/** Work the AI made that deserves its own space beside the chat: a document, page or app, with versions. */
export function ArtifactPanel({ title, kind, icon, views = [], view, onViewChange, version = 1, versions = 1, onVersionChange, writing = false, actions, onClose, children, className }: ArtifactPanelProps) {
  const id = useId()
  return (
    <section aria-labelledby={id} aria-busy={writing || undefined} className={cx('li-artifact', className)}>
      <header>
        <span className="li-attachment-icon" aria-hidden="true">{icon ?? <FileIcon />}</span>
        <span className="li-grow"><span id={id} className="li-strong li-truncate">{title}</span><span className="li-note" role="status">{writing ? 'Writing' : `${kind}${versions > 1 ? ` · Version ${version}` : ''}`}</span></span>
        {views.length > 1 ? <SegmentedControl aria-label="View" options={views} {...(view === undefined ? { defaultValue: views[0]!.value } : { value: view })} {...(onViewChange ? { onValueChange: onViewChange } : {})} /> : null}
        <span className="li-row">
          {versions > 1 ? (
            <>
              <IconButton size="sm" variant="ghost" aria-label="Older version" icon={<ChevronLeftIcon />} disabled={version <= 1} onClick={() => onVersionChange?.(version - 1)} />
              <IconButton size="sm" variant="ghost" aria-label="Newer version" icon={<ChevronRightIcon />} disabled={version >= versions} onClick={() => onVersionChange?.(version + 1)} />
            </>
          ) : null}
          {actions}
          {onClose ? <IconButton size="sm" variant="ghost" aria-label={`Close ${title}`} icon={<CloseIcon />} onClick={onClose} /> : null}
        </span>
      </header>
      <div className="li-artifact-body" tabIndex={0} role="region" aria-label={`${title}, content`}>{children}</div>
    </section>
  )
}
