import { AgentStatus } from '@lithium-design/ui'

/** Every state */
export default function AgentStatusAllExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <AgentStatus state="idle" /><AgentStatus state="thinking" /><AgentStatus state="working" /><AgentStatus state="waiting" /><AgentStatus state="paused" /><AgentStatus state="done" /><AgentStatus state="failed" />
    </div>
  )
}
