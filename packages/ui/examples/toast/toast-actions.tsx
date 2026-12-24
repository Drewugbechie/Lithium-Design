'use client'

import { Button, ToastProvider, useToast } from '@lithium-design/ui'

function Triggers() {
  const toast = useToast()
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
      <Button variant="secondary" onClick={() => toast.show({ message: 'Link copied' })}>Copy link</Button>
      <Button variant="secondary" onClick={() => toast.show({ message: 'Summer hydration paused', tone: 'success', action: { label: 'Undo', onClick: () => {} } })}>Pause campaign</Button>
      <Button
        variant="secondary"
        onClick={() => {
          const id = toast.show({ message: 'Exporting 248 rows', tone: 'loading' })
          setTimeout(() => toast.update(id, { message: 'Export ready', tone: 'success', action: { label: 'Download', onClick: () => {} } }), 1800)
        }}
      >
        Export rows
      </Button>
      <Button variant="secondary" onClick={() => toast.show({ message: 'Could not send 3 invites', tone: 'error', action: { label: 'Retry', onClick: () => {} } })}>Send invites</Button>
    </div>
  )
}

/** Success, undo, progress and error */
export default function ToastActionsExample() {
  return (
    <ToastProvider>
      <Triggers />
    </ToastProvider>
  )
}
