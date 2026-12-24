import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { ErrorIcon } from '../icons.js'

export interface GeneratedImageProps extends HTMLAttributes<HTMLElement> {
  /** What was asked for. Used as the caption and, without `alt`, as the image's description. */
  prompt: string
  src?: string
  /** Describes what the image shows. */
  alt?: string
  /** @default 'done' */
  status?: 'generating' | 'done' | 'error'
  /** Percent done, while generating. */
  progress?: number
  /** Why it failed, and what to try. */
  errorText?: string
  /**
   * Width to height. The space is held from the start, so nothing jumps when the image arrives.
   * @default '1 / 1'
   */
  ratio?: string
  /** Buttons under the image, such as Download and Vary. */
  actions?: ReactNode
  /** Drawn in place of `src`, such as an inline SVG. */
  children?: ReactNode
}

/** An image the AI made or is making, with its prompt. Holds its space while it is generated. */
export function GeneratedImage({ prompt, src, alt, status = 'done', progress, errorText, ratio = '1 / 1', actions, children, className, ...props }: GeneratedImageProps) {
  return (
    <figure className={cx('li-gen-image', className)} data-status={status} {...props}>
      <div className="li-gen-image-frame" style={{ aspectRatio: ratio }}>
        {status === 'generating' ? <span role="status">Making the image{progress === undefined ? '' : `, ${Math.round(progress)}%`}</span>
          : status === 'error' ? <span role="alert"><ErrorIcon size={20} />{errorText ?? 'The image could not be made. Change the prompt and try again.'}</span>
          : src ? <img src={src} alt={alt ?? prompt} /> : <span role="img" aria-label={alt ?? prompt} className="li-gen-image-art">{children}</span>}
      </div>
      <figcaption><span>{prompt}</span>{actions ? <span className="li-row">{actions}</span> : null}</figcaption>
    </figure>
  )
}
