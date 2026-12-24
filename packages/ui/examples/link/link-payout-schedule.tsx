import { Link } from '@lithium-design/ui'

/** Inline, standalone and external */
export default function LinkPayoutScheduleExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '36rem', fontSize: '0.875rem', color: 'var(--li-color-text-secondary)' }}>
      <p style={{ margin: 0, lineHeight: 1.6 }}>
        Creators approved by Wednesday are paid on Friday. Read the <Link href="#">payout terms</Link> for holidays and failed transfers.
      </p>
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        <Link href="#" variant="standalone">View past payouts</Link>
        <Link href="https://status.stripe.com" variant="standalone" external>Stripe status</Link>
      </div>
    </div>
  )
}
