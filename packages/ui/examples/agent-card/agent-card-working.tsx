import { AgentCard, Button, Menu, MenuItem } from '@lithium-design/ui'

/** Working, and waiting for you */
export default function AgentCardWorkingExample() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16, width: '100%', maxWidth: 640 }}>
      <AgentCard name="Invoice chaser" description="Finds overdue invoices and writes the reminders." state="working" activity="Reading 12 invoices" tone="blue" stats={[{ label: 'Runs this week', value: '18' }, { label: 'Time saved', value: '4.5 h' }]} actions={<Button size="sm" variant="secondary">Pause</Button>} menu={<Menu label="Actions for Invoice chaser"><MenuItem>Edit</MenuItem><MenuItem>View runs</MenuItem></Menu>} />
      <AgentCard name="Refund checker" description="Checks each refund against the policy." state="waiting" activity="Wants to refund £420 to Priya N." tone="orange" stats={[{ label: 'Runs this week', value: '63' }, { label: 'Time saved', value: '9 h' }]} actions={<Button size="sm" variant="primary">Review</Button>} />
    </div>
  )
}
