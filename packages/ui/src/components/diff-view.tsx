import type { ReactNode } from 'react'
import { cx } from '../cx.js'

export interface DiffLine {
  type: 'add' | 'remove' | 'same'
  text: string
}

export interface DiffViewProps {
  /** File name, or what is changing. */
  title: string
  lines: DiffLine[]
  /**
   * Number of the first line.
   * @default 1
   */
  startLine?: number
  /**
   * `text` wraps and uses the reading font, for prose and settings.
   * @default 'code'
   */
  format?: 'code' | 'text'
  /** Buttons on the right, such as Undo and Keep. */
  actions?: ReactNode
  className?: string
}

/** What an AI wants to change, line by line. Marks additions and removals with signs as well as colour. */
export function DiffView({ title, lines, startLine = 1, format = 'code', actions, className }: DiffViewProps) {
  const added = lines.filter((line) => line.type === 'add').length
  const removed = lines.filter((line) => line.type === 'remove').length
  let before = startLine
  let after = startLine
  return (
    <section aria-label={`Changes to ${title}`} className={cx('li-code li-diff', className)} data-format={format}>
      <div className="li-code-header">
        <span className="li-truncate">{title}</span>
        <span className="li-diff-count" data-type="add"><span aria-hidden="true">+{added}</span><span className="li-visually-hidden">{added} added</span></span>
        <span className="li-diff-count" data-type="remove"><span aria-hidden="true">−{removed}</span><span className="li-visually-hidden">{removed} removed</span></span>
        {actions ? <span className="li-row li-end">{actions}</span> : null}
      </div>
      <div className="li-diff-body" tabIndex={0} role="region" aria-label={`${title}, lines`}>
        <div className="li-diff-lines">
          {lines.map((line, index) => {
            const number = line.type === 'remove' ? before++ : line.type === 'add' ? after++ : (before++, after++)
            return (
              <div key={index} className="li-diff-line" data-type={line.type}>
                <span className="li-code-number" aria-hidden="true">{number}</span>
                <span className="li-diff-sign">{line.type === 'same' ? null : <><span aria-hidden="true">{line.type === 'add' ? '+' : '−'}</span><span className="li-visually-hidden">{line.type === 'add' ? 'Added: ' : 'Removed: '}</span></>}</span>
                <span className="li-diff-text">{line.text || ' '}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
