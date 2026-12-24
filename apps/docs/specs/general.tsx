import {
  AnchorNav, Avatar, Button, Carousel, CheckIcon, ColorPicker, Comment, ConsentBanner, ContextMenu, CopyButton, CopyIcon, Divider, EventCalendar, FileIcon, Footer,
  FunnelChart, Heatmap, HoverCard, IconButton, InlineEdit, KeyboardKey, Lightbox, LineChart, Link, LinkIcon, List, ListIcon, ListItem, MenuItem, MenuSeparator,
  PasswordField, PinInput, PricingCard, Rating, ScrollArea, SearchField, SettingsList, SettingsRow, SignInForm, SparkleIcon, Sparkline, SplitView, StarIcon, StatusChip,
  Switch, TagInput, TimePicker, Timeline, ToggleButton, Toolbar, ToolbarSeparator, TopBar, TransferList, TreeView, UsersIcon,
} from '@lithium-design/ui'
import { NewPasswordField, StaticTour } from './live'
import type { Spec } from './types'

const w = (width: number) => ({ width, maxWidth: '100%' })
const swatches = [{ name: 'Blue', value: '#2563EB' }, { name: 'Teal', value: '#0D9488' }, { name: 'Orange', value: '#EA580C' }, { name: 'Sand', value: '#E7D8B1' }]
const brand = <><SparkleIcon size={20} />Northwind</>
const links = [{ label: 'Product', href: '#product', current: true }, { label: 'Pricing', href: '#pricing' }, { label: 'Docs', href: '#docs' }]
const files = [{ id: 'src', label: 'src', children: [{ id: 'home', label: 'home.tsx' }, { id: 'cart', label: 'cart.tsx' }] }, { id: 'readme', label: 'README.md' }]
const hills = (sky: string, near: string) => <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice"><rect width="160" height="120" fill={sky} /><path d="M0 80q45-30 90-6t70-8v54H0z" fill={near} /></svg>
const tourSteps = [{ title: 'Agents live here', text: 'Each one has a job. Open it to see what it did.' }, { title: 'They ask first', text: 'Anything that costs money waits for you.' }]
const columns = [{ value: 'date', label: 'Date' }, { value: 'total', label: 'Total' }, { value: 'tax', label: 'Tax' }]
const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const slide = (text: string) => <div className="li-panel" style={{ minHeight: 80 }}>{text}</div>

