import { KanbanCard } from '@lithium-design/ui'

const Video = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 6h11v12H4z M15 10l5-3v10l-5-3" />
  </svg>
)
const Doc = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 3h7l5 5v13H7z M14 3v5h5" />
  </svg>
)

const column = { width: 300, padding: 10, display: 'flex', flexDirection: 'column', gap: 8, borderRadius: 16, background: 'var(--li-color-bg-tray)', border: '1px solid var(--li-color-border-default)' } as const
const heading = { margin: '2px 4px 4px', fontSize: 13, fontWeight: 500 } as const

/** Two columns of a board */
export default function KanbanCardBoardExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, alignItems: 'flex-start' }}>
      <section style={column} aria-label="To film">
        <h3 style={heading}>To film</h3>
        <KanbanCard
          title="Film unboxing reel"
          href="#cam-142"
          reference="CAM-142"
          icon={<Video />}
          tone="orange"
          meta={[
            { label: 'Creator', value: 'Dana Hughes' },
            { label: 'Due', value: '21 Mar' },
            { label: 'Budget', value: '$420' },
          ]}
          comments={3}
          files={2}
          owner="Dana Hughes"
        />
      </section>
      <section style={column} aria-label="In review">
        <h3 style={heading}>In review</h3>
        <KanbanCard title="Write the Q3 brief" href="#cam-138" reference="CAM-138" icon={<Doc />} meta={[{ label: 'Owner', value: 'Maya Brooks' }, { label: 'Due', value: '18 Mar' }]} comments={7} owner="Maya Brooks" />
      </section>
    </div>
  )
}
