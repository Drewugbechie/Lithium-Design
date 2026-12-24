'use client'

import { useState } from 'react'
import { ApprovalRequest, Button } from '@lithium-design/ui'

/** Before something is sent */
export default function ApprovalRequestSendEmailExample() {
  const [status, setStatus] = useState<'pending' | 'approved' | 'denied'>('pending')
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start', width: '100%', maxWidth: 480 }}>
      <ApprovalRequest title="Send this email to 48 customers?" description="It goes out straight away and can’t be taken back." risk="high" status={status} approveLabel="Send 48 emails" denyLabel="Don’t send" details={[{ label: 'To', value: 'Customers with a late order' }, { label: 'Subject', value: 'Your order is on its way' }, { label: 'From', value: 'orders@example.com' }]} onApprove={() => setStatus('approved')} onDeny={() => setStatus('denied')} />
      {status === 'pending' ? null : <Button size="sm" variant="ghost" onClick={() => setStatus('pending')}>Ask again</Button>}
    </div>
  )
}
