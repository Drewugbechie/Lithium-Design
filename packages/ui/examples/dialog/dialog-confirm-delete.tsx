'use client'

import { useState } from 'react'
import { Button, Dialog } from '@lithium-design/ui'

const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
  </svg>
)

/** Destructive confirmation */
export default function DialogConfirmDeleteExample() {
  const [open, setOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const confirm = () => {
    setDeleting(true)
    setTimeout(() => {
      setDeleting(false)
      setOpen(false)
    }, 1200)
  }
  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>Delete campaign</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        tone="danger"
        icon={<TrashIcon />}
        dismissible={!deleting}
        title="Delete Iron boost Q3?"
        description="This removes the campaign, its brief and 14 draft posts. Creators have not been paid, so no payouts change. You can't undo this."
        actions={(
          <>
            <Button variant="secondary" onClick={() => setOpen(false)} disabled={deleting}>Cancel</Button>
            <Button variant="danger" onClick={confirm} loading={deleting}>{deleting ? 'Deleting' : 'Delete campaign'}</Button>
          </>
        )}
      />
    </>
  )
}
