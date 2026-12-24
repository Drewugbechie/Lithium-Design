'use client'

import { useState } from 'react'
import { Button, DiffView } from '@lithium-design/ui'

/** Review a change */
export default function DiffViewCodeChangeExample() {
  const [kept, setKept] = useState<boolean>()
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <DiffView
        title="checkout.ts"
        startLine={41}
        actions={kept === undefined ? <><Button size="sm" variant="ghost" onClick={() => setKept(false)}>Undo</Button><Button size="sm" variant="secondary" onClick={() => setKept(true)}>Keep</Button></> : <Button size="sm" variant="ghost" onClick={() => setKept(undefined)}>{kept ? 'Kept' : 'Undone'}</Button>}
        lines={[
          { type: 'same', text: 'export function total(basket) {' },
          { type: 'remove', text: '  return basket.items.reduce((sum, i) => sum + i.price, 0)' },
          { type: 'add', text: '  const goods = basket.items.reduce((sum, i) => sum + i.price * i.count, 0)' },
          { type: 'add', text: '  return goods + basket.shipping' },
          { type: 'same', text: '}' },
        ]}
      />
    </div>
  )
}
