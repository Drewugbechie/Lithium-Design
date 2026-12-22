'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

type Entry = { id: string; title: string }

/** Below the sticky header, with a little air */
const OFFSET = 120

/** The page's sections as links, with the one being read marked. Reads the sections from the page, so it needs no data. */
export function OnThisPage() {
  const pathname = usePathname()
  const [entries, setEntries] = useState<Entry[]>([])
  const [current, setCurrent] = useState<string>()

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main .doc-section[id]'))
    setEntries(sections.map((section) => ({ id: section.id, title: section.querySelector('h2')?.textContent ?? section.id })))
    let frame = 0
    const mark = () => {
      frame = 0
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 && window.scrollY > 0
      const reached = sections.filter((section) => section.getBoundingClientRect().top <= OFFSET)
      setCurrent((atEnd ? sections.at(-1) : reached.at(-1) ?? sections[0])?.id)
    }
    const onScroll = () => { frame ||= requestAnimationFrame(mark) }
    mark()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [pathname])

  // One section needs no contents list
  if (entries.length < 2) return null
  return (
    <nav className="toc" aria-labelledby="toc-title">
      <p id="toc-title" className="toc-title">On this page</p>
      <ul>
        {entries.map(({ id, title }) => (
          <li key={id}><a href={`#${id}`} aria-current={id === current ? 'location' : undefined}>{title}</a></li>
        ))}
      </ul>
    </nav>
  )
}
