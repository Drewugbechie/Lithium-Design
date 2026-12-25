'use client'

import { Children, useRef, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { scrollBehavior } from '../focus.js'
import { ChevronLeftIcon, ChevronRightIcon } from '../icons.js'
import { IconButton } from './icon-button.js'

export interface CarouselProps {
  /** Names the set: "Templates". */
  label: string
  /** One child per slide. */
  children: ReactNode
  /**
   * How many show at once on a wide screen. Phones show one.
   * @default 1
   */
  perView?: 1 | 2 | 3
  className?: string
}

/** Slides you swipe or page through. It never moves on its own. */
export function Carousel({ label, children, perView = 1, className }: CarouselProps) {
  const track = useRef<HTMLDivElement>(null)
  const slides = Children.toArray(children)
  const [at, setAt] = useState(0)
  const [ends, setEnds] = useState({ start: true, end: slides.length <= perView })
  const pages = Math.max(1, Math.ceil(slides.length / perView))
  const page = Math.min(pages, Math.floor(at / perView) + 1)
  const status = perView === 1 ? `${at + 1} of ${slides.length}` : `Page ${page} of ${pages}`
  const go = (index: number) => {
    const box = track.current
    const slide = box?.children[index] as HTMLElement | undefined
    if (box && slide) box.scrollTo({ left: slide.offsetLeft - box.offsetLeft, behavior: scrollBehavior() })
  }
  return (
    <section aria-roledescription="carousel" aria-label={label} className={cx('li-carousel', className)} data-per-view={perView}>
      <div
        ref={track}
        className="li-carousel-track"
        tabIndex={0}
        role="group"
        aria-label={`${label}, slides`}
        onScroll={(event) => {
          const box = event.currentTarget
          const step = ((box.children[1] as HTMLElement | undefined)?.offsetLeft ?? 0) - ((box.children[0] as HTMLElement | undefined)?.offsetLeft ?? 0)
          setAt(step ? Math.round(box.scrollLeft / step) : 0)
          setEnds({ start: box.scrollLeft < 2, end: box.scrollLeft + box.clientWidth > box.scrollWidth - 2 })
        }}
      >
        {slides.map((slide, index) => <div key={index} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`}>{slide}</div>)}
      </div>
      <div className="li-row">
        <span className="li-note" role="status">{status}</span>
        <span className="li-row li-end"><IconButton size="sm" shape="round" aria-label="Previous" icon={<ChevronLeftIcon />} disabled={ends.start} onClick={() => go(at - 1)} /><IconButton size="sm" shape="round" aria-label="Next" icon={<ChevronRightIcon />} disabled={ends.end} onClick={() => go(at + 1)} /></span>
      </div>
    </section>
  )
}
