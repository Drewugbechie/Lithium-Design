import { DiffView } from '@lithium-design/ui'

/** A change to writing */
export default function DiffViewTextChangeExample() {
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <DiffView title="Returns page, first paragraph" format="text" lines={[{ type: 'remove', text: 'Items may be returned subject to the conditions set out below.' }, { type: 'add', text: 'Send anything back within 30 days for a full refund.' }]} />
    </div>
  )
}
