'use client'

import { useState } from 'react'
import { Button, Dialog, TextField } from '@lithium-design/ui'

/** Short task with a field */
export default function DialogShortTaskExample() {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const send = () => {
    if (!/@.+\..+/.test(email)) {
      setError('Add the part after the @, like nairstudio.co')
      return
    }
    setOpen(false)
  }
  return (
    <>
      <Button variant="ink" onClick={() => setOpen(true)}>Invite a creator</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        size="md"
        showClose
        title="Invite a creator"
        description="They get an email with the Summer hydration brief and can accept from their phone."
        actions={(
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="ink" onClick={send}>Send invite</Button>
          </>
        )}
      >
        <TextField
          label="Email"
          type="email"
          autoFocus
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setError(undefined)
          }}
          {...(error ? { error } : {})}
        />
      </Dialog>
    </>
  )
}
