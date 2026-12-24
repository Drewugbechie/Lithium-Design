'use client'

import { useState } from 'react'
import { Banner, Button } from '@lithium-design/ui'

/** Planned maintenance */
export default function BannerMaintenanceExample() {
  const [open, setOpen] = useState(true)
  if (!open) return <Button onClick={() => setOpen(true)}>Show the banner again</Button>
  return (
    <div style={{ width: '100%' }}>
      <Banner action={<a href="#status">Details</a>} onDismiss={() => setOpen(false)}>
        Scheduled maintenance on Saturday from 2 am to 3 am. Campaigns keep running.
      </Banner>
    </div>
  )
}
