/** Focusable descendants used by overlay focus traps. */
export function focusable(root: HTMLElement) {
  return Array.from(root.querySelectorAll<HTMLElement>(
    'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
  )).filter((node) => node.tabIndex !== -1 && !node.hasAttribute('disabled'))
}

/** Keeps Tab and Shift+Tab inside `root`. */
export function trapTab(event: { key: string; shiftKey: boolean; preventDefault: () => void }, root: HTMLElement | null) {
  if (event.key !== 'Tab' || !root) return
  const list = focusable(root)
  if (list.length === 0) return
  const first = list[0]!
  const last = list[list.length - 1]!
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

/** Instant scrolling when the user asked for reduced motion. */
export function scrollBehavior(): ScrollBehavior {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}
