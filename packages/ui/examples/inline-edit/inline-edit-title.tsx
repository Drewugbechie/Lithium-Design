import { InlineEdit } from '@lithium-design/ui'

/** Title and text */
export default function InlineEditTitleExample() {
  return <div style={{ display: 'grid', gap: 12, justifyItems: 'start', width: 320, maxWidth: '100%' }}><InlineEdit label="Project name" variant="title" defaultValue="Spring launch" /><InlineEdit label="Owner" defaultValue="Dana Hughes" /></div>
}
