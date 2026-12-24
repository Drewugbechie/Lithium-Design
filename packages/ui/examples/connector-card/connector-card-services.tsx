'use client'

import { useState } from 'react'
import { CalendarIcon, ConnectorCard, DatabaseIcon } from '@lithium-design/ui'

/** Connected and available */
export default function ConnectorCardServicesExample() {
  const [status, setStatus] = useState<'available' | 'connecting' | 'connected'>('available')
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 480 }}>
      <ConnectorCard name="Calendar" description="Find free time and add events." icon={<CalendarIcon size={20} />} status="connected" permissions={['Read events', 'Add events']} />
      <ConnectorCard name="Orders database" description="Look up orders. It can’t change them." icon={<DatabaseIcon size={20} />} status={status} permissions={['Read orders']} onConnect={() => { setStatus('connecting'); setTimeout(() => setStatus('connected'), 1200) }} onManage={() => setStatus('available')} />
    </div>
  )
}
