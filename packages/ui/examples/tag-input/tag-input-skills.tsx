import { TagInput } from '@lithium-design/ui'

/** Add and remove tags */
export default function TagInputSkillsExample() {
  return <div style={{ width: 380, maxWidth: '100%' }}><TagInput label="Skills" defaultValue={['Research', 'Copywriting']} placeholder="Add a skill" description="Press Enter after each one. Up to 6." max={6} /></div>
}
