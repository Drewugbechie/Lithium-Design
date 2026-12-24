'use client'

import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { ChevronRightIcon, FileIcon, FolderIcon } from '../icons.js'
import { useValue } from '../use-value.js'

export interface TreeNode {
  id: string
  label: string
  icon?: ReactNode
  children?: TreeNode[]
}

export interface TreeViewProps {
  /** Names the tree: "Project files". */
  label: string
  nodes: TreeNode[]
  /** Id of the selected item. */
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  /** Ids open at the start. */
  defaultExpanded?: string[]
  className?: string
}

/** Nested items such as files or teams. Arrow keys open, close and move, as in any file browser. */
export function TreeView({ label, nodes, value, defaultValue = '', onValueChange, defaultExpanded = [], className }: TreeViewProps) {
  const ref = useRef<HTMLUListElement>(null)
  const [selected, setSelected] = useValue(value, defaultValue, onValueChange)
  const [expanded, setExpanded] = useState(() => new Set(defaultExpanded))
  const [active, setActive] = useState(selected || nodes[0]?.id)
  const toggle = (id: string, open: boolean) => setExpanded((now) => { const next = new Set(now); if (open) next.add(id); else next.delete(id); return next })
  const focus = (item: HTMLElement | null | undefined) => { if (item) { setActive(item.dataset.id); item.focus() } }

  const onKeyDown = (event: KeyboardEvent<HTMLLIElement>, node: TreeNode) => {
    if (event.target !== event.currentTarget) return
    const items = [...(ref.current?.querySelectorAll<HTMLElement>('[role="treeitem"]') ?? [])]
    const at = items.indexOf(event.currentTarget)
    const open = expanded.has(node.id)
    const parent = event.currentTarget.parentElement?.closest<HTMLElement>('[role="treeitem"]')
    const keys: Record<string, () => void> = {
      ArrowDown: () => focus(items[at + 1]),
      ArrowUp: () => focus(items[at - 1]),
      Home: () => focus(items[0]),
      End: () => focus(items[items.length - 1]),
      ArrowRight: () => (node.children && !open ? toggle(node.id, true) : node.children ? focus(items[at + 1]) : undefined),
      ArrowLeft: () => (node.children && open ? toggle(node.id, false) : focus(parent)),
      Enter: () => press(node),
      ' ': () => press(node),
    }
    const run = keys[event.key]
    if (!run) return
    event.preventDefault()
    run()
  }
  const press = (node: TreeNode) => {
    setActive(node.id)
    if (node.children) toggle(node.id, !expanded.has(node.id))
    else setSelected(node.id)
  }
  const branch = (list: TreeNode[], depth: number): ReactNode => list.map((node) => {
    const open = expanded.has(node.id)
    return (
      <li key={node.id} role="treeitem" data-id={node.id} aria-label={node.label} aria-level={depth + 1} aria-expanded={node.children ? open : undefined} aria-selected={node.children ? undefined : selected === node.id} tabIndex={active === node.id ? 0 : -1} onKeyDown={(event) => onKeyDown(event, node)}>
        <div className="li-tree-row" style={{ '--li-depth': depth } as CSSProperties} onClick={() => press(node)}>
          {node.children ? <ChevronRightIcon size={14} className="li-tree-chevron" /> : <span className="li-tree-gap" />}
          <span className="li-tree-icon">{node.icon ?? (node.children ? <FolderIcon /> : <FileIcon />)}</span><span className="li-truncate">{node.label}</span>
        </div>
        {node.children && open ? <ul role="group" className="li-plain-list">{branch(node.children, depth + 1)}</ul> : null}
      </li>
    )
  })
  return <ul ref={ref} role="tree" aria-label={label} className={cx('li-plain-list li-tree', className)}>{branch(nodes, 0)}</ul>
}
