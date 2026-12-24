'use client'

import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { CloseIcon, CodeIcon, ErrorIcon, FileIcon, ImageIcon, LinkIcon, SpinnerGlyph } from '../icons.js'

export interface AttachmentProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** File name or page title. Long names are cut in the middle of the row, not wrapped. */
  name: string
  /** @default 'file' */
  kind?: 'file' | 'image' | 'code' | 'link'
  /** Type and size: "PDF · 2.4 MB". */
  meta?: string
  /** Image thumbnail address, for `kind="image"`. */
  src?: string
  /** Replaces the icon or thumbnail. */
  preview?: ReactNode
  /** @default 'ready' */
  status?: 'ready' | 'uploading' | 'error'
  /** Why it failed. Replaces `meta` when `status` is `error`. */
  errorText?: string
  /**
   * Shows the remove button.
   * @default false
   */
  removable?: boolean
  onRemove?: () => void
}

const icons = { file: FileIcon, image: ImageIcon, code: CodeIcon, link: LinkIcon }

/** Something given to the AI as context: a file, image, snippet or link. Used in the prompt box and in sent messages. */
export function Attachment({ name, kind = 'file', meta, src, preview, status = 'ready', errorText, removable = false, onRemove, className, ...props }: AttachmentProps) {
  const Icon = icons[kind]
  const line = status === 'uploading' ? 'Uploading' : status === 'error' ? errorText ?? 'Upload failed' : meta
  return (
    <div className={cx('li-attachment', className)} data-status={status} {...props}>
      <span className="li-attachment-icon" aria-hidden="true">
        {status === 'uploading' ? <SpinnerGlyph size={16} /> : status === 'error' ? <ErrorIcon size={16} /> : preview ?? (src ? <img src={src} alt="" /> : <Icon size={16} />)}
      </span>
      <span className="li-attachment-text">
        <span className="li-truncate li-strong" title={name}>{name}</span>
        {line ? <span className="li-note li-truncate">{line}</span> : null}
      </span>
      {removable || onRemove ? <button type="button" className="li-attachment-remove" aria-label={`Remove ${name}`} onClick={onRemove}><CloseIcon size={12} strokeWidth={2.25} /></button> : null}
    </div>
  )
}
