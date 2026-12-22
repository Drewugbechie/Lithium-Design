import { useEffect, useLayoutEffect, type RefObject } from 'react'

/** Calls `onClose` when a pointer goes down outside `ref` while `open`. Shared by Select, Menu and Combobox. */
export function useDismiss(ref: RefObject<HTMLElement | null>, open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return
    const handle = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) onClose()
    }
    document.addEventListener('pointerdown', handle)
    return () => document.removeEventListener('pointerdown', handle)
  }, [ref, open, onClose])
}

/** Slides an open panel sideways when it would run off the screen, so it stays 8 px clear of both edges. Shared by Popover and DatePicker. */
export function useKeepInView(ref: RefObject<HTMLElement | null>, open: boolean) {
  useLayoutEffect(() => {
    const panel = ref.current
    if (!open || !panel) return
    const place = () => {
      panel.style.translate = ''
      // The entrance animation starts slightly smaller, so it is off for the reading
      panel.style.animation = 'none'
      const box = panel.getBoundingClientRect()
      panel.style.animation = ''
      const scale = panel.offsetWidth ? box.width / panel.offsetWidth : 1
      const room = document.documentElement.clientWidth - 8
      const shift = Math.max(8 - box.left, Math.min(0, room - box.right))
      if (shift) panel.style.translate = `${shift / scale}px`
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [ref, open])
}
