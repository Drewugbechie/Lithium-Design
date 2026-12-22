import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { FileIcon, MessageIcon } from '../icons.js'
import { Avatar } from './avatar.js'
import { IconTile, type IconTileProps } from './card.js'

export interface KanbanCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** The item's title. Rendered as a heading, and a link when href is given. */
  title: string
  /** Where the title links. */
  href?: string
  /** Short key, such as CAM-142. */
  reference?: string
  /** A 16 px glyph for the icon tile. */
  icon?: ReactNode
  /**
   * Icon tile colour, by item type.
   * @default 'blue'
   */
  tone?: Exclude<IconTileProps['tone'], 'neutral'>
  /** Up to three label and value rows in the sunken block. Extra rows are not shown. */
  meta?: { label: string; value: ReactNode }[]
  /** Comment count. */
  comments?: number
  /** File count. */
  files?: number
  /** Owner's name; shows a 24 px avatar. */
  owner?: string
  /**
   * Heading level of the title.
   * @default 3
   */
  headingLevel?: 2 | 3 | 4
}

/** A board card: icon, title, key, a short meta block and activity counts. Drag and drop belongs to the board. */
export function KanbanCard({ title, href, reference, icon, tone = 'blue', meta = [], comments, files, owner, headingLevel = 3, className, ...props }: KanbanCardProps) {
  const Heading = `h${headingLevel}` as 'h3'
  const rows = meta.slice(0, 3)
  const counts = [
    comments !== undefined ? { icon: <MessageIcon size={14} />, n: comments, label: comments === 1 ? 'comment' : 'comments' } : null,
    files !== undefined ? { icon: <FileIcon size={14} />, n: files, label: files === 1 ? 'file' : 'files' } : null,
  ].filter((c) => c !== null)
  return (
    <article className={cx('li-kanban-card', className)} {...props}>
      <div className="li-kanban-head">
        {icon ? <IconTile tone={tone} className="li-kanban-tile">{icon}</IconTile> : null}
        <div className="li-kanban-titles">
          <Heading className="li-kanban-title">{href ? <a href={href}>{title}</a> : title}</Heading>
          {reference ? <span className="li-kanban-ref">{reference}</span> : null}
        </div>
      </div>
      {rows.length ? (
        <dl className="li-kanban-meta">
          {rows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {counts.length || owner ? (
        <div className="li-kanban-foot">
          {counts.map((c) => (
            <span key={c.label} className="li-kanban-count">
              {c.icon}
              {c.n}
              <span className="li-visually-hidden"> {c.label}</span>
            </span>
          ))}
          {owner ? <Avatar name={owner} size="sm" className="li-kanban-owner" /> : null}
        </div>
      ) : null}
    </article>
  )
}
