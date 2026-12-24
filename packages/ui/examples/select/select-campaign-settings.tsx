import { Avatar, Select, StatusChip } from '@lithium-design/ui'

/** Campaign settings */
export default function SelectCampaignSettingsExample() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(16rem, 100%), 1fr))', gap: '1.25rem 1.5rem', width: '100%', maxWidth: '40rem' }}>
      <Select
        label="Status"
        defaultValue="live"
        options={[
          { value: 'draft', label: <StatusChip size="xs" status="unknown">Draft</StatusChip>, textValue: 'Draft' },
          { value: 'live', label: <StatusChip size="xs" status="success">Live</StatusChip>, textValue: 'Live' },
          { value: 'paused', label: <StatusChip size="xs" status="warning">Paused</StatusChip>, textValue: 'Paused' },
        ]}
      />
      <Select
        label="Owner"
        defaultValue="sam"
        description="Gets approval requests for this campaign"
        options={[
          { value: 'dana', label: 'Dana Hughes', leading: <Avatar name="Dana Hughes" size="sm" /> },
          { value: 'sam', label: 'Sam Reyes', leading: <Avatar name="Sam Reyes" size="sm" /> },
          { value: 'priya', label: 'Priya Nair', leading: <Avatar name="Priya Nair" size="sm" /> },
          { value: 'leo', label: 'Leo Martins', leading: <Avatar name="Leo Martins" size="sm" /> },
        ]}
      />
      <Select
        label="Payout model"
        defaultValue="commission"
        options={[
          { value: 'fixed', label: 'Fixed fee', description: 'One payment per post' },
          { value: 'commission', label: 'Commission', description: '10% of attributed sales' },
          { value: 'hybrid', label: 'Hybrid', description: 'Lower fee plus 5% commission' },
        ]}
      />
      <Select label="Reporting window" placeholder="Choose a window" error="Choose a reporting window" options={[
        { value: '7', label: 'Last 7 days' }, { value: '30', label: 'Last 30 days' }, { value: 'q', label: 'This quarter' },
      ]} />
    </div>
  )
}
