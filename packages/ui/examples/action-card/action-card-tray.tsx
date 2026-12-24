import { ActionCard, Button, Tray } from '@lithium-design/ui'

const Glyph = ({ d }: { d: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

/** Tray of three */
export default function ActionCardTrayExample() {
  return (
    <Tray columns={3} style={{ width: '100%' }}>
      <ActionCard
        title="Available to spend"
        icon={<Glyph d="M4 12V5a1 1 0 0 1 1-1h7l8 8-8 8z M8.5 8.5h.01" />}
        value="$14.00"
        context="Covers 0 of 22 pending approvals"
        contextTone="warning"
        action={<Button variant="ink">Add funds</Button>}
      />
      <ActionCard title="Content awaiting approval" tone="orange" icon={<Glyph d="M7 3h7l5 5v13H7z M14 3v5h5" />} value="07" unit="assets" context="2 are due to post today" action={<Button>Open queue</Button>} />
      <ActionCard title="Applications to review" tone="teal" icon={<Glyph d="M16 19v-1a4 4 0 0 0-8 0v1 M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />} value="22" unit="creators" context="4 have waited more than 5 days" action={<Button>Review</Button>} />
    </Tray>
  )
}
