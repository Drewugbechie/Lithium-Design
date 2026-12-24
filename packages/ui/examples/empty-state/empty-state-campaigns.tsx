import { Button, EmptyState } from '@lithium-design/ui'

const FlagIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6 3.5a1 1 0 0 1 1 1V5h10.2a.8.8 0 0 1 .64 1.28L15.5 9.5l2.34 3.22a.8.8 0 0 1-.64 1.28H7v6.5a1 1 0 1 1-2 0v-16a1 1 0 0 1 1-1z" />
  </svg>
)

/** First run and inside a card */
export default function EmptyStateCampaignsExample() {
  return (
    <div style={{ display: 'grid', gap: 16, width: '100%', maxWidth: 480 }}>
      <EmptyState
        icon={<FlagIcon />}
        title="No campaigns yet"
        description="Create your first campaign and we will suggest creators who fit your brand."
        actions={
          <>
            <Button>Learn more</Button>
            <Button variant="primary">New campaign</Button>
          </>
        }
      />
      <EmptyState size="compact" title="No payouts this month" description="Approved posts are paid every Friday." actions={<Button size="sm">View schedule</Button>} />
    </div>
  )
}
