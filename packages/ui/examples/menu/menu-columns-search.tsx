'use client'

import { useState } from 'react'
import { Menu, MenuCheckboxItem, MenuGroup } from '@lithium-design/ui'

const columns = ['Status', 'Budget used', 'Spend', 'Return', 'Owner', 'Start date', 'End date', 'Creators', 'Posts']

/** Checkable items with search */
export default function MenuColumnsSearchExample() {
  const [visible, setVisible] = useState(['Status', 'Budget used', 'Spend', 'Owner'])
  return (
    <Menu label="Choose columns" trigger="Columns" align="start" searchable>
      <MenuGroup label="Columns">
        {columns.map((column) => (
          <MenuCheckboxItem
            key={column}
            checked={visible.includes(column)}
            onCheckedChange={(on) => setVisible((list) => (on ? [...list, column] : list.filter((item) => item !== column)))}
          >
            {column}
          </MenuCheckboxItem>
        ))}
      </MenuGroup>
    </Menu>
  )
}
