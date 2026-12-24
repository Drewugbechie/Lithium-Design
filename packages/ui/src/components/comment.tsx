import type { ReactNode } from 'react'
import { cx } from '../cx.js'
import { Avatar } from './avatar.js'

export interface CommentProps {
  author: { name: string; src?: string }
  /** Already formatted: "2 h ago". */
  time: string
  children: ReactNode
  /** `Button`s such as Reply and Resolve. */
  actions?: ReactNode
  /** Nested `Comment`s. One level is enough. */
  replies?: ReactNode
  /** Marks the thread as settled. */
  resolved?: boolean
  className?: string
}

/** What someone said about the work, with replies under it. */
export function Comment({ author, time, children, actions, replies, resolved = false, className }: CommentProps) {
  return (
    <article aria-label={`${author.name}, ${time}`} className={cx('li-comment', className)} data-resolved={resolved || undefined}>
      <Avatar name={author.name} size="sm" {...(author.src ? { src: author.src } : {})} />
      <div className="li-comment-main">
        <p className="li-row li-wrap"><span className="li-strong">{author.name}</span><time className="li-note">{time}</time>{resolved ? <span className="li-note">Resolved</span> : null}</p>
        <div className="li-comment-body">{children}</div>
        {actions ? <div className="li-row">{actions}</div> : null}
        {replies ? <div className="li-comment-replies">{replies}</div> : null}
      </div>
    </article>
  )
}
