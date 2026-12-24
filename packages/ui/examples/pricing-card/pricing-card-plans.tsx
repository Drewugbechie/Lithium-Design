import { Button, PricingCard } from '@lithium-design/ui'

/** Two plans */
export default function PricingCardPlansExample() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: 16, width: '100%', maxWidth: 560 }}>
      <PricingCard name="Starter" description="For trying things out" price="Free" features={['2 agents', '100 runs a month', 'Community help']} action={<Button variant="secondary">Start free</Button>} />
      <PricingCard name="Team" description="For work that repeats" price="£24" period="per person, per month" recommended features={['Unlimited agents', '5,000 runs a month', 'Approvals and run history', 'Help within a day']} action={<Button variant="primary">Choose Team</Button>} />
    </div>
  )
}
