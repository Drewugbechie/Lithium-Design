import { Message } from '@lithium-design/ui'

/** Streaming, stopped and failed */
export default function MessageStatusesExample() {
  return (
    <div style={{ display: 'grid', gap: 24, width: '100%', maxWidth: 560 }}>
      <Message from="assistant" status="streaming"><p>Your busiest day was Thursday, with</p></Message>
      <Message from="assistant" status="stopped"><p>There are three ways to do this. The first</p></Message>
      <Message from="assistant" status="error" errorText="The connection dropped. Your message is safe, so try again." />
      <Message from="system">Switched to Deep. Earlier messages are kept.</Message>
    </div>
  )
}
