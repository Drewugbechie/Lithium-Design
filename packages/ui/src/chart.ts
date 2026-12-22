import { useRef, useState, type KeyboardEvent } from 'react'

/** Roving focus across chart columns: one tab stop, arrows, Home and End move. Esc hides the tooltip. */
export function useChartColumns(count: number, initial: number) {
  const [active, setActive] = useState(Math.min(Math.max(0, initial), Math.max(0, count - 1)))
  const [focused, setFocused] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const [hidden, setHidden] = useState(false)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const move = (next: number) => {
    setActive(next)
    setHidden(false)
    refs.current[next]?.focus()
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setHidden(true)
      return
    }
    const next =
      event.key === 'ArrowRight' ? Math.min(count - 1, active + 1)
      : event.key === 'ArrowLeft' ? Math.max(0, active - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? count - 1
      : null
    if (next === null) return
    event.preventDefault()
    move(next)
  }
  const tip = hidden ? null : hovered ?? focused
  const column = (i: number) => ({
    ref: (el: HTMLButtonElement | null) => {
      refs.current[i] = el
    },
    tabIndex: i === active ? 0 : -1,
    onFocus: () => {
      setActive(i)
      setFocused(i)
      setHidden(false)
    },
    onBlur: () => setFocused((f) => (f === i ? null : f)),
    onMouseEnter: () => {
      setHovered(i)
      setHidden(false)
    },
    onMouseLeave: () => setHovered((h) => (h === i ? null : h)),
  })
  return { active, setActive, tip, column, onKeyDown }
}

export const defaultFormat = (value: number) => value.toLocaleString('en-US')
