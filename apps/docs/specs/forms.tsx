import {
  Avatar, Combobox, DatePicker, IconPicker, NumberField, RadioGroup, Select, SelectionCard, SelectionCardGroup, StatusChip, ThemePicker,
} from '@lithium-design/ui'
import { FormattedSlider, StaticUpload } from './live'
import type { Spec } from './types'

const w = (width: number) => ({ width, maxWidth: '100%' })

// Select
const statusOptions = [
  { value: 'draft', label: <StatusChip size="xs" status="unknown">Draft</StatusChip>, textValue: 'Draft' },
  { value: 'live', label: <StatusChip size="xs" status="success">Live</StatusChip>, textValue: 'Live' },
  { value: 'paused', label: <StatusChip size="xs" status="warning">Paused</StatusChip>, textValue: 'Paused' },
]
const owners = [
  { value: 'dana', label: 'Dana Hughes', leading: <Avatar name="Dana Hughes" size="sm" /> },
  { value: 'sam', label: 'Sam Reyes', leading: <Avatar name="Sam Reyes" size="sm" /> },
  { value: 'priya', label: 'Priya Nair', leading: <Avatar name="Priya Nair" size="sm" /> },
  { value: 'leo', label: 'Leo Martins', leading: <Avatar name="Leo Martins" size="sm" /> },
]
const windows = [{ value: '7', label: 'Last 7 days' }, { value: '30', label: 'Last 30 days' }, { value: 'q', label: 'This quarter' }, { value: 'c', label: 'Custom range' }]
const payout = [
  { value: 'fixed', label: 'Fixed fee', description: 'One payment per post' },
  { value: 'commission', label: 'Commission', description: '10% of attributed sales' },
  { value: 'hybrid', label: 'Hybrid', description: 'Lower fee plus 5% commission' },
]
const status = (extra: object = {}) => <div style={w(240)}><Select label="Status" defaultValue="live" options={statusOptions} {...extra} /></div>
const OPEN = 230

// Combobox
const interests = [
  { value: 'fitness', label: 'Fitness', count: 128 },
  { value: 'nutrition', label: 'Nutrition', count: 86 },
  { value: 'running', label: 'Running', count: 64 },
  { value: 'recovery', label: 'Recovery', count: 41 },
  { value: 'yoga', label: 'Yoga', count: 39 },
  { value: 'strength', label: 'Strength training', count: 37 },
]
const combo = (value: string[], extra: object = {}) => (
  <div style={w(320)}><Combobox label="Interests" options={interests} defaultValue={value} placeholder="Search interests" countLabel="creators" {...extra} /></div>
)

// Date picker: fixed dates, so the drawings read the same on any day
const jan = (d: number) => new Date(2027, 0, d)
const range = { start: jan(12), end: jan(25) }
const presets = [
  { label: 'Next 7 days', value: { start: jan(6), end: jan(12) } },
  { label: 'Next 14 days', value: { start: jan(6), end: jan(19) } },
  { label: 'Next 30 days', value: { start: jan(6), end: jan(4 + 31) } },
]

// File upload
const files = [
  { id: 'reel', name: 'launch-reel.mp4', size: 128_000_000, progress: 64 },
  { id: 'guide', name: 'brand-guide.pdf', size: 2_400_000 },
]
const upload = (list: typeof files | { id: string; name: string; size: number; error?: string; progress?: number }[], extra: object = {}) => (
  <div style={w(420)}><StaticUpload label="Brand assets" files={list} accept=".png,.jpg,.jpeg,.mp4,.pdf" maxSize={200_000_000} hint="PNG, JPG, PDF or MP4, up to 200 MB each" {...extra} /></div>
)

// Radio group
const access = [
  { value: 'anyone', label: 'Anyone with the link', description: 'Creators outside your list can apply; you approve each one.' },
  { value: 'invited', label: 'Invited creators only', description: 'Only people you invite see the brief.' },
  { value: 'approved', label: 'Approved creators', description: 'Creators who have worked with you before.' },
]
const radios = (extra: object = {}) => <RadioGroup label="Who can apply" options={access.map(({ value, label }) => ({ value, label }))} {...extra} />

