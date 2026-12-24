import { KeyboardKey } from '@lithium-design/ui'

/** Shortcuts */
export default function KeyboardKeyShortcutsExample() {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}><KeyboardKey keys={['⌘', 'K']} /><KeyboardKey keys={['⇧', '↵']} /><KeyboardKey keys={['Esc']} /><KeyboardKey keys={['⌘', 'S']} size="sm" /></div>
}
