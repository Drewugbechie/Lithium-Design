import { Button, UsageCard } from '@lithium-design/ui'

/** Plan limits and cost */
export default function UsageCardPlanExample() {
  return <div style={{ width: '100%', maxWidth: 440 }}><UsageCard title="Team plan" period="Resets on 1 January" cost="£18.40" items={[{ label: 'Runs', used: 1840, limit: 5000 }, { label: 'Tokens', used: 8.6, limit: 10, unit: 'million' }]} action={<Button size="sm" variant="secondary">Set a spending limit</Button>} /></div>
}
