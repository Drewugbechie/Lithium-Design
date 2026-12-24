import { useCallback, useState } from 'react'

/** A value the parent may control. Falls back to its own state when `value` is left out. */
export function useValue<T>(value: T | undefined, initial: T, onChange?: (value: T) => void) {
  const [internal, setInternal] = useState(initial)
  const set = useCallback((next: T) => {
    if (value === undefined) setInternal(next)
    onChange?.(next)
  }, [value, onChange])
  return [value === undefined ? internal : value, set] as const
}
