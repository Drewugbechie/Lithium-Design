import {
  Alert, Avatar, AvatarGroup, Badge, Card, CardBody, CardHeader, Checkbox, Delta, IconTile, ProgressBar, SegmentedControl, Skeleton, Spinner,
  StatusChip, Switch, Tab, TabList, TabPanel, Tabs, TextField, Textarea, Tray,
} from '@lithium-design/ui'
import { Icon } from './icons'
import type { Spec } from './types'

const statuses = [
  { status: 'success', label: 'Live' },
  { status: 'info', label: 'In review' },
  { status: 'danger', label: 'Overdue' },
  { status: 'warning', label: 'Paused' },
  { status: 'unknown', label: 'Draft' },
] as const
const chips = (appearance: 'outline' | 'solid' | 'soft', size: 'md' | 'sm' | 'xs' = 'md') => (
  <div className="spec-row">{statuses.map(({ status, label }) => <StatusChip key={status} status={status} appearance={appearance} size={size}>{label}</StatusChip>)}</div>
)
const segments = [{ value: 'all', label: 'All campaigns' }, { value: 'active', label: 'Active' }, { value: 'action', label: 'Needs action', indicator: 'attention' as const }]
const field = { width: '100%', maxWidth: 280 }
const metric = (
  <Card>
    <CardHeader icon={<IconTile><Icon name="chart" /></IconTile>} title="Revenue" />
    <CardBody>
      <div style={{ fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>$18,420</div>
      <Delta value={24.1} unit="%" comparison="vs $14,850" />
    </CardBody>
  </Card>
)

export const core: Record<string, Spec> = {
  'status-chip': {
    variants: [
      { label: 'Outline', node: chips('outline') },
      { label: 'Solid', node: chips('solid') },
      { label: 'Soft', node: chips('soft') },
      { label: 'Sizes · md, sm, xs', node: <div className="spec-stack" style={{ alignItems: 'center' }}>{chips('outline', 'md')}{chips('outline', 'sm')}{chips('outline', 'xs')}</div> },
    ],
    states: [
      { label: 'Success', node: <StatusChip status="success">Live</StatusChip> },
      { label: 'Info', node: <StatusChip status="info">In review</StatusChip> },
      { label: 'Warning', node: <StatusChip status="warning">Paused</StatusChip> },
      { label: 'Danger', node: <StatusChip status="danger">Overdue</StatusChip> },
      { label: 'Unknown', node: <StatusChip status="unknown">Draft</StatusChip> },
      { label: 'Busy', node: <StatusChip status="warning" appearance="soft" busy>Working…</StatusChip> },
    ],
  },
  badge: {
    variants: [
      { label: 'Solid count', node: <Badge variant="solid">3<span className="li-visually-hidden"> unread messages</span></Badge> },
      { label: 'Outline count', node: <Badge>48</Badge> },
      { label: 'Tag', node: <div className="spec-row"><Badge shape="tag">51%</Badge><Badge shape="tag">10.5 US</Badge></div> },
    ],
    states: [
      { label: 'One digit', node: <Badge variant="solid">3</Badge> },
      { label: 'Two digits', node: <Badge variant="solid">48</Badge> },
      { label: 'Capped', node: <Badge variant="solid">99+</Badge> },
    ],
  },
  delta: {
    variants: [
      { label: 'Positive', node: <Delta value={24.1} unit="%" comparison="vs $14,850" /> },
      { label: 'Negative', node: <Delta value={-0.4} /> },
      { label: 'No change', node: <Delta value={0} /> },
      { label: 'Lower is better', node: <Delta value={-12} unit="%" lowerIsBetter comparison="cost per post" /> },
    ],
  },
  avatar: {
    variants: [
      { label: 'Person', node: <div className="spec-row"><Avatar name="Maria Bell" /><Avatar name="Sam Rotimi" tone="blue" /><Avatar name="Dana Hudson" tone="orange" /></div> },
      { label: 'Entity', node: <div className="spec-row"><Avatar name="Stir in strength" shape="square" tone="teal" /><Avatar name="Healthier every day" shape="square" tone="pink" /><Avatar name="Iron boost" shape="square" tone="purple" /></div> },
      { label: 'Sizes · sm, md, lg', node: <div className="spec-row"><Avatar name="Ada Okoro" size="sm" tone="teal" /><Avatar name="Ada Okoro" tone="teal" /><Avatar name="Ada Okoro" size="lg" tone="teal" /></div> },
      {
        label: 'Group',
        node: (
          <AvatarGroup max={3}>
            <Avatar name="Sam Rotimi" size="sm" tone="blue" /><Avatar name="Dana Hudson" size="sm" tone="orange" /><Avatar name="Ada Okoro" size="sm" tone="teal" />
            <Avatar name="Kim Tran" size="sm" /><Avatar name="Lee Park" size="sm" />
          </AvatarGroup>
        ),
      },
    ],
  },
  'text-field': {
    variants: [
      { label: 'Default', node: <div style={field}><TextField label="Campaign name" defaultValue="Stir in strength" description="Creators see this name." /></div> },
      { label: 'Prefix and suffix', node: <div style={field}><TextField label="Budget" defaultValue="4,000" leading="$" trailing="USD" /></div> },
      { label: 'Sunken search', node: <div style={field}><TextField label="Search creators" hideLabel appearance="sunken" placeholder="Search" leading={<Icon name="search" />} /></div> },
    ],
    states: [
      { label: 'Default', node: <div style={field}><TextField label="Campaign name" placeholder="Name your campaign" /></div> },
      { label: 'Hover', node: <div style={field}><TextField label="Campaign name" placeholder="Name your campaign" /></div>, force: ['hover'], target: 'input' },
      { label: 'Focus-visible', node: <div style={field}><TextField label="Campaign name" defaultValue="Stir in" /></div>, force: ['focus'], target: 'input' },
      { label: 'Filled', node: <div style={field}><TextField label="Campaign name" defaultValue="Stir in strength" /></div> },
      { label: 'Error', node: <div style={field}><TextField label="Budget" defaultValue="40" leading="$" error="Minimum budget is $100." /></div> },
      { label: 'Read only', node: <div style={field}><TextField label="Campaign ID" defaultValue="CMP-20931" readOnly /></div> },
      { label: 'Disabled', node: <div style={field}><TextField label="Campaign name" defaultValue="Stir in strength" disabled /></div> },
    ],
  },
  textarea: {
    variants: [
      { label: 'With counter', node: <div style={{ width: 360, maxWidth: '100%' }}><Textarea label="Brief for creators" description="Shown on the campaign page." maxLength={280} defaultValue="Show how you add one scoop to your morning routine. Keep it real, no scripts." /></div> },
      { label: 'Plain', node: <div style={{ width: 360, maxWidth: '100%' }}><Textarea label="Note to finance" placeholder="Anything they should know" /></div> },
    ],
    states: [
      { label: 'Default', node: <div style={field}><Textarea label="Brief" placeholder="What should creators show?" /></div> },
      { label: 'Hover', node: <div style={field}><Textarea label="Brief" placeholder="What should creators show?" /></div>, force: ['hover'], target: 'textarea' },
      { label: 'Focus-visible', node: <div style={field}><Textarea label="Brief" defaultValue="Show your morning" /></div>, force: ['focus'], target: 'textarea' },
      { label: 'Over the limit', node: <div style={field}><Textarea label="Headline" maxLength={20} defaultValue="Twenty grams of protein, every morning" /></div> },
      { label: 'Error', node: <div style={field}><Textarea label="Brief" error="Add a brief so creators know what to make." /></div> },
      { label: 'Disabled', node: <div style={field}><Textarea label="Brief" defaultValue="Locked after launch" disabled /></div> },
    ],
  },
  checkbox: {
    variants: [
      { label: 'Label only', node: <Checkbox label="Paid" defaultChecked /> },
      { label: 'With description', node: <Checkbox label="Email me weekly results" description="Sent every Monday at 9 am." defaultChecked /> },
      { label: 'Group', node: <div className="spec-stack"><Checkbox label="Select all creators" indeterminate description="2 of 3 selected" /><Checkbox label="Ada Okoro" defaultChecked /><Checkbox label="Sam Rotimi" defaultChecked /><Checkbox label="Kim Tran" /></div> },
    ],
    states: [
      { label: 'Unchecked', node: <Checkbox label="Unfulfilled" /> },
      { label: 'Hover', node: <Checkbox label="Unfulfilled" />, force: ['hover'], target: 'input' },
      { label: 'Focus-visible', node: <Checkbox label="Unfulfilled" />, force: ['focus'], target: 'input' },
      { label: 'Checked', node: <Checkbox label="Paid" defaultChecked /> },
      { label: 'Mixed', node: <Checkbox label="Select all" indeterminate /> },
      { label: 'Disabled', node: <Checkbox label="Archived" disabled /> },
      { label: 'Checked, disabled', node: <Checkbox label="Archived" defaultChecked disabled /> },
    ],
  },
  switch: {
    variants: [
      { label: 'With description', node: <Switch label="Auto-approve posts" defaultChecked description="Approve content from creators you have worked with before." /> },
      { label: 'Label only', node: <Switch label="Weekly digest" /> },
    ],
    states: [
      { label: 'Off', node: <Switch label="Weekly digest" /> },
      { label: 'Off · hover', node: <Switch label="Weekly digest" />, force: ['hover'], target: 'input' },
      { label: 'Focus-visible', node: <Switch label="Weekly digest" />, force: ['focus'], target: 'input' },
      { label: 'On', node: <Switch label="Weekly digest" defaultChecked /> },
      { label: 'On · hover', node: <Switch label="Weekly digest" defaultChecked />, force: ['hover'], target: 'input' },
      { label: 'Disabled', node: <Switch label="Weekly digest" disabled /> },
    ],
  },
  'segmented-control': {
    columns: 2,
    variants: [
      { label: 'Three options', node: <SegmentedControl aria-label="Campaign filter" options={segments} /> },
      { label: 'Two options', node: <SegmentedControl aria-label="Period" options={[{ value: 'week', label: 'This week' }, { value: 'month', label: 'This month' }]} /> },
    ],
    states: [
      { label: 'Option · hover', node: <SegmentedControl aria-label="Filter" options={segments} />, force: ['hover'], target: '.li-segment:nth-child(2) input' },
      { label: 'Focus-visible', node: <SegmentedControl aria-label="Filter" options={segments} />, force: ['focus'], target: '.li-segment:nth-child(2) input' },
      { label: 'Selected', node: <SegmentedControl aria-label="Filter" options={segments} defaultValue="active" /> },
      { label: 'Needs attention dot', node: <SegmentedControl aria-label="Filter" options={segments} defaultValue="action" /> },
    ],
  },
  tabs: {
    columns: 2,
    variants: [
      {
        label: 'Underline · with counts',
        node: (
          <Tabs defaultValue="overview">
            <TabList aria-label="Campaign sections"><Tab value="overview">Overview</Tab><Tab value="creators" count={48}>Creators</Tab><Tab value="content" count={7}>Content</Tab></TabList>
            <TabPanel value="overview">Budget, reach and revenue for this campaign.</TabPanel>
            <TabPanel value="creators">48 creators have joined.</TabPanel>
            <TabPanel value="content">7 posts are waiting for review.</TabPanel>
          </Tabs>
        ),
      },
      {
        label: 'Pill · switches display',
        node: (
          <Tabs defaultValue="grid" variant="pill">
            <TabList aria-label="Display"><Tab value="grid">Grid</Tab><Tab value="list">List</Tab></TabList>
            <TabPanel value="grid">Grid view</TabPanel>
            <TabPanel value="list">List view</TabPanel>
          </Tabs>
        ),
      },
    ],
    states: [
      { label: 'Tab · hover', node: <Tabs defaultValue="a"><TabList aria-label="Sections"><Tab value="a">Overview</Tab><Tab value="b">Creators</Tab></TabList></Tabs>, force: ['hover'], target: '[role="tab"]:nth-child(2)' },
      { label: 'Focus-visible', node: <Tabs defaultValue="a"><TabList aria-label="Sections"><Tab value="a">Overview</Tab><Tab value="b">Creators</Tab></TabList></Tabs>, force: ['focus'], target: '[role="tab"]:nth-child(2)' },
      { label: 'Selected', node: <Tabs defaultValue="b"><TabList aria-label="Sections"><Tab value="a">Overview</Tab><Tab value="b" count={48}>Creators</Tab></TabList></Tabs> },
      { label: 'Pill · hover', node: <Tabs defaultValue="a" variant="pill"><TabList aria-label="Display"><Tab value="a">Grid</Tab><Tab value="b">List</Tab></TabList></Tabs>, force: ['hover'], target: '[role="tab"]:nth-child(2)' },
    ],
  },
  alert: {
    variants: [
      { label: 'Info', node: <Alert title="Payouts run every Friday" action={<a href="#schedule">View schedule</a>}>Creators paid this week will see funds by Monday.</Alert> },
      { label: 'Success', node: <Alert tone="success" title="Shopify connected">Revenue from the last 30 days is now attributed.</Alert> },
      { label: 'Warning', node: <Alert tone="warning" title="Budget almost used" action={<a href="#funds">Add funds</a>}>Stir in strength has 4% of its budget left.</Alert> },
      { label: 'Danger', node: <Alert tone="danger" title="Payment failed">Your card was declined. Update it to keep campaigns live.</Alert> },
    ],
    states: [
      { label: 'Action · hover', node: <Alert tone="warning" title="Budget almost used" action={<a href="#funds">Add funds</a>}>4% of the budget is left.</Alert>, force: ['hover'], target: 'a', wide: true },
      { label: 'Action · focus-visible', node: <Alert tone="warning" title="Budget almost used" action={<a href="#funds">Add funds</a>}>4% of the budget is left.</Alert>, force: ['focus'], target: 'a', wide: true },
    ],
  },
  card: {
    variants: [
      { label: 'Raised, in a tray', node: <div style={{ width: 340, maxWidth: '100%' }}><Tray columns={1}>{metric}</Tray></div> },
      { label: 'Flat', node: <div style={{ width: 320, maxWidth: '100%' }}><Card elevation="flat"><CardHeader icon={<IconTile tone="blue"><Icon name="card" /></IconTile>} title="Balance" /><CardBody><div style={{ fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>$14.00</div></CardBody></Card></div> },
    ],
  },
  'progress-bar': {
    variants: [
      { label: 'Budget', node: <div style={{ width: 320, maxWidth: '100%' }}><ProgressBar label="Budget used" value={31} tone="budget" /></div> },
      { label: 'Count', node: <div style={{ width: 320, maxWidth: '100%' }}><ProgressBar label="Importing creators" value={340} max={500} valueText="340 of 500" /></div> },
      { label: 'Unknown length', node: <div style={{ width: 320, maxWidth: '100%' }}><ProgressBar label="Connecting to Shopify" /></div> },
    ],
    states: [
      { label: 'Under budget', node: <div style={{ width: '100%' }}><ProgressBar label="Budget used" value={31} tone="budget" /></div> },
      { label: 'Nearly used', node: <div style={{ width: '100%' }}><ProgressBar label="Budget used" value={82} tone="budget" /></div> },
      { label: 'Over 95%', node: <div style={{ width: '100%' }}><ProgressBar label="Budget used" value={96} tone="budget" /></div> },
      { label: 'Complete', node: <div style={{ width: '100%' }}><ProgressBar label="Import" value={500} max={500} valueText="500 of 500" tone="success" /></div> },
    ],
  },
  spinner: {
    variants: [
      { label: 'Sizes · sm, md, lg', node: <div className="spec-row"><Spinner size="sm" /><Spinner /><Spinner size="lg" /></div> },
      { label: 'With a label', node: <Spinner size="lg" label="Loading revenue" /> },
    ],
  },
  skeleton: {
    variants: [
      {
        label: 'Row',
        node: (
          <div role="status" aria-busy="true" aria-label="Loading campaigns" style={{ display: 'flex', alignItems: 'center', gap: 14, width: 420, maxWidth: '100%' }}>
            <Skeleton shape="circle" width={36} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}><Skeleton width="40%" /><Skeleton width="22%" height={10} /></div>
            <Skeleton shape="block" width={72} height={28} />
          </div>
        ),
      },
      { label: 'Block', node: <div style={{ width: 320, maxWidth: '100%' }}><Skeleton shape="block" height={120} /></div> },
      { label: 'Text lines', node: <div className="spec-stack" style={{ width: 320, maxWidth: '100%' }}><Skeleton width="90%" /><Skeleton width="70%" /><Skeleton width="40%" /></div> },
    ],
  },
}
