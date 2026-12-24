import { AgentFlow } from '@lithium-design/ui'

/** Agents and a person */
export default function AgentFlowRefundsExample() {
  return (
    <AgentFlow
      label="Refund flow"
      stages={[
        [{ id: 'read', title: 'Reader', detail: 'Reads the request', tone: 'blue', state: 'done' }],
        [{ id: 'policy', title: 'Policy checker', detail: 'Checks the rules', tone: 'teal', state: 'done' }, { id: 'fraud', title: 'Fraud checker', detail: 'Looks for patterns', tone: 'purple', state: 'running' }],
        [{ id: 'you', title: 'You', detail: 'Approve over £200', kind: 'human', tone: 'orange', state: 'pending' }],
      ]}
    />
  )
}
