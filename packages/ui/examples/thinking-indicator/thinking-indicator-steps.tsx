import { ThinkingIndicator } from '@lithium-design/ui'

/** Named step and short wait */
export default function ThinkingIndicatorStepsExample() {
  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <ThinkingIndicator label="Reading 4 files" elapsed="12 s" detail="contracts/2026/northwind.pdf" />
      <ThinkingIndicator variant="dots" label="Writing a reply" />
    </div>
  )
}
