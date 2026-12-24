import {
  AgentCard, AgentFlow, AgentPlan, AgentStatus, AgentTable, ApprovalRequest, AutonomyControl, Button, CalendarIcon, ConnectorCard, ContextMeter, MemoryList, RunTrace,
  ToolCall, UsageCard, type StepState,
} from '@lithium-design/ui'
import { AskingAgent } from './live'
import type { Spec } from './types'

const w = (width: number) => ({ width, maxWidth: '100%' })
const step = (state: StepState, title: string, detail?: string) => ({ id: title, title, state, ...(detail ? { detail } : {}) })
const parts = [{ label: 'Files', tokens: 62000, color: 'blue' as const }, { label: 'Messages', tokens: 31000, color: 'teal' as const }, { label: 'Tools', tokens: 14000, color: 'purple' as const }]
const options = [{ value: 'net', label: 'After refunds', description: 'Matches last month' }, { value: 'gross', label: 'Before refunds', description: 'Matches the bank' }]
const details = [{ label: 'To', value: 'Priya Nair' }, { label: 'Amount', value: '£420.00' }]

export const agents: Record<string, Spec> = {
  'agent-status': {
    columns: 4,
    variants: [
      { label: '20 px', node: <AgentStatus state="working" size="xs" /> },
      { label: '24 px', node: <AgentStatus state="working" /> },
      { label: '36 px', node: <AgentStatus state="working" size="md" /> },
      { label: 'Own words', node: <AgentStatus state="waiting">Waiting for approval</AgentStatus> },
    ],
    states: (['idle', 'thinking', 'working', 'waiting', 'paused', 'done', 'failed'] as const).map((state) => ({ label: state[0]!.toUpperCase() + state.slice(1), node: <AgentStatus state={state} /> })),
  },
  'agent-card': {
    states: [
      { label: 'Ready', node: <AgentCard name="Invoice chaser" description="Finds overdue invoices." actions={<Button size="sm">Start</Button>} /> },
      { label: 'Working', node: <AgentCard name="Invoice chaser" description="Finds overdue invoices." state="working" tone="blue" activity="Reading 12 invoices" actions={<Button size="sm">Pause</Button>} /> },
      { label: 'Needs you', node: <AgentCard name="Refund checker" description="Checks each refund." state="waiting" tone="orange" activity="Wants to refund £420" actions={<Button size="sm" variant="primary">Review</Button>} /> },
      { label: 'Done', node: <AgentCard name="Image editor" description="Tidies product photos." state="done" tone="purple" activity="Tidied 86 photos" /> },
      { label: 'Failed', node: <AgentCard name="Stock keeper" description="Updates the stock sheet." state="failed" tone="teal" activity="The sheet is locked" actions={<Button size="sm">Try again</Button>} /> },
      { label: 'With facts', node: <AgentCard name="Researcher" description="Finds suppliers." tone="pink" stats={[{ label: 'Runs', value: '18' }, { label: 'Saved', value: '4 h' }]} /> },
    ],
  },
  'agent-table': {
    columns: 2,
    states: [
      { label: 'One needs you', node: <AgentTable label="One needs you" runs={[{ id: '1', task: 'Refund order 1182', agent: 'Refund checker', tone: 'orange', state: 'waiting', time: '2 min ago' }, { id: '2', task: 'Find suppliers', agent: 'Researcher', tone: 'blue', state: 'working', time: '6 min so far' }]} /> },
      { label: 'None need you', node: <AgentTable label="None need you" runs={[{ id: '1', task: 'Tidy photos', agent: 'Image editor', tone: 'purple', state: 'done', time: '1 h ago' }, { id: '2', task: 'Update stock', agent: 'Stock keeper', tone: 'teal', state: 'failed', time: '3 h ago' }]} /> },
    ],
  },
  'agent-plan': {
    columns: 2,
    states: [
      { label: 'Before it starts', node: <AgentPlan steps={[step('pending', 'Collect sales'), step('pending', 'Write the summary')]} actions={<><Button size="sm" variant="primary">Start</Button><Button size="sm" variant="ghost">Edit plan</Button></>} /> },
      { label: 'Running', node: <AgentPlan steps={[step('done', 'Collect sales', '1,284 orders'), step('running', 'Write the summary')]} /> },
      { label: 'Waiting and failed', node: <AgentPlan steps={[step('failed', 'Read web orders', 'The site did not answer'), step('waiting', 'Go on without them?')]} /> },
      { label: 'Skipped a step', node: <AgentPlan steps={[step('done', 'Collect sales'), step('skipped', 'Check returns', 'There were none')]} /> },
      { label: 'Folded', node: <AgentPlan defaultOpen={false} steps={[step('done', 'Collect sales'), step('done', 'Write the summary')]} /> },
      { label: 'Focus', node: <AgentPlan defaultOpen={false} steps={[step('pending', 'Collect sales')]} />, force: ['focus'] },
    ],
  },
  'tool-call': {
    columns: 2,
    states: [
      { label: 'Running', node: <ToolCall title="Searching your calendar" tool="calendar.search" state="running" icon={<CalendarIcon />} /> },
      { label: 'Done', node: <ToolCall title="Searched your calendar" tool="calendar.search" duration="0.6 s" icon={<CalendarIcon />} output="4 events" /> },
      { label: 'Open', node: <ToolCall title="Searched your calendar" duration="0.6 s" icon={<CalendarIcon />} input={'{ "day": "2026-12-14" }'} output="4 events" defaultOpen /> },
      { label: 'Failed', node: <ToolCall title="Could not book the room" state="failed" duration="1.4 s" output="Oak is taken until 15:00." defaultOpen /> },
      { label: 'Waiting for you', node: <ToolCall title="Wants to send an email" tool="mail.send" state="waiting" /> },
      { label: 'Hover', node: <ToolCall title="Searched your calendar" duration="0.6 s" output="4 events" />, force: ['hover'] },
    ],
  },
  'approval-request': {
    columns: 2,
    states: [
      { label: 'Normal', node: <ApprovalRequest title="Read the orders folder?" description="To find the late ones." rememberLabel="Always allow reading files" approveLabel="Allow" /> },
      { label: 'High risk', node: <ApprovalRequest title="Refund £420?" risk="high" details={details} approveLabel="Refund £420" /> },
      { label: 'Approved', node: <ApprovalRequest title="Refund £420?" details={details} status="approved" /> },
      { label: 'Denied', node: <ApprovalRequest title="Refund £420?" details={details} status="denied" /> },
      { label: 'Timed out', node: <ApprovalRequest title="Refund £420?" details={details} status="expired" /> },
    ],
  },
  'agent-question': {
    columns: 2,
    states: [
      { label: 'Asking', node: <div style={w(340)}><AskingAgent question="Which revenue figure?" options={options} /></div> },
      { label: 'Several answers', node: <div style={w(340)}><AskingAgent question="Which shops?" multiple allowOther={false} options={[{ value: '1', label: 'London' }, { value: '2', label: 'Leeds' }]} /></div> },
      { label: 'Option hover', node: <div style={w(340)}><AskingAgent question="Which figure?" allowOther={false} options={options} /></div>, force: ['hover'], target: 'label' },
      { label: 'Answered', node: <div style={w(340)}><AskingAgent question="Which revenue figure?" options={options} answer="After refunds" /></div> },
    ],
  },
  'autonomy-control': {
    columns: 2,
    states: [
      { label: 'Suggest only', node: <AutonomyControl defaultValue="suggest" /> },
      { label: 'Ask first', node: <AutonomyControl defaultValue="ask" /> },
      { label: 'On its own', node: <AutonomyControl defaultValue="auto" /> },
      { label: 'Disabled', node: <AutonomyControl defaultValue="ask" disabled /> },
    ],
  },
  'agent-flow': {
    columns: 2,
    states: [
      { label: 'In order', node: <AgentFlow label="In order" stages={[[{ id: '1', title: 'Reader', tone: 'blue', state: 'done' }], [{ id: '2', title: 'Writer', tone: 'teal', state: 'running' }]]} /> },
      { label: 'Waiting for a person', node: <AgentFlow label="Waiting for a person" stages={[[{ id: '1', title: 'Checker', tone: 'purple', state: 'done' }], [{ id: '2', title: 'You', kind: 'human', tone: 'orange', state: 'waiting' }]]} /> },
      { label: 'Two at once', node: <AgentFlow label="Two at once" stages={[[{ id: '1', title: 'Policy', tone: 'teal', state: 'done' }, { id: '2', title: 'Fraud', tone: 'purple', state: 'failed' }]]} /> },
      { label: 'Selected', node: <AgentFlow label="Selected" value="1" stages={[[{ id: '1', title: 'Reader', tone: 'blue', state: 'done' }]]} /> },
    ],
  },
  'run-trace': {
    columns: 2,
    states: [
      { label: 'Finished', node: <RunTrace label="Finished" spans={[{ id: '1', name: 'Agent', kind: 'agent', start: 0, duration: 3200 }, { id: '2', name: 'Plan', kind: 'model', start: 0, duration: 900, depth: 1 }, { id: '3', name: 'Search', kind: 'tool', start: 950, duration: 2100, depth: 1 }]} /> },
      { label: 'With a failure', node: <RunTrace label="With a failure" value="2" spans={[{ id: '1', name: 'Search', kind: 'tool', start: 0, duration: 700, state: 'failed' }, { id: '2', name: 'Search again', kind: 'tool', start: 750, duration: 1200 }]} /> },
    ],
  },
  'context-meter': {
    columns: 2,
    variants: [
      { label: 'Bar with parts', node: <div style={w(420)}><ContextMeter limit={200000} parts={parts} /></div> },
      { label: 'Bar', node: <div style={w(420)}><ContextMeter limit={200000} used={64000} /></div> },
      { label: 'Ring', node: <ContextMeter variant="ring" limit={200000} used={64000} /> },
    ],
    states: [
      { label: 'Plenty left', node: <ContextMeter limit={200000} used={64000} /> },
      { label: 'Nearly full', node: <ContextMeter limit={200000} used={170000} /> },
      { label: 'Full', node: <ContextMeter limit={200000} used={196000} /> },
      { label: 'Rings', node: <span className="li-row"><ContextMeter variant="ring" limit={100} used={32} /><ContextMeter variant="ring" limit={100} used={85} /><ContextMeter variant="ring" limit={100} used={98} /></span> },
    ],
  },
  'usage-card': {
    states: [
      { label: 'Plenty left', node: <UsageCard items={[{ label: 'Runs', used: 840, limit: 5000 }]} /> },
      { label: 'Nearly used', node: <UsageCard items={[{ label: 'Runs', used: 4300, limit: 5000 }]} action={<Button size="sm">Upgrade</Button>} /> },
      { label: 'Limit reached', node: <UsageCard items={[{ label: 'Runs', used: 5000, limit: 5000 }]} action={<Button size="sm" variant="primary">Upgrade</Button>} /> },
    ],
  },
  'memory-list': {
    columns: 2,
    states: [
      { label: 'With memories', node: <MemoryList items={[{ id: '1', text: 'You write in British English.', source: 'You said so on 3 Dec' }, { id: '2', text: 'Reports go to Dana.', source: 'From a chat on 28 Nov' }]} /> },
      { label: 'Empty', node: <MemoryList items={[]} /> },
    ],
  },
  'connector-card': {
    columns: 2,
    states: [
      { label: 'Available', node: <ConnectorCard name="Calendar" description="Find free time and add events." icon={<CalendarIcon size={20} />} /> },
      { label: 'Connecting', node: <ConnectorCard name="Calendar" description="Find free time and add events." icon={<CalendarIcon size={20} />} status="connecting" /> },
      { label: 'Connected', node: <ConnectorCard name="Calendar" description="Find free time and add events." icon={<CalendarIcon size={20} />} status="connected" permissions={['Read events', 'Add events']} /> },
      { label: 'Signed out', node: <ConnectorCard name="Calendar" description="Find free time and add events." icon={<CalendarIcon size={20} />} status="error" /> },
    ],
  },
}
