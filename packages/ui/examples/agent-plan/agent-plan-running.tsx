import { AgentPlan } from '@lithium-design/ui'

/** In progress */
export default function AgentPlanRunningExample() {
  return (
    <div style={{ width: '100%', maxWidth: 460 }}>
      <AgentPlan
        title="Prepare the monthly report"
        steps={[
          { id: '1', title: 'Collect sales from all three shops', detail: '1,284 orders', state: 'done' },
          { id: '2', title: 'Check for missing days', detail: 'None missing', state: 'done' },
          { id: '3', title: 'Compare with last month', detail: 'Reading November', state: 'running' },
          { id: '4', title: 'Write the summary', state: 'pending' },
          { id: '5', title: 'Send it to the team', detail: 'Asks you first', state: 'pending' },
        ]}
      />
    </div>
  )
}
