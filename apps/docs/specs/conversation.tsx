import {
  AssistantPanel, Attachment, Button, CalendarIcon, ChatThread, Citation, CodeBlock, ContextMeter, ConversationList, CopyButton, DiffView, EditIcon,
  GeneratedImage, IconButton, Message, MessageActions, ModelPicker, PaperclipIcon, PromptInput, PromptSuggestions, Reasoning, ResponseCompare, SourceList, Terminal,
  ThinkingIndicator, VoiceInput,
} from '@lithium-design/ui'
import { ClosableArtifact } from './live'
import type { Spec } from './types'

const w = (width: number) => ({ width, maxWidth: '100%' })
const models = [
  { value: 'deep', name: 'Deep', description: 'Hard problems and long documents', badge: 'Slower' },
  { value: 'balanced', name: 'Balanced', description: 'Everyday work' },
  { value: 'quick', name: 'Quick', description: 'Short answers, right away' },
]
const tools = <><IconButton size="sm" variant="ghost" aria-label="Attach a file" icon={<PaperclipIcon size={18} />} /><ModelPicker models={models} defaultValue="balanced" /></>
const policy = { title: 'Refund policy', href: '#refunds', site: 'Help centre', excerpt: 'Refunds are paid within 5 working days.' }
const handbook = { title: 'Staff handbook, section 4', href: '#handbook', site: 'Handbook' }
const levels = Array.from({ length: 28 }, (_, i) => Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)))
const ideas = [
  { title: 'Summarise this week', detail: 'Orders, refunds and what changed', icon: <CalendarIcon /> },
  { title: 'Draft a launch email', detail: 'In the voice of your last three', icon: <EditIcon /> },
]
const code = 'const left = total - refunded\nif (left <= 0) return null\nreturn refund(id, { amount: left })'
const hills = <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice"><rect width="200" height="200" fill="#dbeafe" /><circle cx="140" cy="62" r="22" fill="#fff" /><path d="M0 120q50-40 100 0t100-10v90H0z" fill="#93c5fd" /><path d="M0 150q60-40 110-5t90-15v70H0z" fill="#3b82f6" /></svg>

