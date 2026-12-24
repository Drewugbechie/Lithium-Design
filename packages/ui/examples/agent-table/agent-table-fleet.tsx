import { AgentTable, Button } from '@lithium-design/ui'

/** Runs that need you come first */
export default function AgentTableFleetExample() {
  return (
    <div style={{ width: '100%', maxWidth: 680 }}>
      <AgentTable
        runs={[
          { id: '1', task: 'Refund order 1182', agent: 'Refund checker', tone: 'orange', state: 'waiting', detail: 'Wants to refund £420', time: '2 min ago', cost: '£0.04', action: <Button size="sm" variant="secondary">Review</Button> },
          { id: '2', task: 'Find three packaging suppliers', agent: 'Researcher', tone: 'blue', state: 'working', detail: 'Reading 14 sites', time: '6 min so far', cost: '£0.31' },
          { id: '3', task: 'Tidy the product photos', agent: 'Image editor', tone: 'purple', state: 'done', detail: '86 photos', time: '1 h ago', cost: '£1.12' },
          { id: '4', task: 'Update the stock sheet', agent: 'Stock keeper', tone: 'teal', state: 'failed', detail: 'The sheet is locked', time: '3 h ago', cost: '£0.02' },
        ]}
      />
    </div>
  )
}
