'use client'

import { useState } from 'react'
import { MenuItem, MenuSeparator, SplitButton } from '@lithium/ui'

const check = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>

/** Post review */
export default function SplitButtonReviewExample() {
  const [approving, setApproving] = useState(false)
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '12rem' }}>
      <SplitButton
        subject="post"
        icon={check}
        loading={approving}
        loadingLabel="Approving"
        onClick={() => {
          setApproving(true)
          setTimeout(() => setApproving(false), 1500)
        }}
        menu={(
          <>
            <MenuItem>Request changes</MenuItem>
            <MenuItem>Schedule for later</MenuItem>
            <MenuItem shortcut="⌘L">Copy link</MenuItem>
            <MenuSeparator />
            <MenuItem danger>Reject post</MenuItem>
          </>
        )}
      >
        Approve post
      </SplitButton>
    </div>
  )
}
