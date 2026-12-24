import { Avatar, Button, FilterChip, IconButton, Link, MenuItem, MenuSeparator, SplitButton, SuggestionChip, Tooltip } from '@lithium-design/ui'
import { Icon } from './icons'
import { RemovableChip, Reveal } from './live'
import type { Spec } from './types'

const check = <Icon name="check" />
const reviewMenu = (
  <>
    <MenuItem>Request changes</MenuItem>
    <MenuItem>Schedule for later</MenuItem>
    <MenuItem shortcut="⌘L">Copy link</MenuItem>
    <MenuSeparator />
    <MenuItem danger>Reject post</MenuItem>
  </>
)
const split = (props: { loading?: boolean; disabled?: boolean; icon?: boolean } = {}) => (
  <SplitButton subject="post" {...(props.icon === false ? {} : { icon: check })} loading={props.loading ?? false} loadingLabel="Approving" disabled={props.disabled ?? false} menu={reviewMenu}>Approve post</SplitButton>
)

export const actions: Record<string, Spec> = {
  button: {
    variants: [
      { label: 'Primary', node: <Button variant="primary" leadingIcon={<Icon name="plus" />}>New campaign</Button> },
      { label: 'Ink', node: <Button variant="ink">Add funds</Button> },
      { label: 'Secondary', node: <Button leadingIcon={<Icon name="download" />}>Export</Button> },
      { label: 'Ghost', node: <Button variant="ghost">Skip</Button> },
      { label: 'Danger', node: <Button variant="danger">Delete campaign</Button> },
      { label: 'Sizes · sm, md, lg', node: <div className="spec-row"><Button size="sm">Review</Button><Button>Review</Button><Button size="lg">Review</Button></div> },
    ],
    states: [
      { label: 'Default', node: <Button variant="primary">Publish</Button> },
      { label: 'Hover', node: <Button variant="primary">Publish</Button>, force: ['hover'] },
      { label: 'Focus-visible', node: <Button variant="primary">Publish</Button>, force: ['focus'] },
      { label: 'Pressed', node: <Button variant="primary">Publish</Button>, force: ['hover', 'active'] },
      { label: 'Loading', node: <Button variant="primary" loading>Publishing</Button> },
      { label: 'Disabled', node: <Button variant="primary" disabled>Publish</Button> },
      { label: 'Secondary · hover', node: <Button>Export</Button>, force: ['hover'] },
      { label: 'Ghost · hover', node: <Button variant="ghost">Skip</Button>, force: ['hover'] },
    ],
  },
  'icon-button': {
    variants: [
      { label: 'Secondary', node: <IconButton aria-label="Refresh data" icon={<Icon name="refresh" />} /> },
      { label: 'Ghost', node: <IconButton aria-label="More options" variant="ghost" icon={<Icon name="more" />} /> },
      { label: 'Round', node: <IconButton aria-label="Notifications" shape="round" icon={<Icon name="bell" />} /> },
      { label: 'Sizes · sm, md, lg', node: <div className="spec-row"><IconButton size="sm" aria-label="Filter" icon={<Icon name="filter" />} /><IconButton aria-label="Filter" icon={<Icon name="filter" />} /><IconButton size="lg" aria-label="Filter" icon={<Icon name="filter" />} /></div> },
    ],
    states: [
      { label: 'Default', node: <IconButton aria-label="Refresh data" icon={<Icon name="refresh" />} /> },
      { label: 'Hover', node: <IconButton aria-label="Refresh data" icon={<Icon name="refresh" />} />, force: ['hover'] },
      { label: 'Focus-visible', node: <IconButton aria-label="Refresh data" icon={<Icon name="refresh" />} />, force: ['focus'] },
      { label: 'Ghost · hover', node: <IconButton aria-label="More options" variant="ghost" icon={<Icon name="more" />} />, force: ['hover'] },
      { label: 'Disabled', node: <IconButton aria-label="Refresh data" icon={<Icon name="refresh" />} disabled /> },
    ],
  },
  'split-button': {
    variants: [
      { label: 'Icon and label', node: split() },
      { label: 'Label only', node: split({ icon: false }) },
    ],
    states: [
      { label: 'Default', node: split() },
      { label: 'Hover · main', node: split(), force: ['hover'], target: 'button:first-of-type' },
      { label: 'Hover · menu', node: split(), force: ['hover'], target: 'button[aria-haspopup]' },
      { label: 'Focus-visible · main', node: split(), force: ['focus'], target: 'button:first-of-type' },
      { label: 'Loading', node: split({ loading: true }) },
      { label: 'Disabled', node: split({ disabled: true }) },
      { label: 'Open · menu above', node: <div style={{ paddingTop: 170 }}>{split()}</div>, open: true, target: 'button[aria-haspopup]', wide: true },
    ],
  },
  'suggestion-chip': {
    variants: [
      { label: 'Single', node: <SuggestionChip>Shorten to two sentences</SuggestionChip> },
      { label: 'A row of up to three', node: <div className="spec-row"><SuggestionChip>Shorten to two sentences</SuggestionChip><SuggestionChip>Add hashtags</SuggestionChip><SuggestionChip>Translate to Spanish</SuggestionChip></div> },
    ],
    states: [
      { label: 'Default', node: <SuggestionChip>Add hashtags</SuggestionChip> },
      { label: 'Hover', node: <SuggestionChip>Add hashtags</SuggestionChip>, force: ['hover'] },
      { label: 'Pressed', node: <SuggestionChip>Add hashtags</SuggestionChip>, force: ['hover', 'active'] },
      { label: 'Focus-visible', node: <SuggestionChip>Add hashtags</SuggestionChip>, force: ['focus'] },
      { label: 'Working', node: <SuggestionChip loading>Adding hashtags</SuggestionChip> },
      { label: 'Disabled', node: <SuggestionChip disabled>Translate to Spanish</SuggestionChip> },
    ],
  },
  link: {
    variants: [
      { label: 'Inline', node: <p style={{ margin: 0, maxWidth: '30rem', fontSize: 14, lineHeight: 1.6, color: 'var(--li-color-text-secondary)' }}>Creators approved by Wednesday are paid on Friday. Read the <Link href="#terms">payout terms</Link> for holidays.</p> },
      { label: 'Standalone', node: <Link href="#payouts" variant="standalone">View past payouts</Link> },
      { label: 'External', node: <Link href="https://status.stripe.com" variant="standalone" external>Stripe status</Link> },
    ],
    states: [
      { label: 'Default', node: <Link href="#terms">payout terms</Link> },
      { label: 'Hover', node: <Link href="#terms">payout terms</Link>, force: ['hover'] },
      { label: 'Focus-visible', node: <Link href="#terms">payout terms</Link>, force: ['focus'] },
      { label: 'Standalone hover', node: <Link href="#payouts" variant="standalone">View past payouts</Link>, force: ['hover'] },
    ],
  },
  'filter-chip': {
    variants: [
      { label: 'Label only', node: <div className="spec-row"><FilterChip defaultPressed>Active</FilterChip><FilterChip>Paused</FilterChip></div> },
      {
        label: 'With counts, in a wrapping row',
        node: (
          <div role="group" aria-label="Filters" className="spec-row">
            <FilterChip count={48} defaultPressed>Active</FilterChip><FilterChip count={126} defaultPressed>Instagram</FilterChip>
            <FilterChip count={64}>TikTok</FilterChip><FilterChip count={18}>YouTube</FilterChip>
            <Button variant="ghost" size="sm">Clear all</Button>
          </div>
        ),
      },
    ],
    states: [
      { label: 'Off', node: <FilterChip count={64}>TikTok</FilterChip> },
      { label: 'Off · hover', node: <FilterChip count={64}>TikTok</FilterChip>, force: ['hover'] },
      { label: 'Off · pressed', node: <FilterChip count={64}>TikTok</FilterChip>, force: ['hover', 'active'] },
      { label: 'Focus-visible', node: <FilterChip count={64}>TikTok</FilterChip>, force: ['focus'] },
      { label: 'On', node: <FilterChip count={126} defaultPressed>Instagram</FilterChip> },
      { label: 'On · hover', node: <FilterChip count={126} defaultPressed>Instagram</FilterChip>, force: ['hover'] },
      { label: 'On · focus-visible', node: <FilterChip count={126} defaultPressed>Instagram</FilterChip>, force: ['focus'] },
      { label: 'Disabled', node: <FilterChip count={0} disabled>Snapchat</FilterChip> },
    ],
  },
  'input-chip': {
    variants: [
      { label: 'With avatar', node: <RemovableChip label="Dana Hughes" avatar={<Avatar name="Dana Hughes" size="sm" />} /> },
      { label: 'Text only', node: <RemovableChip label="nairstudio.co" /> },
    ],
    states: [
      { label: 'Default', node: <RemovableChip label="Sam Reyes" avatar={<Avatar name="Sam Reyes" size="sm" />} /> },
      { label: 'Hover · remove', node: <RemovableChip label="Sam Reyes" avatar={<Avatar name="Sam Reyes" size="sm" />} />, force: ['hover'] },
      { label: 'Focus-visible · remove', node: <RemovableChip label="Sam Reyes" avatar={<Avatar name="Sam Reyes" size="sm" />} />, force: ['focus'] },
      { label: 'Disabled', node: <RemovableChip label="Sam Reyes" avatar={<Avatar name="Sam Reyes" size="sm" />} disabled /> },
    ],
  },
  tooltip: {
    variants: [
      { label: 'Label', node: <div style={{ paddingTop: 44 }}><Reveal><Tooltip content="Download CSV"><IconButton aria-label="Download CSV" icon={<Icon name="download" />} /></Tooltip></Reveal></div> },
      { label: 'Label and shortcut', node: <div style={{ paddingTop: 44 }}><Reveal><Tooltip content="Filter" shortcut="F"><IconButton aria-label="Filter" icon={<Icon name="filter" />} /></Tooltip></Reveal></div> },
      { label: 'Placement · bottom', node: <div style={{ paddingBottom: 44 }}><Reveal><Tooltip content="Refresh data" shortcut="R" placement="bottom"><IconButton aria-label="Refresh data" icon={<Icon name="refresh" />} /></Tooltip></Reveal></div> },
      { label: 'Placement · right', node: <div style={{ paddingRight: 140 }}><Reveal><Tooltip content="Notifications" placement="right"><IconButton aria-label="Notifications" icon={<Icon name="bell" />} /></Tooltip></Reveal></div> },
    ],
    states: [
      { label: 'Hidden', node: <Tooltip content="Filter" shortcut="F"><IconButton aria-label="Filter" icon={<Icon name="filter" />} /></Tooltip> },
      { label: 'Hover, after 300 ms', node: <div style={{ paddingTop: 44 }}><Tooltip content="Filter" shortcut="F"><IconButton aria-label="Filter" icon={<Icon name="filter" />} /></Tooltip></div>, force: ['hover'], open: 'hover' },
      { label: 'Focus-visible, at once', node: <div style={{ paddingTop: 44 }}><Tooltip content="Filter" shortcut="F"><IconButton aria-label="Filter" icon={<Icon name="filter" />} /></Tooltip></div>, force: ['focus'], open: 'hover' },
    ],
  },
}