// Selection card
const cards = (extra: object = {}, columns: 2 | 3 = 3) => (
  <div style={columns === 3 ? { width: '100%' } : w(480)}>
    <SelectionCardGroup label="Payment model" columns={columns} {...extra}>
      <SelectionCard value="post" title="Per post" description="Pay a set fee for each approved post." meta="$142 avg" />
      <SelectionCard value="conversion" title="Per conversion" description="Pay only when a sale is attributed." meta="12% avg" />
      {columns === 3 ? <SelectionCard value="flat" title="Flat fee" description="One fixed price for the whole campaign." meta="From $2,000" /> : null}
    </SelectionCardGroup>
  </div>
)
const oneCard = (extra: object = {}) => (
  <div style={w(220)}><SelectionCardGroup label="Payment model" columns={2} {...extra}><SelectionCard value="post" title="Per post" description="A set fee per post." meta="$142 avg" /></SelectionCardGroup></div>
)

// Icon picker
const glyph = (d: string) => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
const icons = [
  { value: 'star', name: 'Star', icon: glyph('M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z') },
  { value: 'heart', name: 'Heart', icon: glyph('M12 20.5s-8-4.6-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 6-8 10.6-8 10.6z') },
  { value: 'bolt', name: 'Bolt', icon: glyph('M13.5 2L4.5 13.5h6.5L9.5 22l10-12.5h-6.6z') },
  { value: 'flag', name: 'Flag', icon: glyph('M5 2.5h1.8V4H19l-2.6 5 2.6 5H6.8v7.5H5z') },
  { value: 'bookmark', name: 'Bookmark', icon: glyph('M6 2.5h12a1 1 0 0 1 1 1v18l-7-4.6-7 4.6v-18a1 1 0 0 1 1-1z') },
  { value: 'cup', name: 'Cup', icon: glyph('M4 6h13v6a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6zM17 8h1.5a2.5 2.5 0 0 1 0 5H17zM3 20h15v1.5H3z') },
  { value: 'gift', name: 'Gift', icon: glyph('M3 8h18v4H3zM4.5 12h15v9h-15zM11 8h2v13h-2z') },
  { value: 'leaf', name: 'Leaf', icon: glyph('M20.5 3.5S8 3 5 10.5c-1.8 4.4 1 8.5 1 8.5l-2 2 1 1 2-2s4.1 2.8 8.5 1C23 18 20.5 3.5 20.5 3.5z') },
]
const picker = (extra: object = {}, count = 8) => <div style={w(400)}><IconPicker label="Icon" options={icons.slice(0, count)} defaultValue="cup" {...extra} /></div>
const tile = (extra: object = {}) => <div style={{ width: 'max-content' }}><IconPicker label="Icon" options={icons.slice(2, 3)} value="none" {...extra} /></div>

// Theme picker: one orb per state
const sage = [{ value: 'sage', name: 'Sage', colors: ['#A8D8BF', '#5FA584'] as [string, string] }]
const orb = (extra: object = {}) => <ThemePicker options={sage} value="none" {...extra} />