export const general: Record<string, Spec> = {
  'toggle-button': {
    variants: [
      { label: 'Text and icon', node: <ToggleButton icon={<StarIcon />} defaultPressed>Favourite</ToggleButton> },
      { label: 'Icon only', node: <ToggleButton icon={<StarIcon />} aria-label="Favourite" defaultPressed /> },
      { label: 'Small', node: <ToggleButton size="sm" defaultPressed>Show grid</ToggleButton> },
    ],
    states: [
      { label: 'Off', node: <ToggleButton icon={<StarIcon />}>Favourite</ToggleButton> },
      { label: 'Hover', node: <ToggleButton icon={<StarIcon />}>Favourite</ToggleButton>, force: ['hover'] },
      { label: 'On', node: <ToggleButton icon={<StarIcon />} defaultPressed>Favourite</ToggleButton> },
      { label: 'Focus', node: <ToggleButton icon={<StarIcon />}>Favourite</ToggleButton>, force: ['focus'] },
      { label: 'Disabled', node: <ToggleButton icon={<StarIcon />} disabled>Favourite</ToggleButton> },
      { label: 'On, disabled', node: <ToggleButton icon={<StarIcon />} disabled defaultPressed>Favourite</ToggleButton> },
    ],
  },
  toolbar: {
    columns: 2,
    variants: (['flat', 'floating'] as const).map((variant) => ({ label: variant === 'flat' ? 'Flat' : 'Floating', node: <Toolbar aria-label={`${variant} formatting`} variant={variant}><ToggleButton aria-label="Bold" icon={<b>B</b>} defaultPressed /><ToggleButton aria-label="Italic" icon={<i>I</i>} /><ToolbarSeparator /><ToggleButton aria-label="List" icon={<ListIcon />} /><IconButton variant="ghost" aria-label="Add a link" icon={<LinkIcon />} /></Toolbar> })),
    states: [
      { label: 'Tool hover', node: <Toolbar aria-label="Hover example"><ToggleButton aria-label="Bold" icon={<b>B</b>} /><ToggleButton aria-label="Italic" icon={<i>I</i>} /></Toolbar>, force: ['hover'] },
      { label: 'Tool focus', node: <Toolbar aria-label="Focus example"><ToggleButton aria-label="Bold" icon={<b>B</b>} /><ToggleButton aria-label="Italic" icon={<i>I</i>} /></Toolbar>, force: ['focus'] },
    ],
  },
  'copy-button': {
    variants: [
      { label: 'With text', node: <CopyButton value="a" label="Copy link" /> },
      { label: 'Icon only', node: <CopyButton value="a" label="Copy link" iconOnly /> },
    ],
    states: [
      { label: 'Default', node: <CopyButton value="a" label="Copy link" /> },
      { label: 'Hover', node: <CopyButton value="a" label="Copy link" />, force: ['hover'] },
      { label: 'Focus', node: <CopyButton value="a" label="Copy link" />, force: ['focus'] },
    ],
  },
  'search-field': {
    states: [
      { label: 'Empty', node: <div style={w(230)}><SearchField label="Search, empty" shortcut="⌘K" /></div> },
      { label: 'Focus', node: <div style={w(230)}><SearchField label="Search, focus" /></div>, force: ['focus'], target: 'input' },
      { label: 'With results', node: <div style={w(230)}><SearchField label="Search, results" defaultValue="Dana" resultText="2 people" /></div> },
      { label: 'Loading', node: <div style={w(230)}><SearchField label="Search, loading" defaultValue="Dana" loading /></div> },
      { label: 'Nothing found', node: <div style={w(230)}><SearchField label="Search, nothing" defaultValue="Zed" resultText="No one matches Zed" /></div> },
      { label: 'Disabled', node: <div style={w(230)}><SearchField label="Search, disabled" disabled /></div> },
    ],
  },
  'password-field': {
    states: [
      { label: 'Hidden', node: <div style={w(230)}><PasswordField defaultValue="example-1" /></div> },
      { label: 'Shown', node: <div style={w(230)}><PasswordField defaultValue="example-1" defaultVisible /></div> },
      { label: 'Focus', node: <div style={w(230)}><PasswordField /></div>, force: ['focus'], target: 'input' },
      { label: 'With rules', node: <div style={w(230)}><NewPasswordField label="New password" defaultValue="example-1" /></div> },
      { label: 'Error', node: <div style={w(230)}><PasswordField defaultValue="example" error="Email or password is wrong." /></div> },
      { label: 'Disabled', node: <div style={w(230)}><PasswordField defaultValue="example-1" disabled /></div> },
    ],
  },
  'pin-input': {
    columns: 2,
    states: [
      { label: 'Empty', node: <PinInput /> },
      { label: 'Focus', node: <PinInput defaultValue="41" />, force: ['focus'], target: 'input' },
      { label: 'Filled', node: <PinInput defaultValue="418203" /> },
      { label: 'Error', node: <PinInput defaultValue="418203" error="That code has expired. Ask for a new one." /> },
      { label: 'Four digits', node: <PinInput label="PIN" length={4} defaultValue="41" /> },
      { label: 'Disabled', node: <PinInput defaultValue="418" disabled /> },
    ],
  },
  'time-picker': {
    states: [
      { label: 'Empty', node: <div style={w(200)}><TimePicker label="Start" /></div> },
      { label: 'Chosen', node: <div style={w(200)}><TimePicker label="Start" defaultValue="14:30" /></div> },
      { label: '12-hour', node: <div style={w(200)}><TimePicker label="Start" defaultValue="14:30" hour12 /></div> },
      { label: 'Focus', node: <div style={w(200)}><TimePicker label="Start" defaultValue="14:30" /></div>, force: ['focus'] },
      { label: 'Error', node: <div style={w(200)}><TimePicker label="Start" defaultValue="07:00" error="We open at 09:00." /></div> },
      { label: 'Disabled', node: <div style={w(200)}><TimePicker label="Start" defaultValue="14:30" disabled /></div> },
      { label: 'Open', node: <div style={w(240)}><TimePicker label="Start" min="09:00" max="17:00" defaultValue="09:30" /></div>, open: true, wide: true, minHeight: 330 },
    ],
  },
  'color-picker': {
    variants: [
      { label: 'With custom', node: <ColorPicker swatches={swatches} /> },
      { label: 'Swatches only', node: <ColorPicker label="Label colour" swatches={swatches} allowCustom={false} /> },
    ],
    states: [
      { label: 'Dark swatch', node: <ColorPicker label="Dark swatch" swatches={swatches} allowCustom={false} defaultValue="#2563EB" /> },
      { label: 'Pale swatch', node: <ColorPicker label="Pale swatch" swatches={swatches} allowCustom={false} defaultValue="#E7D8B1" /> },
      { label: 'Focus', node: <ColorPicker label="Focus" swatches={swatches} allowCustom={false} />, force: ['focus'], target: 'label input' },
    ],
  },
  'tag-input': {
    columns: 2,
    states: [
      { label: 'Empty', node: <TagInput label="Skills" placeholder="Add a skill" /> },
      { label: 'With tags', node: <TagInput label="Skills" defaultValue={['Research', 'Writing']} /> },
      { label: 'Error', node: <TagInput label="Skills" defaultValue={['Research']} error="Add at least two." /> },
      { label: 'Limit reached', node: <TagInput label="Skills" defaultValue={['Research', 'Writing']} max={2} description="Up to 2." /> },
    ],
  },
  rating: {
    states: [
      { label: 'Not rated', node: <Rating label="Rate this" /> },
      { label: 'Rated', node: <Rating label="Rate this" defaultValue={4} /> },
      { label: 'Focus', node: <Rating label="Rate this" defaultValue={2} />, force: ['focus'], target: 'label:nth-of-type(2) input' },
      { label: 'Average', node: <Rating label="Average" readOnly value={4.6} text="4.6 from 212" /> },
      { label: 'Low average', node: <Rating label="Average" readOnly value={1.5} text="1.5 from 8" /> },
    ],
  },
  'inline-edit': {
    states: [
      { label: 'Text', node: <InlineEdit label="Owner" defaultValue="Dana Hughes" /> },
      { label: 'Title', node: <InlineEdit label="Project" variant="title" defaultValue="Spring launch" /> },
      { label: 'Hover', node: <InlineEdit label="Owner" defaultValue="Dana Hughes" />, force: ['hover'] },
      { label: 'Focus', node: <InlineEdit label="Owner" defaultValue="Dana Hughes" />, force: ['focus'] },
      { label: 'Editing', node: <div style={w(230)}><InlineEdit label="Owner, editing" defaultValue="Dana Hughes" defaultEditing /></div> },
    ],
  },
  'transfer-list': {
    columns: 2,
    states: [
      { label: 'Some chosen', node: <TransferList options={columns} defaultValue={['date']} /> },
      { label: 'None chosen', node: <TransferList options={columns} /> },
    ],
  },
  'tree-view': {
    states: [
      { label: 'Closed', node: <div style={w(200)}><TreeView label="Closed" nodes={files} /></div> },
      { label: 'Open, selected', node: <div style={w(200)}><TreeView label="Open" nodes={files} defaultExpanded={['src']} defaultValue="cart" /></div> },
      { label: 'Focus', node: <div style={w(200)}><TreeView label="Focus" nodes={files} /></div>, force: ['focus'], target: '[role=treeitem]' },
    ],
  },
  'top-bar': {
    columns: 2,
    variants: [
      { label: 'With an action', node: <TopBar brand={brand} links={links} actions={<Button size="sm" variant="ink">Sign in</Button>} /> },
      { label: 'Links only', node: <TopBar brand={brand} links={links} label="Links only" /> },
    ],
    states: [
      { label: 'Phone, closed', node: <TopBar brand={brand} links={links} label="Phone, closed" /> },
      { label: 'Phone, open', node: <TopBar brand={brand} links={links} label="Phone, open" />, open: true, minHeight: 230, target: '.li-site-bar-toggle' },
    ],
  },
  footer: { variants: [
    { label: 'With groups', node: <Footer brand={brand} description="Agents that do the paperwork." groups={[{ title: 'Product', links }, { title: 'Help', links: [{ label: 'Contact', href: '#contact' }, { label: 'Status', href: '#status' }] }]} legal={<span>© 2026 Northwind</span>} /> },
    { label: 'Small', node: <Footer brand={brand} groups={[{ title: 'Product', links }]} /> },
  ] },
  'anchor-nav': {
    states: [
      { label: 'First section', node: <AnchorNav label="First section" value="a" items={[{ id: 'a', label: 'Overview' }, { id: 'b', label: 'Limits' }]} /> },
      { label: 'Nested section', node: <AnchorNav label="Nested section" value="c" items={[{ id: 'b', label: 'Limits' }, { id: 'c', label: 'Per minute', level: 2 }]} /> },
      { label: 'Focus', node: <AnchorNav label="Focus" value="a" items={[{ id: 'a', label: 'Overview' }, { id: 'b', label: 'Limits' }]} />, force: ['focus'] },
    ],
  },
  'hover-card': {
    columns: 2,
    states: [
      { label: 'Closed', node: <HoverCard content="Design lead"><Link href="#dana">Dana Hughes</Link></HoverCard> },
      { label: 'Open', node: <div style={{ paddingTop: 80 }}><HoverCard defaultOpen content={<span className="li-row"><Avatar name="Dana Hughes" /><span className="li-stack-xs"><span className="li-strong">Dana Hughes</span><span className="li-note">Design lead</span></span></span>}><Link href="#dana">Dana Hughes</Link></HoverCard></div> },
    ],
  },
  'context-menu': {
    columns: 2,
    states: [
      { label: 'Area', node: <ContextMenu label="Area" items={<MenuItem>Rename</MenuItem>}><div className="li-panel">report.pdf</div></ContextMenu> },
      { label: 'Focus', node: <ContextMenu label="Focus" items={<><MenuItem icon={<CopyIcon />}>Copy</MenuItem><MenuSeparator /><MenuItem danger>Delete</MenuItem></>}><div className="li-panel">report.pdf</div></ContextMenu>, force: ['focus'], target: '.li-context-area' },
    ],
  },
  tour: {
    columns: 2,
    states: [
      { label: 'First step', node: <StaticTour steps={tourSteps} step={0} /> },
      { label: 'Last step', node: <StaticTour steps={tourSteps} step={1} /> },
      { label: 'Arrow at the side', node: <StaticTour steps={tourSteps} step={0} arrow="left" /> },
      { label: 'No arrow', node: <StaticTour steps={tourSteps} step={0} arrow="none" /> },
    ],
  },
  lightbox: {
    columns: 2,
    states: [
      { label: 'Grid', node: <Lightbox label="Grid" images={[{ id: '1', alt: 'Blue hills', art: hills('#dbeafe', '#3b82f6') }, { id: '2', alt: 'Green hills', art: hills('#ccfbf1', '#0f766e') }]} /> },
      { label: 'Focus', node: <Lightbox label="Focus" images={[{ id: '1', alt: 'Blue hills', art: hills('#dbeafe', '#3b82f6') }, { id: '2', alt: 'Green hills', art: hills('#ccfbf1', '#0f766e') }]} />, force: ['focus'] },
    ],
  },
  carousel: {
    columns: 2,
    variants: ([1, 2, 3] as const).map((perView) => ({ label: `${perView} at a time`, node: <div style={w(520)}><Carousel label={`${perView} at a time`} perView={perView}>{slide('Weekly report')}{slide('Meeting notes')}{slide('Launch plan')}{slide('Hiring brief')}</Carousel></div> })),
    states: [
      { label: 'At the start', node: <Carousel label="At the start">{slide('Weekly report')}{slide('Meeting notes')}</Carousel> },
      { label: 'Next, focus', node: <Carousel label="Next, focus">{slide('Weekly report')}{slide('Meeting notes')}</Carousel>, force: ['focus'], target: 'button:last-child' },
    ],
  },
  divider: { variants: [
    { label: 'Plain', node: <div style={w(320)}><Divider /></div> },
    { label: 'With words', node: <div style={w(320)}><Divider label="or" /></div> },
    { label: 'Upright', node: <div className="li-row"><span>Drafts</span><Divider orientation="vertical" /><span>Sent</span></div> },
  ] },
  'split-view': {
    columns: 2,
    states: [
      { label: 'Default', node: <SplitView label="Default" height={150} start="List" end="Detail" />, wide: true },
      { label: 'Focus', node: <SplitView label="Focus" height={150} start="List" end="Detail" />, force: ['focus'], target: '.li-split-handle', wide: true },
    ],
  },
  'scroll-area': {
    columns: 2,
    variants: [
      { label: 'Down', node: <div style={w(260)}><ScrollArea label="Down" height={130}><div className="li-stack-sm" style={{ padding: 12 }}>{['Pause agents', 'Edit plans', 'See costs', 'Open sources', 'Use voice', 'Dark charts'].map((text) => <span key={text}>{text}</span>)}</div></ScrollArea></div> },
      { label: 'Across', node: <div style={w(260)}><ScrollArea label="Across" direction="horizontal"><div className="li-row" style={{ padding: 12, width: 'max-content' }}>{['Pause agents', 'Edit plans', 'See costs', 'Open sources', 'Use voice'].map((text) => <StatusChip key={text} status="unknown">{text}</StatusChip>)}</div></ScrollArea></div> },
    ],
  },
  list: {
    columns: 2,
    variants: [
      { label: 'Inset', node: <div style={w(340)}><List aria-label="Inset"><ListItem title="Dana Hughes" detail="Design lead" leading={<Avatar name="Dana Hughes" />} /><ListItem title="Sam Reyes" detail="Engineer" leading={<Avatar name="Sam Reyes" tone="teal" />} /></List></div> },
      { label: 'Plain', node: <div style={w(340)}><List variant="plain" aria-label="Plain"><ListItem title="Invoice" trailing="£84.00" /><ListItem title="Postage" trailing="£4.20" /></List></div> },
    ],
    states: [
      { label: 'Default', node: <List aria-label="Default"><ListItem href="#a" title="Dana Hughes" detail="Design lead" /></List> },
      { label: 'Hover', node: <List aria-label="Hover"><ListItem href="#a" title="Dana Hughes" detail="Design lead" /></List>, force: ['hover'] },
      { label: 'Focus', node: <List aria-label="Focus"><ListItem href="#a" title="Dana Hughes" detail="Design lead" /></List>, force: ['focus'] },
      { label: 'Selected', node: <List aria-label="Selected"><ListItem href="#a" title="Dana Hughes" detail="Design lead" selected /></List> },
    ],
  },
  timeline: {
    columns: 2,
    variants: [
      { label: 'Dots', node: <div style={w(340)}><Timeline label="Dots" events={[{ id: '1', title: 'Delivered', time: '11:20', tone: 'success' }, { id: '2', title: 'Shipped', time: '16:05', tone: 'info' }, { id: '3', title: 'Placed', time: '09:41' }]} /></div> },
      { label: 'Icons', node: <div style={w(340)}><Timeline label="Icons" events={[{ id: '1', title: 'Delivered', time: '11:20', tone: 'success', icon: <CheckIcon size={14} /> }, { id: '2', title: 'Placed', time: '09:41', icon: <FileIcon size={14} /> }]} /></div> },
    ],
    states: [{ label: 'Every tone', node: <div style={w(340)}><Timeline label="Every tone" events={(['neutral', 'info', 'success', 'warning', 'danger'] as const).map((tone) => ({ id: tone, title: tone[0]!.toUpperCase() + tone.slice(1), time: '11:20', tone }))} /></div> }],
  },
  comment: {
    columns: 2,
    states: [
      { label: 'Open', node: <Comment author={{ name: 'Dana Hughes' }} time="2 h ago" actions={<Button size="sm" variant="ghost">Reply</Button>}>Which number is right?</Comment> },
      { label: 'Resolved', node: <Comment author={{ name: 'Dana Hughes' }} time="2 h ago" resolved>Which number is right?</Comment> },
    ],
  },
  'keyboard-key': { variants: [
    { label: 'Together', node: <KeyboardKey keys={['⌘', 'K']} /> },
    { label: 'One key', node: <KeyboardKey keys={['Esc']} /> },
    { label: 'Small', node: <KeyboardKey size="sm" keys={['⇧', '↵']} /> },
  ] },
  'event-calendar': { variants: [
    { label: 'With events', node: <EventCalendar label="With events" defaultMonth="2026-12" today="2026-12-16" events={[{ id: '1', title: 'Launch', date: '2026-12-16', time: '16:00', color: 'purple' }, { id: '2', title: 'Design review', date: '2026-12-09', time: '10:00' }]} /> },
    { label: 'Empty month', node: <EventCalendar label="Empty month" defaultMonth="2027-02" events={[]} /> },
  ] },
  'line-chart': { variants: [
    { label: 'One line', node: <div style={w(480)}><LineChart label="One line" labels={week} series={[{ name: 'Sessions', color: 'blue', values: [32, 41, 38, 52, 61] }]} /></div> },
    { label: 'Several lines', node: <div style={w(480)}><LineChart label="Several lines" labels={week} series={[{ name: 'Chat', color: 'blue', values: [32, 41, 38, 52, 61] }, { name: 'Email', color: 'orange', values: [44, 40, 36, 30, 28] }, { name: 'Phone', color: 'teal', values: [12, 14, 11, 16, 15] }]} /></div> },
    { label: 'Area', node: <div style={w(480)}><LineChart area label="Area" labels={week} series={[{ name: 'Sessions', color: 'purple', values: [32, 41, 38, 52, 61] }]} /></div> },
  ] },
  sparkline: { variants: (['blue', 'teal', 'orange', 'purple', 'pink'] as const).map((color) => ({ label: color[0]!.toUpperCase() + color.slice(1), node: <Sparkline color={color} label="Up from 9 to 13" values={[9, 10, 9.4, 11, 10.8, 12, 12.2, 12.8]} /> })) },
  heatmap: { variants: [
    { label: 'Numbers', node: <div style={w(420)}><Heatmap label="Numbers" showValues columns={['8', '12', '16']} rows={[{ label: 'Mon', values: [4, 26, 14] }, { label: 'Tue', values: [0, 38, 17] }]} /></div> },
    { label: 'Colour only', node: <div style={w(420)}><Heatmap label="Colour only" columns={['8', '12', '16']} rows={[{ label: 'Mon', values: [4, 26, 14] }, { label: 'Tue', values: [0, 38, 17] }]} /></div> },
  ] },
  'funnel-chart': { variants: [{ label: 'Three steps', node: <div style={w(420)}><FunnelChart label="Three steps" steps={[{ label: 'Visited', value: 4820 }, { label: 'Signed up', value: 1930 }, { label: 'Paid', value: 410 }]} /></div> }] },
  'pricing-card': { columns: 2, states: [
    { label: 'Default', node: <PricingCard name="Starter" price="Free" features={['2 agents', '100 runs a month']} action={<Button>Start free</Button>} /> },
    { label: 'Recommended', node: <PricingCard name="Team" price="£24" period="per month" recommended features={['Unlimited agents', '5,000 runs a month']} action={<Button variant="primary">Choose Team</Button>} /> },
  ] },
  'sign-in-form': { columns: 2, states: [
    { label: 'Default', node: <SignInForm forgotHref="#forgot" /> },
    { label: 'With providers', node: <SignInForm providers={[{ id: 'sso', label: 'Continue with your company', icon: <UsersIcon /> }]} /> },
    { label: 'Error', node: <SignInForm error="Email or password is wrong" /> },
    { label: 'Signing in', node: <SignInForm loading /> },
  ] },
  'settings-list': { columns: 2, states: [
    { label: 'Settings', node: <SettingsList title="Alerts"><SettingsRow title="Email me" description="At most one an hour" control={<Switch aria-label="Email me" defaultChecked />} /><SettingsRow title="Weekends" control={<Switch aria-label="Weekends" />} /></SettingsList> },
    { label: 'Cannot be undone', node: <SettingsList title="Account"><SettingsRow danger title="Delete account" description="Everything goes" control={<Button size="sm" variant="danger">Delete</Button>} /></SettingsList> },
  ] },
  'consent-banner': { columns: 2, states: [
    { label: 'First view', node: <ConsentBanner choices={[{ id: 's', label: 'Statistics', description: 'Which pages people use' }]}>We need a few cookies to keep you signed in.</ConsentBanner> },
    { label: 'Choosing', node: <ConsentBanner defaultExpanded title="Choose cookies" choices={[{ id: 's', label: 'Statistics', description: 'Which pages people use' }]}>We need a few cookies to keep you signed in.</ConsentBanner> },
  ] },
}
