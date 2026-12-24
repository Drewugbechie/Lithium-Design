'use client'

import { useEffect, useState } from 'react'
import { Button, ChatThread, Message, ThinkingIndicator } from '@lithium-design/ui'

const reply = 'Three orders are late. Two are waiting on the courier and one has the wrong postcode. I can write to all three customers, or fix the postcode first and see if it ships today.'.split(' ')

/** Follows the reply as it arrives */
export default function ChatThreadLiveChatExample() {
  const [words, setWords] = useState(reply.length)
  const done = words >= reply.length
  useEffect(() => {
    if (done) return
    const timer = setTimeout(() => setWords(words + 1), words < 0 ? 400 : 70)
    return () => clearTimeout(timer)
  }, [words, done])
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'center', width: '100%', maxWidth: 560 }}>
      <ChatThread label="Chat about orders" height={320} busy={!done}>
        <Message from="user">What’s happening with this week’s orders?</Message>
        <Message from="assistant"><p>48 have shipped and 6 are being packed. Nothing is out of stock.</p></Message>
        <Message from="user">Are any of them late?</Message>
        <Message from="assistant" status={done ? 'done' : 'streaming'}>{words > 0 ? <p>{reply.slice(0, words).join(' ')}</p> : <ThinkingIndicator label="Checking orders" />}</Message>
      </ChatThread>
      <Button size="sm" variant="secondary" disabled={!done} onClick={() => setWords(-3)}>Play again</Button>
    </div>
  )
}
