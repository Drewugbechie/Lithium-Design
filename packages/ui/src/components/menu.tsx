'use client'

import {
  forwardRef, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState,
  type HTMLAttributes, type KeyboardEvent, type ReactNode,
} from 'react'
import { cx } from '../cx.js'
import { CheckIcon, MoreIcon, SearchIcon } from '../icons.js'
import { MenuContext } from '../menu-context.js'
import { useDismiss } from '../popover.js'

function useMenu(part: string) {
  const context = useContext(MenuContext)
  if (!context) throw new Error(`<${part}> must be used inside <Menu>.`)
  return context
}

const matches = (query: string, text: string) => !query || text.toLowerCase().includes(query.toLowerCase())

export interface MenuProps {
  /** Names the trigger with the thing it acts on, such as "Actions for Summer hydration". */
  label: string
  /** Trigger content. Defaults to a three-dot icon, which makes the trigger an icon button. */
  trigger?: ReactNode
  /**
   * Adds a search field. Use it once a menu passes about eight items.
   * @default false
   */
  searchable?: boolean
  /**
   * Which edge of the trigger the menu lines up with.
   * @default 'end'
   */
  align?: 'start' | 'end'
  /**
   * Opens below the trigger, or above it for triggers near the bottom of the screen such as Split button.
   * @default 'bottom'
   */
  placement?: 'bottom' | 'top'
  /** Extra class on the trigger button. */
  triggerClassName?: string
  /** `MenuItem`, `MenuCheckboxItem`, `MenuGroup` and `MenuSeparator`. */
  children: ReactNode
  className?: string
}

/** A button that opens a popover list of actions. Follows the WAI-ARIA menu button pattern. */
export const Menu = forwardRef<HTMLDivElement, MenuProps>(function Menu({
  label, trigger, searchable = false, align = 'end', placement = 'bottom', triggerClassName, children, className,
}, forwardedRef) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [empty, setEmpty] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const focusFirst = useRef<'first' | 'last' | null>(null)

  const items = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[data-menu-item]:not([aria-disabled="true"])') ?? [])
  const close = useCallback((restore = true) => {
    setOpen(false)
    setQuery('')
    if (restore) triggerRef.current?.focus()
  }, [])
  const dismiss = useCallback(() => close(false), [close])
  useDismiss(rootRef, open, dismiss)

  const show = (at: 'first' | 'last') => {
    focusFirst.current = at
    setOpen(true)
  }

  // Fixed to the viewport, so a menu inside a scrolling table or card is never clipped. It flips when there is no
  // room on its side and stays 8 px clear of the screen edges.
  useLayoutEffect(() => {
    const trigger = triggerRef.current?.getBoundingClientRect()
    const menu = menuRef.current
    if (!open || !trigger || !menu) return
    menu.style.top = menu.style.left = '0px'
    // A transformed or contained ancestor moves and scales what "fixed" is measured from, so measure that too.
    // The entrance animation is off for the reading: it starts slightly smaller and higher.
    menu.style.animation = 'none'
    const origin = menu.getBoundingClientRect()
    menu.style.animation = ''
    const scale = menu.offsetWidth ? origin.width / menu.offsetWidth : 1
    const below = trigger.bottom + 4
    const above = trigger.top - origin.height - 8
    const fitsBelow = below + origin.height <= window.innerHeight - 8
    const top = placement === 'top' ? (above >= 8 ? above : below) : (fitsBelow || above < 8 ? below : above)
    const left = align === 'end' ? trigger.right - origin.width : trigger.left
    const inside = Math.max(8, Math.min(left, window.innerWidth - origin.width - 8))
    menu.style.top = `${(top - origin.top) / scale}px`
    menu.style.left = `${(inside - origin.left) / scale}px`
  }, [open, align, placement, query])

  useEffect(() => {
    if (!open) return
    const onMove = (event: Event) => {
      if (event.target instanceof Node && menuRef.current?.contains(event.target)) return
      close(false)
    }
    window.addEventListener('resize', onMove)
    window.addEventListener('scroll', onMove, true)
    return () => {
      window.removeEventListener('resize', onMove)
      window.removeEventListener('scroll', onMove, true)
    }
  }, [open, close])

  useEffect(() => {
    if (!open || !focusFirst.current) return
    if (searchable) searchRef.current?.focus()
    else {
      const list = items()
      ;(focusFirst.current === 'first' ? list[0] : list[list.length - 1])?.focus()
    }
    focusFirst.current = null
  }, [open, searchable])

  // Count what survived the search so the empty message can show
  useLayoutEffect(() => {
    if (open) setEmpty(menuRef.current?.querySelector('[data-menu-item]') == null)
  }, [open, query, children])

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const list = items()
    const index = list.indexOf(document.activeElement as HTMLElement)
    const move = (to: number) => {
      event.preventDefault()
      list[(to + list.length) % list.length]?.focus()
    }
    if (event.key === 'ArrowDown') move(index + 1)
    else if (event.key === 'ArrowUp') move(index < 0 ? list.length - 1 : index - 1)
    else if (event.key === 'Home') move(0)
    else if (event.key === 'End') move(list.length - 1)
    else if (event.key === 'Escape') {
      event.preventDefault()
      close()
    } else if (event.key === 'Tab') close(false)
    else if (!searchable && event.key.length === 1 && /\S/.test(event.key)) {
      const start = index + 1
      const order = list.map((_, offset) => list[(start + offset) % list.length]!)
      order.find((item) => item.textContent?.trim().toLowerCase().startsWith(event.key.toLowerCase()))?.focus()
    }
  }

  return (
    <MenuContext.Provider value={{ query, close }}>
      <div
        ref={(node) => {
          rootRef.current = node
          if (typeof forwardedRef === 'function') forwardedRef(node)
          else if (forwardedRef) forwardedRef.current = node
        }}
        className={cx('li-menu-root', className)}
        data-align={align}
      >
        <button
          ref={triggerRef}
          type="button"
          id={`${id}-trigger`}
          className={cx('li-menu-trigger', trigger == null && 'li-menu-trigger-icon', triggerClassName)}
          // Icon triggers get the label as their name; a text trigger names itself
          aria-label={typeof trigger === 'string' ? undefined : label}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? `${id}-menu` : undefined}
          onClick={() => (open ? close(false) : show('first'))}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault()
              show(event.key === 'ArrowDown' ? 'first' : 'last')
            }
          }}
        >
          {trigger ?? <MoreIcon size={18} />}
        </button>
        {open ? (
          <div ref={menuRef} className="li-menu">
            {searchable ? (
              <div className="li-menu-search">
                <SearchIcon />
                <input
                  ref={searchRef}
                  type="text"
                  aria-label="Search actions"
                  placeholder="Search actions"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowDown') {
                      event.preventDefault()
                      items()[0]?.focus()
                    } else if (event.key === 'Enter') {
                      event.preventDefault()
                      items()[0]?.click()
                    } else if (event.key === 'Escape') {
                      event.preventDefault()
                      close()
                    }
                  }}
                />
              </div>
            ) : null}
            <div id={`${id}-menu`} role="menu" aria-label={label} className="li-menu-list" onKeyDown={onMenuKeyDown}>
              {children}
              {empty ? <div role="status" className="li-menu-empty">No actions match “{query}”</div> : null}
            </div>
          </div>
        ) : null}
      </div>
    </MenuContext.Provider>
  )
})

