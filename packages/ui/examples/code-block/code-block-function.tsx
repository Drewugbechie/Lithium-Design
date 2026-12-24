import { CodeBlock } from '@lithium-design/ui'

const code = `import { refund } from './payments'

// Refund only what has not been refunded yet
export async function refundRest(order) {
  const left = order.total - order.refunded
  if (left <= 0) return null
  return refund(order.id, { amount: left, reason: "customer" })
}`

/** With line numbers and a marked line */
export default function CodeBlockFunctionExample() {
  return <div style={{ width: '100%', maxWidth: 560 }}><CodeBlock title="refund-rest.ts" code={code} lineNumbers highlight={[6]} /></div>
}
