'use client'

import { Menu, MenuItem, MenuSeparator } from '@lithium-design/ui'

const icon = (d: string) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)

/** Row actions */
export default function MenuRowActionsExample() {
  return (
    <Menu label="Actions for Summer hydration">
      <MenuItem icon={icon('M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4')} shortcut="E">Edit campaign</MenuItem>
      <MenuItem icon={icon('M8 8h12v12H8zM16 8V4H4v12h4')} shortcut="⌘D">Duplicate</MenuItem>
      <MenuItem icon={icon('M12 4v11M7 9l5-5 5 5M5 14v5h14v-5')}>Share report</MenuItem>
      <MenuSeparator />
      <MenuItem icon={icon('M9 5v14M15 5v14')}>Pause</MenuItem>
      <MenuItem icon={icon('M3 4h18v5H3zM5 9v11h14V9M10 13h4')} disabled>Archive</MenuItem>
      <MenuSeparator />
      <MenuItem icon={icon('M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3')} danger>Delete</MenuItem>
    </Menu>
  )
}
