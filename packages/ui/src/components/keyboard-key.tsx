import type { HTMLAttributes } from 'react'
import { cx } from '../cx.js'

export interface KeyboardKeyProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Keys pressed together: `['⌘', 'K']`. */
  keys: string[]
  /** @default 'md' */
  size?: 'sm' | 'md'
}

const names: Record<string, string> = { '⌘': 'Command', '⇧': 'Shift', '⌥': 'Option', '⌃': 'Control', '↵': 'Enter', '↑': 'Up', '↓': 'Down', '←': 'Left', '→': 'Right', '⌫': 'Delete' }

/** Keys to press, drawn as keys and read out by name. */
export function KeyboardKey({ keys, size = 'md', className, ...props }: KeyboardKeyProps) {
  return <span className={cx('li-keys', className)} data-size={size} {...props}>{keys.map((key) => <kbd key={key} className="li-key">{names[key] ? <><span aria-hidden="true">{key}</span><span className="li-visually-hidden">{names[key]} </span></> : key}</kbd>)}</span>
}
