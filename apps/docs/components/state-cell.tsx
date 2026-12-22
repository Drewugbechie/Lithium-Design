'use client'

import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react'

export type ForcedState = 'hover' | 'focus' | 'active'

// The first thing someone would point at or tab to
const INTERACTIVE = 'button, a[href], input:not([type="hidden"]), textarea, select, [role="button"], [role="combobox"], [role="switch"], [role="tab"], [role="checkbox"], [role="radio"], [role="slider"], [role="option"], [role="menuitem"], [tabindex]'

/**
 * One cell of a Variants or States grid. It pins its component in a state, such as hover or focus-visible, by
 * setting the matching data-force attribute, which the docs stylesheet treats like the real pseudo-class.
 * With `open`, it presses the target to open its popup and reopens it if a press elsewhere closes it;
 * with `open: 'hover'`, it points at the target instead, which is how tooltips open.
 * The cell is inert, so a pointer or the keyboard can't knock it out of the state it shows.
 */
type Pin = { force?: ForcedState[] | undefined; target?: string | undefined; open?: boolean | 'hover' | 'focus' | 'drag' | undefined; typed?: string | undefined }

/** Pins the component inside `ref` in a state: forced pseudo-classes, an open popup, a hover or a drag. */
function usePin(ref: RefObject<HTMLElement | null>, { force, target, open, typed }: Pin) {
  const states = force?.join(' ') ?? ''
  useLayoutEffect(() => {
    const element = ref.current?.querySelector<HTMLElement>(target ?? INTERACTIVE)
    if (!element) return
    const forced = states ? states.split(' ') : []
    for (const state of forced) element.setAttribute(`data-force-${state}`, '')
    let observer: MutationObserver | undefined
    if (open === 'drag') {
      // A file held over a drop zone
      element.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: new DataTransfer() }))
    } else if (open === 'hover') {
      // Pointer-enter is how a tooltip opens; nothing in an inert cell can make the pointer leave again
      element.dispatchEvent(new PointerEvent('pointerover', { bubbles: true }))
      element.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
    } else if (open === 'focus') {
      // Focus can't move into an inert cell, so announce it the way React listens for it; charts show their tooltip
      element.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    } else if (open) {
      const press = () => {
        if (element.getAttribute('aria-expanded') === 'true') return
        // A searchable field opens when focus arrives, which an inert cell never gets
        if (element.matches('input[role="combobox"]')) element.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
        else element.click()
      }
      press()
      if (typed && element instanceof HTMLInputElement) {
        // React only hears a change made through the element's own setter
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(element, typed)
        element.dispatchEvent(new Event('input', { bubbles: true }))
      }
      observer = new MutationObserver(() => window.setTimeout(press))
      observer.observe(element, { attributes: true, attributeFilter: ['aria-expanded'] })
    }
    return () => {
      observer?.disconnect()
      for (const state of forced) element.removeAttribute(`data-force-${state}`)
    }
  }, [ref, states, target, open, typed])
}

export function StateCell({ label, force, target, open, typed, wide, minHeight, children }: {
  label: string; wide?: boolean | undefined; minHeight?: number | undefined; children: ReactNode
} & Pin) {
  const ref = useRef<HTMLDivElement>(null)
  const fit = useRef<HTMLDivElement>(null)
  usePin(ref, { force, target, open, typed })

  // Drawings with a fixed width (a grid of swatches, a sidebar) scale down to fit the cell instead of being cut off
  useLayoutEffect(() => {
    const box = fit.current
    if (!box) return
    let frame = 0
    const measure = () => {
      box.style.zoom = ''
      const scale = box.clientWidth / box.scrollWidth
      if (scale < 0.99) box.style.zoom = String(Math.max(0.5, scale))
    }
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    })
    observer.observe(box.parentElement!)
    // Content can widen after this first pass, once web fonts load and popups settle, without the cell changing size
    const later = window.setTimeout(measure, 300)
    void document.fonts?.ready.then(measure)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.clearTimeout(later)
    }
  }, [])

  return (
    <figure className="state-cell" data-wide={wide || undefined} data-popup={open === true || undefined}>
      <div ref={ref} className="state-cell-stage" style={minHeight ? { minHeight } : undefined} inert>
        <div ref={fit} className="state-cell-fit">{children}</div>
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  )
}

/** A Variants stage item held in a state, such as a menu shown open. Inert, like a state cell. */
export function Pinned({ force, target, open, minHeight, children }: Pin & { minHeight?: number | undefined; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  usePin(ref, { force, target, open })
  return <div ref={ref} className="pinned" style={minHeight ? { minHeight } : undefined} inert>{children}</div>
}
