import { createContext } from 'react'

/** What menu items need from the menu around them. Shared by Menu and ContextMenu. */
export const MenuContext = createContext<{ query: string; close: () => void } | null>(null)
