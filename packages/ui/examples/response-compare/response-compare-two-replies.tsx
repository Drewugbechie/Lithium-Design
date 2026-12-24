import { ResponseCompare } from '@lithium-design/ui'

/** Two replies, one choice */
export default function ResponseCompareTwoRepliesExample() {
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <ResponseCompare
        responses={[
          { id: 'a', label: 'Reply A', meta: '1.1 s', content: <p>Yes. Send it back within 30 days and we’ll refund you in full.</p> },
          { id: 'b', label: 'Reply B', meta: '2.4 s', content: <><p>Yes, if it’s unused and within 30 days.</p><p>Start from your order page. Postage is free.</p></> },
        ]}
      />
    </div>
  )
}
