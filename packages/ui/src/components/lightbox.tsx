'use client'

import { forwardRef, useEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '../icons.js'
import { IconButton } from './icon-button.js'

export interface LightboxImage {
  id: string
  /** Describes the picture. */
  alt: string
  src?: string
  caption?: string
  /** Drawn in place of `src`, such as an inline SVG. */
  art?: ReactNode
}

export interface LightboxProps {
  /** Names the set: "Site photos". */
  label: string
  images: LightboxImage[]
  className?: string
}

const Picture = ({ image }: { image: LightboxImage }) => (image.src ? <img src={image.src} alt={image.alt} /> : <span role="img" aria-label={image.alt} className="li-lightbox-art">{image.art}</span>)

/** A grid of pictures that open large, one at a time. Arrow keys move between them. */
export const Lightbox = forwardRef<HTMLUListElement, LightboxProps>(function Lightbox({ label, images, className }, forwardedRef) {
  const dialog = useRef<HTMLDialogElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)
  const [at, setAt] = useState<number | null>(null)
  const open = at !== null
  useEffect(() => {
    const node = dialog.current
    if (open && node && !node.open) node.showModal()
    if (!open && node?.open) node.close()
  }, [open])
  const image = at === null ? undefined : images[at]
  const move = (by: number) => setAt((now) => (now === null ? null : (now + by + images.length) % images.length))
  const close = () => {
    setAt(null)
    returnTo.current?.focus()
    returnTo.current = null
  }
  return (
    <>
      <ul
        ref={forwardedRef}
        aria-label={label}
        className={cx('li-plain-list li-gallery', className)}
      >
        {images.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              aria-label={`Open ${item.alt}`}
              onClick={(event) => {
                returnTo.current = event.currentTarget
                setAt(index)
              }}
            >
              <Picture image={item} />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label={label}
        className="li-lightbox"
        onClose={close}
        onClick={(event) => { if (event.target === event.currentTarget) close() }}
        onKeyDown={(event) => { if (event.key === 'ArrowRight') move(1); if (event.key === 'ArrowLeft') move(-1) }}
      >
        {image && at !== null ? <><div className="li-lightbox-stage"><Picture image={image} /></div><div className="li-row li-lightbox-bar"><span className="li-grow" role="status">{image.caption ?? image.alt}<span className="li-note"> {at + 1} of {images.length}</span></span><IconButton variant="ghost" aria-label="Previous picture" icon={<ChevronLeftIcon />} onClick={() => move(-1)} /><IconButton variant="ghost" aria-label="Next picture" icon={<ChevronRightIcon />} onClick={() => move(1)} /><IconButton variant="ghost" aria-label="Close" icon={<CloseIcon />} onClick={close} /></div></> : null}
      </dialog>
    </>
  )
})
