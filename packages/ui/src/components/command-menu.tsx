'use client'

import { forwardRef, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { SearchIcon, SpinnerGlyph } from '../icons.js'

export interface CommandItem {
  id: string
  label: string
  /** Icon, entity tile or avatar on the left. */
  icon?: ReactNode
  /** Keys shown on the right, such as ['G', 'C']. */
  shortcut?: string[]
  /** Extra words that should find this item. */
  keywords?: string[]
  onSelect: () => void
}

export interface CommandGroup {
  label: string
  items: CommandItem[]
}

export interface CommandMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Results by group. Shown filtered while typing; shown whole, as recent and go-to, before anything is typed. */
  groups: CommandGroup[]
  /**
   * @default 'Search pages, records and actions'
   */
  placeholder?: string
  /**
   * Listens for ⌘K or Ctrl+K anywhere on the page and opens the menu.
   * @default true
   */
  shortcut?: boolean
  /** Shows a row with a spinner while more results load, such as "Searching creators". `true` reads "Searching". */
  loading?: boolean | string
  className?: string
}

const matches = (item: CommandItem, q: string) => !q || [item.label, ...(item.keywords ?? [])].some((text) => text.toLowerCase().includes(q))

function highlight(label: string, q: string) {
  const at = q ? label.toLowerCase().indexOf(q) : -1
  if (at < 0) return label
  return <>{label.slice(0, at)}<b>{label.slice(at, at + q.length)}</b>{label.slice(at + q.length)}</>
}

/** A ⌘K search for pages, records and actions, with grouped results and shortcuts. A modal dialog holding a combobox and a listbox. */
export const CommandMenu = forwardRef<HTMLDialogElement, CommandMenuProps>(function CommandMenu({
  open, onOpenChange, groups, placeholder = 'Search pages, records and actions', shortcut = true, loading = false, className,
}, forwardedRef) {
  const id = useId()
  const ref = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const q = query.trim().toLowerCase()

  const visible = useMemo(() => groups.map((g) => ({ ...g, items: g.items.filter((i) => matches(i, q)) })).filter((g) => g.items.length), [groups, q])
  const flat = visible.flatMap((g) => g.items)

  useEffect(() => {
    if (!shortcut) return
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [shortcut, open, onOpenChange])

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (open && !node.open) {
      returnTo.current = document.activeElement as HTMLElement | null
      setQuery('')
      setActive(0)
      node.showModal()
      inputRef.current?.focus()
    } else if (!open && node.open) {
      node.close()
      returnTo.current?.focus()
    }
  }, [open])

  const run = (item?: CommandItem) => {
    if (!item) return
    onOpenChange(false)
    item.onSelect()
  }
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (flat.length) setActive((i) => (i + (event.key === 'ArrowDown' ? 1 : -1) + flat.length) % flat.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      run(flat[active])
    }
  }

  let index = -1
  return (
    <dialog
      ref={(node) => {
        ref.current = node
        if (typeof forwardedRef === 'function') forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
      }}
      aria-label="Command menu"
      className={cx('li-command', className)}
      onCancel={(event) => {
        event.preventDefault()
        onOpenChange(false)
      }}
      onClick={(event) => event.target === event.currentTarget && onOpenChange(false)}
    >
      <div className="li-command-search">
        <SearchIcon size={18} />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls={`${id}-list`}
          aria-activedescendant={flat[active] ? `${id}-${flat[active]!.id}` : undefined}
          aria-label="Search"
          placeholder={placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setActive(0)
          }}
          onKeyDown={onKeyDown}
        />
        <kbd>Esc</kbd>
      </div>
      <div id={`${id}-list`} role="listbox" aria-label="Results" className="li-command-list">
        {visible.length === 0 && !loading ? (
          <div role="status" className="li-command-empty">No results for “{query}”. Try a campaign, a creator or an action.</div>
        ) : visible.map((group) => (
          <div key={group.label} role="group" aria-label={group.label}>
            <div className="li-command-group" aria-hidden="true">{group.label}</div>
            {group.items.map((item) => {
              index += 1
              const mine = index
              return (
                <div
                  key={item.id}
                  id={`${id}-${item.id}`}
                  role="option"
                  aria-selected={mine === active}
                  className="li-command-item"
                  onPointerMove={() => setActive(mine)}
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => run(item)}
                >
                  {item.icon ? <span className="li-command-icon">{item.icon}</span> : null}
                  <span className="li-command-label">{highlight(item.label, q)}</span>
                  {item.shortcut ? <span className="li-command-keys">{item.shortcut.map((k) => <kbd key={k}>{k}</kbd>)}</span> : null}
                </div>
              )
            })}
          </div>
        ))}
        {loading ? (
          <div role="status" className="li-command-loading">
            <SpinnerGlyph />
            {typeof loading === 'string' ? loading : 'Searching'}
          </div>
        ) : null}
      </div>
      <div className="li-command-footer" aria-hidden="true">
        <span><kbd>↑</kbd><kbd>↓</kbd>Move</span><span><kbd>↵</kbd>Open</span><span><kbd>Esc</kbd>Close</span>
      </div>
      <span role="status" className="li-visually-hidden">{q ? `${flat.length} results` : ''}</span>
    </dialog>
  )
})
