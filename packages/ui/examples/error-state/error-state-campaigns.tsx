'use client'

import { useState } from 'react'
import { Button, ErrorState } from '@lithium-design/ui'

/** Failed load, not found and no access */
export default function ErrorStateCampaignsExample() {
  const [retrying, setRetrying] = useState(false)
  const retry = () => {
    setRetrying(true)
    setTimeout(() => setRetrying(false), 1500)
  }
  return (
    <div style={{ display: 'grid', gap: 16, width: '100%', maxWidth: 480 }}>
      <ErrorState title="We could not load campaigns" onRetry={retry} retrying={retrying} actions={<Button>Status page</Button>} />
      <ErrorState kind="no-access" title="You do not have access to Payouts" description="Owners and finance admins can see payouts. Ask Maya Brooks for access." actions={<Button variant="ink">Request access</Button>} />
      <ErrorState size="compact" title="Could not load posts" description="Your data is safe. Try again in a moment." onRetry={retry} retrying={retrying} />
    </div>
  )
}