export const forms: Record<string, Spec> = {
  select: {
    variants: [
      { label: 'Text', node: <div style={w(260)}><Select label="Reporting window" defaultValue="30" options={windows} /></div> },
      { label: 'With description', node: <div style={w(260)}><Select label="Payout model" defaultValue="commission" options={payout} /></div> },
      { label: 'With avatar', node: <div style={w(260)}><Select label="Owner" defaultValue="sam" description="Gets approval requests for this campaign" options={owners} /></div> },
      { label: 'With status', node: status() },
    ],
    states: [
      { label: 'Default', node: status() },
      { label: 'Placeholder', node: <div style={w(240)}><Select label="Reporting window" placeholder="Choose a window" options={windows} /></div> },
      { label: 'Hover', node: status(), force: ['hover'], target: '[role="combobox"]' },
      { label: 'Focus-visible', node: status(), force: ['focus'], target: '[role="combobox"]' },
      { label: 'Disabled', node: status({ disabled: true }) },
      { label: 'Error', node: <div style={w(240)}><Select label="Owner" placeholder="Choose an owner" error="Choose who owns this campaign" options={owners} /></div> },
      { label: 'Open', node: status(), open: true, target: '[role="combobox"]', minHeight: OPEN },
      { label: 'Loading options', node: <div style={w(240)}><Select label="Owner" defaultValue="sam" loading options={owners} /></div>, open: true, target: '[role="combobox"]', minHeight: OPEN },
    ],
  },
  combobox: {
    columns: 2,
    variants: [
      { label: 'Empty', node: combo([]) },
      { label: 'With chips', node: combo(['fitness', 'nutrition']) },
      { label: 'Overflow · +N', node: combo(['fitness', 'nutrition', 'running', 'recovery', 'yoga'], { maxChips: 2 }) },
    ],
    states: [
      { label: 'Default', node: combo(['fitness', 'nutrition']) },
      { label: 'Focus-visible', node: combo(['fitness']), force: ['focus'], target: 'input' },
      { label: 'Chip focused · Backspace next', node: combo(['fitness', 'nutrition']), force: ['focus'], target: '.li-combobox-chip button' },
      { label: 'Disabled', node: combo(['fitness'], { disabled: true }) },
      { label: 'Error', node: combo([], { error: 'Pick at least one interest' }) },
      { label: 'No results', node: combo([]), open: true, target: 'input', typed: 'zumba', minHeight: 190 },
      { label: 'Open', node: combo(['fitness', 'nutrition']), open: true, target: 'input', minHeight: 372, wide: true },
    ],
  },
  'number-field': {
    variants: [
      { label: 'Default', node: <div style={w(220)}><NumberField label="Stories per creator" defaultValue={2} min={0} max={10} /></div> },
      { label: 'With range hint', node: <div style={w(220)}><NumberField label="Posts per creator" defaultValue={3} min={1} max={10} description="Between 1 and 10" /></div> },
    ],
    states: [
      { label: 'Default', node: <div style={w(200)}><NumberField label="Posts per creator" defaultValue={3} min={1} max={10} /></div> },
      { label: 'Hover · increase', node: <div style={w(200)}><NumberField label="Posts per creator" defaultValue={3} min={1} max={10} /></div>, force: ['hover'], target: 'button:last-of-type' },
      { label: 'Focus-visible', node: <div style={w(200)}><NumberField label="Posts per creator" defaultValue={3} min={1} max={10} /></div>, force: ['focus'], target: 'input' },
      { label: 'At minimum', node: <div style={w(200)}><NumberField label="Revisions allowed" defaultValue={0} min={0} max={5} /></div> },
      { label: 'Error', node: <div style={w(200)}><NumberField label="Posts per creator" defaultValue={12} min={1} max={10} error="Up to 10 posts per creator" /></div> },
      { label: 'Disabled', node: <div style={w(200)}><NumberField label="Posts per creator" defaultValue={3} disabled /></div> },
    ],
  },
  slider: {
    variants: [
      { label: 'Single value', node: <div style={w(300)}><FormattedSlider label="Match strictness" defaultValue={60} format="percent" /></div> },
      { label: 'Range', node: <div style={w(300)}><FormattedSlider label="Follower range" defaultValue={[10, 75]} min={0} max={100} step={5} format="followers" showScale /></div> },
    ],
    states: [
      { label: 'Default', node: <div style={w(240)}><FormattedSlider label="Match strictness" defaultValue={60} format="percent" /></div> },
      { label: 'Hover', node: <div style={w(240)}><FormattedSlider label="Match strictness" defaultValue={60} format="percent" /></div>, force: ['hover'], target: '[role="slider"], input[type="range"]' },
      { label: 'Focus-visible', node: <div style={w(240)}><FormattedSlider label="Match strictness" defaultValue={60} format="percent" /></div>, force: ['focus'], target: '[role="slider"], input[type="range"]' },
      { label: 'Dragging', node: <div style={w(240)}><FormattedSlider label="Match strictness" defaultValue={60} format="percent" /></div>, force: ['hover', 'active'], target: '[role="slider"], input[type="range"]' },
      { label: 'Disabled', node: <div style={w(240)}><FormattedSlider label="Match strictness" defaultValue={60} format="percent" disabled /></div> },
    ],
  },
  'date-picker': {
    columns: 2,
    variants: [
      { label: 'Single date', node: <div style={w(300)}><DatePicker label="Launch date" mode="single" defaultValue={jan(18)} /></div> },
      { label: 'Range with presets', node: <div style={w(320)}><DatePicker label="Posting window" defaultValue={range} presets={presets} /></div> },
    ],
    states: [
      { label: 'Field · empty', node: <div style={w(260)}><DatePicker label="Launch date" mode="single" /></div> },
      { label: 'Field · focus-visible', node: <div style={w(260)}><DatePicker label="Launch date" mode="single" /></div>, force: ['focus'], target: 'input' },
      { label: 'Field · error', node: <div style={w(260)}><DatePicker label="Launch date" mode="single" error="Pick a date after today" /></div> },
      { label: 'Field · disabled', node: <div style={w(260)}><DatePicker label="Launch date" mode="single" defaultValue={jan(18)} disabled /></div> },
      { label: 'Open · past days disabled', node: <div style={w(320)}><DatePicker label="Posting window" defaultValue={range} minDate={jan(8)} presets={presets} /></div>, open: true, target: 'button[aria-haspopup], button[aria-expanded]', minHeight: 470, wide: true },
    ],
  },
  'file-upload': {
    columns: 2,
    variants: [
      { label: 'Multiple files', node: upload(files) },
      { label: 'Compact · one row', node: <div style={w(420)}><StaticUpload label="Signed contract" files={[]} accept=".pdf" maxSize={20_000_000} multiple={false} size="compact" hint="Drag a contract here, PDF up to 20 MB" /></div> },
    ],
    states: [
      { label: 'Default', node: upload([]) },
      { label: 'Dragging over', node: upload([]), open: 'drag', target: '.li-dropzone' },
      { label: 'Focus-visible', node: upload([]), force: ['focus'], target: '.li-dropzone button' },
      { label: 'Uploading', node: upload([files[0]!]) },
      { label: 'Uploaded', node: upload([files[1]!]) },
      { label: 'Rejected type', node: upload([{ id: 'x', name: 'notes.docx', size: 84_000, error: "DOCX files can't be uploaded here." }]) },
      { label: 'Too large', node: upload([{ id: 'y', name: 'raw-footage.mov', size: 1_800_000_000, error: 'Too large. The limit is 200 MB.' }]) },
      { label: 'Disabled', node: upload([], { disabled: true }) },
    ],
  },
  'radio-group': {
    variants: [
      { label: 'With descriptions', node: <RadioGroup label="Who can apply" defaultValue="invited" options={access} /> },
      { label: 'Labels only', node: radios({ defaultValue: 'invited' }) },
    ],
    states: [
      { label: 'Off', node: radios() },
      { label: 'Hover', node: radios(), force: ['hover'], target: 'input' },
      { label: 'Focus-visible', node: radios(), force: ['focus'], target: 'input' },
      { label: 'On', node: radios({ defaultValue: 'anyone' }) },
      { label: 'Disabled', node: radios({ disabled: true }) },
      { label: 'Error · nothing chosen yet', node: radios({ error: 'Choose who can apply' }) },
    ],
  },
  'selection-card': {
    variants: [
      { label: 'Three in a row', node: cards({ defaultValue: 'conversion' }) },
      { label: 'Two in a row', node: cards({ defaultValue: 'post' }, 2) },
    ],
    states: [
      { label: 'Default', node: oneCard() },
      { label: 'Hover', node: oneCard(), force: ['hover'], target: 'input' },
      { label: 'Focus-visible', node: oneCard(), force: ['focus'], target: 'input' },
      { label: 'Selected', node: oneCard({ defaultValue: 'post' }) },
      { label: 'Disabled', node: <div style={w(220)}><SelectionCardGroup label="Payment model" columns={2}><SelectionCard value="post" title="Per post" description="A set fee per post." meta="$142 avg" disabled /></SelectionCardGroup></div> },
      { label: 'Error · nothing chosen', node: oneCard({ error: 'Choose a payment model' }) },
    ],
  },
  'icon-picker': {
    variants: [
      { label: 'Grid of eight', node: picker() },
      { label: 'Six options', node: picker({}, 6) },
    ],
    states: [
      { label: 'Default', node: tile() },
      { label: 'Hover', node: tile(), force: ['hover'], target: '.li-icon-option' },
      { label: 'Focus-visible', node: tile(), force: ['focus'], target: 'input' },
      { label: 'Selected', node: tile({ value: 'bolt' }) },
      { label: 'Disabled', node: tile({ disabled: true }) },
    ],
  },
  'theme-picker': {
    variants: [{ label: 'Six per row', node: <ThemePicker defaultValue="sky" /> }],
    states: [
      { label: 'Default', node: orb() },
      { label: 'Hover', node: orb(), force: ['hover'], target: '.li-theme-option' },
      { label: 'Focus-visible', node: orb(), force: ['focus'], target: 'input' },
      { label: 'Selected', node: orb({ value: 'sage' }) },
      { label: 'Disabled', node: orb({ disabled: true }) },
    ],
  },
}