export const conversation: Record<string, Spec> = {
  'prompt-input': {
    columns: 2,
    variants: [
      { label: 'Simple', node: <div style={w(480)}><PromptInput placeholder="Ask anything" /></div> },
      { label: 'With tools', node: <div style={w(480)}><PromptInput placeholder="Ask anything" tools={tools} actions={<VoiceInput />} /></div> },
      { label: 'With attachments', node: <div style={w(480)}><PromptInput placeholder="Ask about this file" attachments={<Attachment name="q4-revenue.csv" meta="CSV · 84 KB" removable />} tools={tools} actions={<ContextMeter variant="ring" used={42000} limit={200000} />} hint="Check important facts. Answers can be wrong." /></div> },
    ],
    states: [
      { label: 'Empty', node: <div style={w(340)}><PromptInput placeholder="Ask anything" /></div> },
      { label: 'Focus', node: <div style={w(340)}><PromptInput placeholder="Ask anything" /></div>, force: ['focus'], target: 'textarea' },
      { label: 'Ready to send', node: <div style={w(340)}><PromptInput defaultValue="Which orders are late?" /></div> },
      { label: 'Reply streaming', node: <div style={w(340)}><PromptInput status="streaming" placeholder="Write your next message" /></div> },
      { label: 'Error', node: <div style={w(340)}><PromptInput defaultValue="Which orders are late?" error="You’re offline. Your message is saved." /></div> },
      { label: 'Disabled', node: <div style={w(340)}><PromptInput status="disabled" placeholder="You’ve reached this month’s limit" /></div> },
    ],
  },
  message: {
    columns: 2,
    variants: [
      { label: 'From a person', node: <div style={w(480)}><Message from="user">Which orders are late?</Message></div> },
      { label: 'From the AI', node: <div style={w(480)}><Message from="assistant" author="Lithium" time="14:02" actions={<MessageActions copyText="Three" />}><p>Three are late. Two are with the courier and one has the wrong postcode.</p></Message></div> },
      { label: 'Note', node: <div style={w(480)}><Message from="system">Switched to Deep. Earlier messages are kept.</Message></div> },
      { label: 'With a file', node: <div style={w(480)}><Message from="user" before={<Attachment name="orders.csv" meta="CSV · 12 KB" />}>Find the late ones in here.</Message></div> },
    ],
    states: [
      { label: 'Done', node: <Message from="assistant"><p>Three orders are late.</p></Message> },
      { label: 'Streaming', node: <Message from="assistant" status="streaming"><p>Three orders are</p></Message> },
      { label: 'Stopped', node: <Message from="assistant" status="stopped"><p>Three orders are</p></Message> },
      { label: 'Failed', node: <Message from="assistant" status="error" /> },
    ],
  },
  'chat-thread': {
    columns: 2,
    states: [
      { label: 'Conversation', node: <ChatThread label="Conversation" height={190}><Message from="user">Which orders are late?</Message><Message from="assistant"><p>Three are late.</p></Message></ChatThread> },
      { label: 'Reply on its way', node: <ChatThread label="Reply on its way" height={190} busy><Message from="user">Which orders are late?</Message><Message from="assistant"><ThinkingIndicator label="Checking orders" /></Message></ChatThread> },
    ],
  },
  'message-actions': {
    variants: [
      { label: 'Standard', node: <MessageActions copyText="Answer" /> },
      { label: 'With versions', node: <MessageActions copyText="Answer" version={2} versions={3} /> },
    ],
    states: [
      { label: 'Default', node: <MessageActions copyText="Answer" /> },
      { label: 'Hover', node: <MessageActions copyText="Answer" />, force: ['hover'] },
      { label: 'Rated good', node: <MessageActions copyText="Answer" defaultRating="good" /> },
      { label: 'Rated bad', node: <MessageActions copyText="Answer" defaultRating="bad" /> },
      { label: 'First version', node: <MessageActions copyText="Answer" version={1} versions={3} /> },
      { label: 'Focus', node: <MessageActions copyText="Answer" />, force: ['focus'] },
    ],
  },
  'thinking-indicator': {
    variants: [
      { label: 'Shimmer', node: <ThinkingIndicator label="Reading 4 files" /> },
      { label: 'Dots', node: <ThinkingIndicator variant="dots" /> },
    ],
    states: [
      { label: 'Just started', node: <ThinkingIndicator /> },
      { label: 'With time', node: <ThinkingIndicator label="Reading 4 files" elapsed="12 s" /> },
      { label: 'With detail', node: <ThinkingIndicator label="Reading 4 files" elapsed="18 s" detail="northwind.pdf" /> },
    ],
  },
  reasoning: {
    columns: 2,
    states: [
      { label: 'Closed', node: <Reasoning summary="Thought for 12 seconds"><p>The totals differ by £240.</p></Reasoning> },
      { label: 'Open', node: <Reasoning summary="Thought for 12 seconds" defaultOpen><p>The totals differ by £240, which is exactly the shipping on order 1182.</p></Reasoning> },
      { label: 'Still thinking', node: <Reasoning summary="Comparing the two totals" active><p>Checking shipping.</p></Reasoning> },
      { label: 'Focus', node: <Reasoning summary="Thought for 12 seconds"><p>The totals differ.</p></Reasoning>, force: ['focus'] },
    ],
  },
  citation: {
    columns: 2,
    variants: [
      { label: 'In a sentence', node: <span className="li-prose">Refunds take 5 working days <Citation index={1} source={policy} />.</span> },
      { label: 'Source list', node: <div style={w(380)}><SourceList sources={[policy, handbook]} /></div> },
    ],
    states: [
      { label: 'Default', node: <span className="li-prose">Paid within 5 days <Citation index={1} source={policy} /></span> },
      { label: 'Hover', node: <span className="li-prose">Paid within 5 days <Citation index={1} source={policy} /></span>, force: ['hover'] },
      { label: 'Focus', node: <span className="li-prose">Paid within 5 days <Citation index={1} source={policy} /></span>, force: ['focus'] },
      { label: 'Source hover', node: <SourceList sources={[policy, handbook]} />, force: ['hover'], target: 'li a' },
    ],
  },
  attachment: {
    variants: [
      { label: 'File', node: <Attachment name="Northwind contract.pdf" meta="PDF · 2.4 MB" /> },
      { label: 'Image', node: <Attachment kind="image" name="hills.png" meta="PNG · 640 KB" preview={hills} /> },
      { label: 'Code', node: <Attachment kind="code" name="checkout.ts" meta="Lines 40–62" /> },
      { label: 'Link', node: <Attachment kind="link" name="Pricing page" meta="example.com" /> },
    ],
    states: [
      { label: 'Ready', node: <Attachment name="contract.pdf" meta="PDF · 2.4 MB" removable /> },
      { label: 'Uploading', node: <Attachment name="contract.pdf" status="uploading" removable /> },
      { label: 'Failed', node: <Attachment name="archive.zip" status="error" errorText="ZIP can’t be read" removable /> },
      { label: 'Remove hover', node: <Attachment name="contract.pdf" meta="PDF · 2.4 MB" removable />, force: ['hover'] },
      { label: 'Long name', node: <Attachment name="Northwind master services agreement 2026.pdf" meta="PDF · 2.4 MB" removable /> },
      { label: 'Sent, no remove', node: <Attachment name="contract.pdf" meta="PDF · 2.4 MB" /> },
    ],
  },
  'prompt-suggestions': {
    columns: 2,
    variants: [
      { label: 'Cards', node: <div style={w(520)}><PromptSuggestions suggestions={ideas} /></div> },
      { label: 'List', node: <div style={w(420)}><PromptSuggestions layout="list" label="Ask next" suggestions={[{ title: 'Which customer is affected most?' }, { title: 'Draft an apology' }]} /></div> },
    ],
    states: [
      { label: 'Default', node: <PromptSuggestions suggestions={ideas.slice(0, 1)} /> },
      { label: 'Hover', node: <PromptSuggestions suggestions={ideas.slice(0, 1)} />, force: ['hover'] },
      { label: 'Focus', node: <PromptSuggestions suggestions={ideas.slice(0, 1)} />, force: ['focus'] },
      { label: 'List hover', node: <PromptSuggestions layout="list" suggestions={[{ title: 'Draft an apology' }]} />, force: ['hover'] },
    ],
  },
  'model-picker': {
    states: [
      { label: 'Closed', node: <ModelPicker models={models} defaultValue="balanced" /> },
      { label: 'Hover', node: <ModelPicker models={models} defaultValue="balanced" />, force: ['hover'] },
      { label: 'Focus', node: <ModelPicker models={models} defaultValue="balanced" />, force: ['focus'] },
      { label: 'Disabled', node: <ModelPicker models={models} defaultValue="balanced" disabled /> },
      { label: 'Open', node: <div style={w(290)}><ModelPicker models={models} defaultValue="balanced" placement="bottom" /></div>, open: true, wide: true, minHeight: 270 },
    ],
  },
  'voice-input': {
    states: [
      { label: 'Idle', node: <VoiceInput /> },
      { label: 'Listening', node: <div style={w(300)}><VoiceInput status="listening" levels={levels} duration="0:07" /></div> },
      { label: 'Silence', node: <div style={w(300)}><VoiceInput status="listening" duration="0:02" /></div> },
      { label: 'Writing it down', node: <div style={w(300)}><VoiceInput status="transcribing" levels={levels} /></div> },
      { label: 'Blocked', node: <div style={w(300)}><VoiceInput status="blocked" /></div> },
      { label: 'Focus', node: <VoiceInput />, force: ['focus'] },
    ],
  },
  'conversation-list': {
    states: [
      { label: 'Open chat', node: <div style={w(230)}><ConversationList value="1" groups={[{ label: 'Today', items: [{ id: '1', title: 'Late orders' }, { id: '2', title: 'Holiday rota' }] }]} /></div> },
      { label: 'Running and unread', node: <div style={w(230)}><ConversationList groups={[{ label: 'Today', items: [{ id: '1', title: 'Supplier research', state: 'running' }, { id: '2', title: 'Holiday rota', state: 'unread' }] }]} /></div> },
      { label: 'Focus', node: <div style={w(230)}><ConversationList groups={[{ label: 'Today', items: [{ id: '1', title: 'Late orders' }] }]} /></div>, force: ['focus'], target: 'li button' },
    ],
  },
  'response-compare': {
    columns: 2,
    states: [
      { label: 'Nothing chosen', node: <ResponseCompare responses={[{ id: 'a', label: 'Reply A', content: <p>Yes, within 30 days.</p> }]} /> },
      { label: 'Chosen', node: <ResponseCompare defaultValue="a" responses={[{ id: 'a', label: 'Reply A', content: <p>Yes, within 30 days.</p> }]} /> },
    ],
  },
  'assistant-panel': {
    columns: 2,
    states: [
      { label: 'Empty', node: <div style={w(340)}><AssistantPanel height={360} title="Assistant" context="Using this page" footer={<PromptInput placeholder="Ask about invoices" />}><PromptSuggestions layout="list" suggestions={[{ title: 'Which invoices are overdue?' }, { title: 'Draft a reminder' }]} /></AssistantPanel></div> },
      { label: 'Working', node: <div style={w(340)}><AssistantPanel height={360} title="Assistant" context="Using this page" state="working" footer={<PromptInput status="streaming" placeholder="Write your next message" />}><ChatThread label="Assistant working"><Message from="user">Which are overdue?</Message><Message from="assistant"><ThinkingIndicator label="Reading 24 invoices" /></Message></ChatThread></AssistantPanel></div> },
    ],
  },
  'code-block': {
    columns: 2,
    variants: [
      { label: 'Plain', node: <div style={w(480)}><CodeBlock language="TypeScript" code={code} /></div> },
      { label: 'Line numbers', node: <div style={w(480)}><CodeBlock title="refund.ts" code={code} lineNumbers /></div> },
      { label: 'Marked line', node: <div style={w(480)}><CodeBlock title="refund.ts" code={code} lineNumbers highlight={[2]} /></div> },
    ],
    states: [
      { label: 'Default', node: <CodeBlock title="Default" code={code} /> },
      { label: 'Focus', node: <CodeBlock title="Focus" code={code} />, force: ['focus'], target: 'pre' },
      { label: 'Copy hover', node: <CodeBlock title="Copy hover" code={code} />, force: ['hover'] },
      { label: 'Tall code scrolls', node: <CodeBlock title="Tall code" code={`${code}\n${code}\n${code}`} maxHeight={110} /> },
    ],
  },
  'diff-view': {
    columns: 2,
    variants: [
      { label: 'Code', node: <div style={w(480)}><DiffView title="refund.ts" startLine={12} lines={[{ type: 'same', text: 'const left = total - refunded' }, { type: 'remove', text: 'if (left < 0) return null' }, { type: 'add', text: 'if (left <= 0) return null' }]} /></div> },
      { label: 'Text', node: <div style={w(480)}><DiffView title="Opening line" format="text" lines={[{ type: 'remove', text: 'Items may be returned subject to conditions.' }, { type: 'add', text: 'Send anything back within 30 days.' }]} /></div> },
    ],
    states: [
      { label: 'To review', node: <DiffView title="To review" lines={[{ type: 'remove', text: 'days: 14' }, { type: 'add', text: 'days: 30' }]} actions={<><Button size="sm" variant="ghost">Undo</Button><Button size="sm">Keep</Button></>} /> },
      { label: 'Only added', node: <DiffView title="Only added" lines={[{ type: 'same', text: 'days: 30' }, { type: 'add', text: 'free: true' }]} /> },
    ],
  },
  terminal: {
    states: [
      { label: 'Running', node: <Terminal command="npm test" state="running" output="Checking 12 files" /> },
      { label: 'Finished', node: <Terminal command="npm test" output="12 passed" /> },
      { label: 'Failed', node: <Terminal command="npm test" state="failed" exitCode={1} output="1 failed" /> },
    ],
  },
  'artifact-panel': {
    columns: 2,
    states: [
      { label: 'Finished', node: <ClosableArtifact title="Returns policy" kind="Document" version={2} versions={2} actions={<CopyButton iconOnly value="Returns" label="Copy document" />}><div className="li-prose"><p>Send anything back within 30 days.</p></div></ClosableArtifact> },
      { label: 'Being written', node: <ClosableArtifact title="Returns policy" kind="Document" writing><div className="li-prose"><p>Send anything back<span className="li-caret" /></p></div></ClosableArtifact> },
    ],
  },
  'generated-image': {
    states: [
      { label: 'Making it', node: <GeneratedImage prompt="Calm hills at first light" status="generating" progress={64} /> },
      { label: 'Done', node: <GeneratedImage prompt="Calm hills at first light" alt="Blue hills under a pale sun">{hills}</GeneratedImage> },
      { label: 'Failed', node: <GeneratedImage prompt="Calm hills at first light" status="error" /> },
    ],
  },
}

