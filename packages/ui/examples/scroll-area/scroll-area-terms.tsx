import { ScrollArea } from '@lithium-design/ui'

/** More below */
export default function ScrollAreaTermsExample() {
  return <div style={{ width: 320, maxWidth: '100%' }}><ScrollArea label="Release notes" height={180}><ul style={{ margin: 0, padding: '12px 16px', listStyle: 'none', display: 'grid', gap: 14 }}>{['Agents can be paused', 'Plans can be edited before they start', 'Runs show what they cost', 'Sources open in a new tab', 'Voice works on phones', 'Tables stack on small screens', 'Dark theme for charts'].map((note) => <li key={note}>{note}</li>)}</ul></ScrollArea></div>
}