export interface MenuItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Leading icon. */
  icon?: ReactNode
  /** Keyboard shortcut shown on the right, such as "⌘D". */
  shortcut?: string
  /** Red text and tint, for destructive actions. Put them last, after a separator. */
  danger?: boolean
  /** Keeps the item visible but unavailable. */
  disabled?: boolean
  /** Text used by search when `children` is not a string. */
  textValue?: string
  /** Runs the action. The menu closes afterwards unless the handler calls `event.preventDefault()`. */
  onSelect?: (event: { preventDefault: () => void }) => void
  children: ReactNode
}

/** One action in a `Menu`. */
export function MenuItem({ icon, shortcut, danger, disabled, textValue, onSelect, children, className, onClick, onKeyDown, ...props }: MenuItemProps) {
  const { query, close } = useMenu('MenuItem')
  const text = textValue ?? (typeof children === 'string' ? children : '')
  if (!matches(query, text)) return null
  const activate = () => {
    if (disabled) return
    let keep = false
    onSelect?.({ preventDefault: () => { keep = true } })
    if (!keep) close()
  }
  return (
    <div
      role="menuitem"
      tabIndex={-1}
      data-menu-item=""
      className={cx('li-menu-item', className)}
      data-danger={danger || undefined}
      aria-disabled={disabled || undefined}
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) activate()
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented) return
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          activate()
        }
      }}
    >
      {icon ? <span className="li-menu-icon">{icon}</span> : null}
      <span className="li-menu-label">{children}</span>
      {shortcut ? <kbd className="li-menu-shortcut">{shortcut}</kbd> : null}
    </div>
  )
}

export interface MenuCheckboxItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  textValue?: string
  children: ReactNode
}

/** A toggle in a `Menu`, such as a visible column. The menu stays open so several can be changed. */
export function MenuCheckboxItem({ checked, onCheckedChange, disabled, textValue, children, className, onClick, onKeyDown, ...props }: MenuCheckboxItemProps) {
  const { query } = useMenu('MenuCheckboxItem')
  const text = textValue ?? (typeof children === 'string' ? children : '')
  if (!matches(query, text)) return null
  const toggle = () => !disabled && onCheckedChange(!checked)
  return (
    <div
      role="menuitemcheckbox"
      tabIndex={-1}
      data-menu-item=""
      aria-checked={checked}
      aria-disabled={disabled || undefined}
      className={cx('li-menu-item', className)}
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) toggle()
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented) return
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          toggle()
        }
      }}
    >
      <span className="li-menu-icon li-menu-check">{checked ? <CheckIcon /> : null}</span>
      <span className="li-menu-label">{children}</span>
    </div>
  )
}

export interface MenuGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Short heading shown above the group. */
  label: string
}

/** A labelled group of items. */
export function MenuGroup({ label, children, className, ...props }: MenuGroupProps) {
  const id = useId()
  const { query } = useMenu('MenuGroup')
  return (
    <div role="group" aria-labelledby={id} className={cx('li-menu-group', className)} {...props}>
      {query ? null : <div id={id} className="li-menu-group-label">{label}</div>}
      {children}
    </div>
  )
}

/** A hairline between groups. Hidden while searching. */
export function MenuSeparator() {
  const { query } = useMenu('MenuSeparator')
  return query ? null : <div role="separator" className="li-menu-separator" />
}
