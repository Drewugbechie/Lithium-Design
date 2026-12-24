import { ModelPicker } from '@lithium-design/ui'

/** Models described by what they do best */
export default function ModelPickerModelsExample() {
  return (
    <div style={{ minHeight: 240, display: 'flex' }}>
      <ModelPicker
        placement="bottom"
        defaultValue="balanced"
        models={[
          { value: 'deep', name: 'Deep', description: 'Hard problems and long documents', badge: 'Slower' },
          { value: 'balanced', name: 'Balanced', description: 'Everyday work' },
          { value: 'quick', name: 'Quick', description: 'Short answers, right away' },
          { value: 'private', name: 'On device', description: 'Not set up yet', disabled: true },
        ]}
      />
    </div>
  )
}
