import { Citation, Message, MessageActions } from '@lithium-design/ui'

const source = { title: 'Refund policy', href: '#refunds', site: 'Help centre', excerpt: 'Refunds are paid within 5 working days.' }

/** Question and answer */
export default function MessageConversationExample() {
  return (
    <div style={{ display: 'grid', gap: 24, width: '100%', maxWidth: 560 }}>
      <Message from="user">How long do refunds take, and can I speed one up?</Message>
      <Message from="assistant" author="Lithium" time="14:02" actions={<MessageActions copyText="Refunds take up to 5 working days." />}>
        <p>Refunds are paid within <strong>5 working days</strong> of approval. <Citation index={1} source={source} /></p>
        <ul>
          <li>Card payments usually arrive in two or three.</li>
          <li>Bank transfers take the full five.</li>
        </ul>
        <p>You can’t speed up the bank, but approving it before 3 pm saves a day.</p>
      </Message>
    </div>
  )
}
