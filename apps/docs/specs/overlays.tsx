import {
  Accordion, AccordionItem, ActionCard, Avatar, Button, Card, Checkbox, EmptyState, FormFooter, IconButton, KanbanCard, Link, MetricCard,
  MobileTabBar, MobileTopBar, PageHeader, Popover, SegmentedControl, SheetGroup, Sidebar, SidebarItem, SidebarSection, Skeleton, TextField, Tray, WidgetCard,
} from '@lithium-design/ui'
import type { ReactNode } from 'react'
import { Icon } from './icons'
import {
  ActionsMenu, ColumnsMenu, StaticBanner, StaticBell, StaticBreadcrumbs, StaticError, StaticNotifications, StaticPagination, StaticStepper, StaticToast,
} from './live-overlays'
import type { Spec } from './types'

const w = (width: number) => ({ width, maxWidth: '100%' })

/* Modal panels open with showModal, which puts them in the top layer. In a spec cell they are drawn in place:
   an open <dialog> in normal flow with the component's own classes, so the styles are the real ones. */
function DialogPanel({ title, description, icon, tone = 'neutral', size = 'sm', children, actions }: { title: string; description?: string; icon?: ReactNode; tone?: 'neutral' | 'danger'; size?: 'sm' | 'md'; children?: ReactNode; actions: ReactNode }) {
  return (
    <dialog open className="li-dialog" data-tone={tone} data-size={size} role={tone === 'danger' ? 'alertdialog' : undefined} aria-label={title}>
      <div className="li-dialog-body">
        {icon ? <span className="li-dialog-icon">{icon}</span> : null}
        <div className="li-dialog-heading">
          <h2 className="li-dialog-title">{title}</h2>
          {tone === 'danger' ? null : <button type="button" className="li-dialog-close" aria-label="Close"><Icon name="close" /></button>}
        </div>
        {description ? <p className="li-dialog-description">{description}</p> : null}
        {children}
      </div>
      <div className="li-dialog-footer">{actions}</div>
    </dialog>
  )
}
function SheetPanel({ title, done = 'Done', state = 'ready', hideTitle = false, className, children }: { title: string; done?: string; state?: 'ready' | 'blocked' | 'saving'; hideTitle?: boolean; className?: string; children: ReactNode }) {
  return (
    <dialog open className={['li-sheet', className].filter(Boolean).join(' ')} aria-label={title}>
      <div className="li-sheet-form">
        <span className="li-sheet-handle" aria-hidden="true" />
        <div className="li-sheet-header">
          <button type="button" className="li-sheet-cancel" disabled={state === 'saving'}>Cancel</button>
          <h2 className={hideTitle ? 'li-sheet-title li-visually-hidden' : 'li-sheet-title'}>{title}</h2>
          <button type="button" className="li-sheet-done" aria-disabled={state === 'blocked' || state === 'saving' || undefined} aria-busy={state === 'saving' || undefined}>
            {state === 'saving' ? <span className="li-sheet-spinner" aria-hidden="true" /> : null}
            {done}
          </button>
        </div>
        <div className="li-sheet-body">{children}</div>
      </div>
    </dialog>
  )
}
type Row = { label: string; icon: ReactNode; keys?: string[] }
function CommandPanel({ query = '', groups, loading }: { query?: string; groups: { label: string; items: Row[] }[]; loading?: string }) {
  return (
    <dialog open className="li-command" aria-label="Command menu">
      <div className="li-command-search">
        <Icon name="search" size={18} />
        <input type="text" aria-label="Search" placeholder="Search campaigns, creators and actions" defaultValue={query} readOnly />
        <kbd>Esc</kbd>
      </div>
      <div role="listbox" aria-label="Results" className="li-command-list">
        {loading ? <div role="status" className="li-command-loading"><svg className="li-spinner-glyph" width={16} height={16} viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity={0.25} strokeWidth={2.5} /><path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" /></svg>{loading}</div> : groups.length === 0 ? <div role="status" className="li-command-empty">No results for “{query}”. Try a campaign, a creator or an action.</div> : groups.map((group, g) => (
          <div key={group.label} role="group" aria-label={group.label}>
            <div className="li-command-group" aria-hidden="true">{group.label}</div>
            {group.items.map((item, i) => (
              <div key={item.label} role="option" aria-selected={g === 0 && i === 0} className="li-command-item">
                <span className="li-command-icon">{item.icon}</span>
                <span className="li-command-label">{item.label}</span>
                {item.keys ? <span className="li-command-keys">{item.keys.map((k) => <kbd key={k}>{k}</kbd>)}</span> : null}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="li-command-footer" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd>Move</span><span><kbd>↵</kbd>Open</span><span><kbd>Esc</kbd>Close</span></div>
    </dialog>
  )
}

const trash = <Icon name="trash" size={20} />
const deleteDialog = (deleting = false) => (
  <DialogPanel tone="danger" icon={trash} title="Delete Iron boost Q3?" description="This removes the campaign, its brief and 14 draft posts. Creators have not been paid, so no payouts change. You can't undo this."
    actions={<><Button variant="secondary" disabled={deleting}>Cancel</Button><Button variant="danger" loading={deleting}>{deleting ? 'Deleting' : 'Delete campaign'}</Button></>} />
)
const inviteDialog = (extra: { error?: string; sending?: boolean } = {}) => (
  <DialogPanel size="md" title="Invite a creator" description="They get an email with the brief and can apply in one step."
    actions={<><Button variant="secondary" disabled={extra.sending ?? false}>Cancel</Button><Button variant="ink" loading={extra.sending ?? false}>{extra.sending ? 'Sending' : 'Send invite'}</Button></>}>
    <TextField label="Email" type="email" defaultValue={extra.error ? 'priya@nairstudio' : 'priya@nairstudio.co'} {...(extra.error ? { error: extra.error } : {})} />
  </DialogPanel>
)
const filters = (state: 'ready' | 'blocked' | 'saving' = 'ready') => (
  <SheetPanel title="Filters" state={state}>
    <SheetGroup label="Status"><Checkbox label="Live" defaultChecked /><Checkbox label="Paused" /><Checkbox label="Draft" defaultChecked /></SheetGroup>
    <SheetGroup label="Platform"><SegmentedControl aria-label="Platform" defaultValue="all" options={[{ value: 'all', label: 'All' }, { value: 'ig', label: 'Instagram' }, { value: 'tt', label: 'TikTok' }]} /></SheetGroup>
  </SheetPanel>
)
const createSheet = ({ name = '', error }: { name?: string; error?: string } = {}) => (
  <SheetPanel title="New workspace" state={name ? 'ready' : 'blocked'} hideTitle className="li-create-sheet">
    <div className="li-create-hero">
      <div className="li-create-cards" aria-hidden="true"><span /><span /><span><Icon name="box" size={20} /></span></div>
      <p className="li-create-title" aria-hidden="true">New workspace</p>
      <p className="li-create-description">Keep brands, campaigns and creators apart for each client you run.</p>
    </div>
    <div className="li-create-name" data-invalid={error ? true : undefined}>
      <span className="li-create-dot" aria-hidden="true" />
      <input type="text" aria-label="Name" placeholder="Name" defaultValue={name} readOnly aria-invalid={error ? true : undefined} />
    </div>
    {error ? <span className="li-field-error li-create-error">{error}</span> : null}
  </SheetPanel>
)
const tile = (letter: string, color: string) => (
  <span aria-hidden="true" style={{ width: '1.375rem', height: '1.375rem', borderRadius: '0.375rem', background: color, color: '#fff', fontSize: '0.6875rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{letter}</span>
)
const recent = { label: 'Recent', items: [{ label: 'Summer hydration', icon: tile('S', '#2A9A80') }, { label: 'Dana Hughes', icon: <Avatar name="Dana Hughes" size="sm" tone="blue" /> }] }
const goTo = { label: 'Go to', items: [{ label: 'Campaigns', icon: <Icon name="megaphone" />, keys: ['G', 'C'] }, { label: 'Creators', icon: <Icon name="users" />, keys: ['G', 'R'] }] }
const actionsGroup = { label: 'Actions', items: [{ label: 'New campaign', icon: <Icon name="plus" />, keys: ['N'] }, { label: 'Invite creators', icon: <Icon name="users" /> }] }

const steps = [{ label: 'Brief' }, { label: 'Creators' }, { label: 'Budget' }, { label: 'Review' }]
const crumbs = [{ label: 'Campaigns', href: '#' }, { label: 'Summer hydration', href: '#' }, { label: 'Content' }]
const tabs = (count: 4 | 5 = 4) => [
  { label: 'Home', href: '#home', icon: <Icon name="home" size={22} /> },
  { label: 'Campaigns', href: '#campaigns', icon: <Icon name="megaphone" size={22} /> },
  { label: 'Creators', href: '#creators', icon: <Icon name="users" size={22} /> },
  ...(count === 5 ? [{ label: 'Messages', href: '#messages', icon: <Icon name="message" size={22} /> }] : []),
  { label: 'Alerts', href: '#alerts', icon: <Icon name="bell" size={22} />, badge: 2 },
]
const phone = (children: ReactNode) => <div style={{ width: 360, maxWidth: '100%', borderRadius: 28, overflow: 'hidden', background: 'var(--li-color-bg-canvas)', boxShadow: '0 0 0 1px var(--li-color-border-default)' }}>{children}</div>
const nav = (collapsed = false) => (
  <div style={{ height: 420, width: 'fit-content' }}>
    <Sidebar collapsed={collapsed}>
      <SidebarSection title="Workspace">
        <SidebarItem href="#home" label="Home" icon={<Icon name="home" />} />
        <SidebarItem href="#campaigns" label="Campaigns" icon={<Icon name="megaphone" />} current count={12} />
        <SidebarItem href="#creators" label="Creators" icon={<Icon name="users" />} badge={3} />
        <SidebarItem href="#payouts" label="Payouts" icon={<Icon name="card" />} />
      </SidebarSection>
      <SidebarSection title="Settings">
        <SidebarItem href="#settings" label="Settings" icon={<Icon name="settings" />} />
      </SidebarSection>
    </Sidebar>
  </div>
)
const navItem = <div style={{ ...w(264), height: 'auto' }}><Sidebar><SidebarSection title="Workspace" collapsible={false}><SidebarItem href="#creators" label="Creators" icon={<Icon name="users" />} count={248} /></SidebarSection></Sidebar></div>
const faq = (extra: { open?: string[]; disabled?: boolean } = {}) => (
  <div style={w(440)}>
    <Accordion defaultValue={extra.open ?? []}>
      <AccordionItem value="paid" title="When do creators get paid?" disabled={extra.disabled ?? false}>Every Friday for posts approved by Wednesday. Payouts reach most banks by Monday.</AccordionItem>
    </Accordion>
  </div>
)
const ret = () => (
  <div>
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--li-color-text-secondary)' }}>
      Return on spend
      <Popover trigger={<Icon name="info" />} triggerLabel="About return on spend" title="Return on spend">
        <p>Attributed revenue divided by what you paid creators in the same period.</p>
        <Link href="#attribution">Learn how we attribute</Link>
      </Popover>
    </span>
  </div>
)
const autoApprove = (
  <Popover trigger="Auto-approve" title="Auto-approve posts">
    <p>Posts from creators you have worked with twice are approved without review.</p>
    <span style={{ alignSelf: 'flex-end', display: 'flex', gap: 8, marginTop: 4 }}><Button size="sm" variant="ghost">Not now</Button><Button size="sm" variant="ink">Turn on</Button></span>
  </Popover>
)
const glyph = (d: string) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
const metric = (extra: object = {}) => <div style={w(260)}><MetricCard title="Attributed revenue" icon={glyph('M4 19h16 M7 15l4-4 3 3 5-6')} value="$18,420" change={{ value: 24.1, unit: '%' }} comparison="vs $14,850" {...extra} /></div>
const fourMetrics = (
  <>
    <MetricCard title="Revenue" icon={glyph('M4 19h16 M7 15l4-4 3 3 5-6')} value="$18,420" change={{ value: 24.1, unit: '%' }} comparison="vs $14,850" />
    <MetricCard title="Return" icon={glyph('M20 11a8 8 0 1 0-2 6 M20 5v6h-6')} value="2.7×" change={{ value: -0.4 }} comparison="vs 3.1×" />
    <MetricCard title="Live posts" icon={glyph('M4 6h11v12H4z M15 10l5-3v10l-5-3')} value="59" change={{ value: 11, decimals: 0 }} comparison="vs 48" />
    <MetricCard title="Cost per post" icon={glyph('M4 4h8l8 8-8 8-8-8z')} value="$142" change={{ value: 0 }} comparison="vs $142" />
  </>
)
const action = (extra: object = {}) => <div style={w(300)}><ActionCard title="Content awaiting approval" tone="orange" icon={glyph('M7 3h7l5 5v13H7z M14 3v5h5')} value="07" unit="assets" context="2 are due to post today" action={<Button>Open queue</Button>} {...extra} /></div>
const widget = (extra: object = {}) => (
  <div style={{ ...w(220), display: 'grid' }}>
    <WidgetCard label="Live posts" href="#posts" style={{ minHeight: 220 }} {...extra}><span style={{ fontSize: 48, lineHeight: 1, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>59</span><span style={{ fontSize: 13, color: 'var(--li-color-success-fg)' }}>+11 this week</span></WidgetCard>
  </div>
)
const kanban = (extra: object = {}) => (
  <div style={w(280)}>
    <KanbanCard title="Film unboxing reel" href="#cam-142" reference="CAM-142" icon={glyph('M4 6h11v12H4z M15 10l5-3v10l-5-3')} tone="orange" meta={[{ label: 'Creator', value: 'Dana Hughes' }, { label: 'Due', value: '21 Mar' }, { label: 'Budget', value: '$420' }]} comments={3} files={2} owner="Dana Hughes" {...extra} />
  </div>
)

export const overlays: Record<string, Spec> = {
  // Navigation
  accordion: {
    variants: [
      { label: 'Bordered', node: <div style={w(520)}><Accordion defaultValue={['approved']}><AccordionItem value="approved" title="What counts as an approved post?">A post is approved once you accept it in the content queue.</AccordionItem><AccordionItem value="paid" title="When do creators get paid?">Every Friday for posts approved by Wednesday.</AccordionItem><AccordionItem value="pause" title="Can I pause a campaign?">Yes. Live posts stay up.</AccordionItem></Accordion></div> },
      { label: 'Several open', node: <div style={w(520)}><Accordion defaultValue={['approved', 'paid']}><AccordionItem value="approved" title="What counts as an approved post?">A post is approved once you accept it in the content queue.</AccordionItem><AccordionItem value="paid" title="When do creators get paid?">Every Friday for posts approved by Wednesday.</AccordionItem></Accordion></div> },
    ],
    states: [
      { label: 'Closed', node: faq() },
      { label: 'Hover', node: faq(), force: ['hover'], target: 'button' },
      { label: 'Focus-visible', node: faq(), force: ['focus'], target: 'button' },
      { label: 'Open', node: faq({ open: ['paid'] }) },
      { label: 'Disabled', node: faq({ disabled: true }) },
    ],
  },
  breadcrumbs: {
    columns: 2,
    variants: [
      { label: 'Full path', node: <StaticBreadcrumbs items={crumbs} /> },
      { label: 'Collapsed · middle levels in a menu', node: <StaticBreadcrumbs items={[{ label: 'Campaigns', href: '#' }, { label: 'Summer hydration', href: '#' }, { label: 'Content', href: '#' }, { label: 'Dana Hughes', href: '#' }, { label: 'Post 12' }]} /> },
    ],
    states: [
      { label: 'Link', node: <StaticBreadcrumbs items={crumbs} /> },
      { label: 'Hover', node: <StaticBreadcrumbs items={crumbs} />, force: ['hover'], target: 'li:nth-child(2) a' },
      { label: 'Focus-visible', node: <StaticBreadcrumbs items={crumbs} />, force: ['focus'], target: 'li:nth-child(2) a' },
      { label: 'Current page', node: <StaticBreadcrumbs items={crumbs} />, force: ['hover'], target: '[aria-current]' },
    ],
  },
  pagination: {
    variants: [
      { label: 'Full', node: <StaticPagination page={3} /> },
      { label: 'Compact · for narrow panels', node: <div style={w(380)}><StaticPagination page={3} compact /></div> },
    ],
    states: [
      { label: 'First page · Prev disabled', node: <StaticPagination page={1} compact />, wide: true },
      { label: 'Hover · page 2', node: <StaticPagination page={1} />, force: ['hover'], target: '[aria-label="Page 2"], li:nth-child(3) button', wide: true },
      { label: 'Focus-visible · page 3', node: <StaticPagination page={1} />, force: ['focus'], target: '[aria-label="Page 3"], li:nth-child(4) button', wide: true },
    ],
  },
  stepper: {
    variants: [
      { label: 'Horizontal', node: <div style={w(640)}><StaticStepper steps={steps} current={1} /></div> },
      { label: 'Vertical · narrow layouts', node: <div style={w(240)}><StaticStepper steps={steps} current={2} orientation="vertical" /></div> },
    ],
    states: [
      { label: 'Done · hover', node: <div style={w(520)}><StaticStepper steps={steps} current={2} /></div>, force: ['hover'], target: 'button', wide: true },
      { label: 'Step needs attention', node: <div style={w(520)}><StaticStepper steps={[steps[0]!, { label: 'Creators', error: true }, steps[2]!, steps[3]!]} current={2} /></div>, wide: true },
    ],
  },
  sidebar: {
    columns: 2,
    variants: [
      { label: 'Expanded · 264 px', node: nav() },
      { label: 'Collapsed · 64 px, under 1024 px', node: nav(true) },
    ],
    states: [
      { label: 'Item', node: navItem },
      { label: 'Hover', node: navItem, force: ['hover'], target: 'a' },
      { label: 'Focus-visible', node: navItem, force: ['focus'], target: 'a' },
      { label: 'Current page', node: <div style={w(264)}><Sidebar><SidebarSection title="Workspace" collapsible={false}><SidebarItem href="#creators" label="Creators" icon={<Icon name="users" />} count={248} current /></SidebarSection></Sidebar></div> },
    ],
  },
  'mobile-tab-bar': {
    columns: 2,
    variants: [
      { label: 'Four tabs', node: phone(<><MobileTopBar title="Campaigns" backHref="#" /><div style={{ height: 120 }} /><MobileTabBar current="#campaigns" items={tabs()} /></>) },
      { label: 'Five tabs', node: phone(<><div style={{ height: 60 }} /><MobileTabBar current="#home" items={tabs(5)} /></>) },
    ],
    states: [
      { label: 'Current', node: phone(<MobileTabBar current="#campaigns" items={tabs()} />) },
      { label: 'Pressed', node: phone(<MobileTabBar current="#campaigns" items={tabs()} />), force: ['active'], target: 'a[href="#creators"]' },
      { label: 'Focus-visible', node: phone(<MobileTabBar current="#campaigns" items={tabs()} />), force: ['focus'], target: 'a[href="#creators"]' },
      { label: 'With badge', node: phone(<MobileTabBar current="#alerts" items={tabs()} />) },
    ],
  },
  'page-header': {
    variants: [
      { label: 'With breadcrumbs', node: <div style={w(880)}><PageHeader title="Summer hydration" breadcrumbs={<StaticBreadcrumbs items={[{ label: 'Campaigns', href: '#' }, { label: 'Summer hydration' }]} />} actions={<><Button variant="secondary">Pause</Button><Button>Edit campaign</Button></>} meta="Live since 2 Mar" /></div> },
      { label: 'Title and actions only', node: <div style={w(880)}><PageHeader title="Overview" icon={<Icon name="home" />} actions={<><IconButton icon={<Icon name="refresh" />} aria-label="Refresh" /><Button leadingIcon={<Icon name="plus" />}>New campaign</Button></>} /></div> },
    ],
  },
  'command-menu': {
    variants: [
      { label: 'Nothing typed · recent and go to', node: <CommandPanel groups={[recent, goTo, actionsGroup]} /> },
      { label: 'Typing · grouped results', node: <CommandPanel query="su" groups={[{ label: 'Campaigns', items: [{ label: 'Summer hydration', icon: tile('S', '#2A9A80') }] }, { label: 'Creators', items: [{ label: 'Sam Reyes', icon: <Avatar name="Sam Reyes" size="sm" tone="teal" /> }] }]} /> },
    ],
    states: [
      { label: 'No results', node: <CommandPanel query="refunds" groups={[]} />, wide: true },
      { label: 'Loading more', node: <CommandPanel query="dana" groups={[]} loading="Searching creators" />, wide: true },
    ],
  },
  // Overlays
  dialog: {
    variants: [
      { label: 'Destructive · alertdialog', node: deleteDialog() },
      { label: 'Short task · 480 px', node: inviteDialog() },
    ],
    states: [
      { label: 'Field error', node: inviteDialog({ error: 'Add the part after the @, like nairstudio.co' }), wide: true },
      { label: 'Submitting', node: inviteDialog({ sending: true }), wide: true },
      { label: 'Destructive, working', node: deleteDialog(true), wide: true },
      { label: 'Focus-visible on action', node: deleteDialog(), force: ['focus'], target: '.li-dialog-footer button:last-child', wide: true },
    ],
  },
  sheet: {
    columns: 2,
    variants: [{ label: 'Centred · desktop and tablet', node: filters() }],
    states: [
      { label: 'Done disabled · nothing changed yet', node: filters('blocked') },
      { label: 'Saving', node: filters('saving') },
    ],
  },
  'create-sheet': {
    columns: 2,
    variants: [
      { label: 'Empty · Done disabled', node: createSheet() },
      { label: 'Filled · Done enabled', node: createSheet({ name: 'Northside Nutrition' }) },
    ],
    states: [
      { label: 'Typing the name', node: createSheet({ name: 'North' }), force: ['focus'], target: 'input' },
      { label: 'Name already taken', node: createSheet({ name: 'Northside', error: 'A workspace called Northside already exists' }) },
    ],
  },
  popover: {
    variants: [
      { label: 'Help · title, text and a link', node: ret(), open: true, target: 'button', minHeight: 170 },
      { label: 'With actions · two buttons', node: autoApprove, open: true, target: 'button', minHeight: 180 },
    ],
    states: [
      { label: 'Closed', node: ret() },
      { label: 'Trigger hover', node: ret(), force: ['hover'], target: 'button' },
      { label: 'Trigger focus-visible', node: ret(), force: ['focus'], target: 'button' },
      { label: 'Open', node: ret(), open: true, target: 'button', minHeight: 200, wide: true },
    ],
  },
  menu: {
    columns: 2,
    variants: [
      { label: 'Actions', node: <div style={{ minHeight: 260 }}><ActionsMenu /></div>, open: true, target: 'button' },
      { label: 'Checkable · columns', node: <div style={{ minHeight: 260 }}><ColumnsMenu /></div>, open: true, target: 'button' },
      { label: 'With search', node: <div style={{ minHeight: 300 }}><ColumnsMenu searchable /></div>, open: true, target: 'button' },
    ],
    states: [
      { label: 'Trigger, focus-visible', node: <ActionsMenu />, force: ['focus'], target: 'button' },
      { label: 'Open · item hover, destructive and disabled', node: <ActionsMenu />, open: true, target: 'button', minHeight: 288 },
    ],
  },
  toast: {
    columns: 2,
    variants: [
      { label: 'Neutral', node: <StaticToast message="Link copied" /> },
      { label: 'Success with action', node: <StaticToast message="Summer hydration paused" tone="success" withAction="Undo" /> },
      { label: 'Error with retry', node: <StaticToast message="Could not send 3 invites" tone="error" withAction="Retry" /> },
      { label: 'Progress', node: <StaticToast message="Exporting 248 rows" tone="loading" /> },
    ],
    states: [
      { label: 'Visible · 5 s timer', node: <StaticToast message="Link copied" /> },
      { label: 'Focus-visible on action', node: <StaticToast message="Summer hydration paused" tone="success" withAction="Undo" />, force: ['focus'], target: '.li-toast-action' },
      { label: 'Error · stays until dismissed', node: <StaticToast message="Could not send 3 invites" tone="error" withAction="Retry" /> },
      { label: 'Stack · max three', node: <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 360, maxWidth: '100%' }}><StaticToast message="Link copied" /><StaticToast message="Summer hydration paused" tone="success" withAction="Undo" /><StaticToast message="Exporting 248 rows" tone="loading" /></div> },
    ],
  },
  'notification-list': {
    columns: 2,
    variants: [
      { label: 'Popover from the bell · 400 px', node: <div style={w(400)}><StaticNotifications /></div> },
      { label: 'Unread only', node: <div style={w(400)}><StaticNotifications unreadOnly /></div> },
    ],
    states: [
      { label: 'All caught up', node: <div style={w(360)}><StaticNotifications state="empty" /></div> },
      { label: 'Loading', node: <div style={w(360)}><StaticNotifications state="loading" /></div> },
      { label: 'Row hover and focus', node: <div style={w(360)}><StaticNotifications /></div>, force: ['hover', 'focus'], target: 'li button, li a, [role="listitem"] button', wide: true },
      { label: 'Bell', node: <StaticBell count={2} /> },
      { label: 'Bell hover', node: <StaticBell count={2} />, force: ['hover'] },
      { label: 'Bell focus-visible', node: <StaticBell count={2} />, force: ['focus'] },
      { label: 'No unread', node: <StaticBell count={0} /> },
    ],
  },
  banner: {
    variants: [
      { label: 'With link and dismiss', node: <div style={w(720)}><StaticBanner link="Details">Scheduled maintenance on Saturday from 2 am to 3 am. Campaigns keep running.</StaticBanner></div> },
      { label: 'Message only · cannot be dismissed while it is true', node: <div style={w(720)}><StaticBanner icon="warning" dismissible={false}>Payouts are paused while we verify your bank details.</StaticBanner></div> },
      { label: 'Phones · wraps to two lines', node: <div style={w(360)}><StaticBanner link="Details">Scheduled maintenance on Saturday from 2 am to 3 am.</StaticBanner></div> },
    ],
    states: [
      { label: 'Dismiss hover', node: <StaticBanner link="Details">Maintenance on Saturday, 2 am to 3 am.</StaticBanner>, force: ['hover'], target: '[aria-label="Dismiss"]', wide: true },
      { label: 'Dismiss focus-visible', node: <StaticBanner link="Details">Maintenance on Saturday, 2 am to 3 am.</StaticBanner>, force: ['focus'], target: '[aria-label="Dismiss"]', wide: true },
    ],
  },
  // States
  'empty-state': {
    variants: [
      { label: 'Page · first run', node: <div style={w(480)}><EmptyState icon={<Icon name="megaphone" size={28} />} title="No campaigns yet" description="Create your first campaign and we will suggest creators who fit your brand." actions={<><Button>Learn more</Button><Button variant="primary">New campaign</Button></>} /></div> },
      { label: 'No results · filters', node: <div style={w(480)}><EmptyState icon={<Icon name="filter" size={28} />} title="No campaigns match these filters" description="Try fewer filters or a wider date range." actions={<Button>Clear filters</Button>} /></div> },
      { label: 'Inline · inside a card or table', node: <div style={w(420)}><EmptyState size="compact" title="No payouts this month" description="Approved posts are paid every Friday." actions={<Button size="sm">View schedule</Button>} /></div> },
    ],
  },
  'error-state': {
    columns: 2,
    variants: [
      { label: 'Failed to load', node: <div style={w(480)}><StaticError title="We could not load campaigns" /></div> },
      { label: 'Not found · 404', node: <div style={w(480)}><StaticError kind="not-found" /></div> },
      { label: 'No access', node: <div style={w(480)}><StaticError kind="no-access" title="You do not have access to Payouts" description="Owners and finance admins can see payouts. Ask Maya Brooks for access." /></div> },
      { label: 'Inline · inside a card or table', node: <div style={w(420)}><StaticError compact title="Could not load posts" description="Your data is safe. Try again in a moment." /></div> },
    ],
    states: [
      { label: 'Trying again', node: <div style={w(420)}><StaticError retrying title="We could not load campaigns" /></div> },
      { label: 'Still failing · after 3 tries', node: <div style={w(420)}><StaticError title="We could not load campaigns" description="Your data is safe. It is still not loading. Check the status page or try later." /></div> },
    ],
  },
  // Data display cards
  'metric-card': {
    variants: [{ label: 'Tray of four', node: <Tray columns={4} style={{ width: '100%' }}>{fourMetrics}</Tray> }],
    states: [
      { label: 'Loading', node: metric({ loading: true }) },
      { label: 'No data yet', node: metric({ value: undefined, change: undefined, comparison: undefined }) },
      { label: 'Negative change', node: metric({ title: 'Return on spend', value: '2.7×', change: { value: -0.4 }, comparison: 'vs 3.1×' }) },
    ],
  },
  'action-card': {
    columns: 2,
    variants: [{ label: 'Tray of three', node: <Tray columns={3} style={{ width: '100%' }}><ActionCard title="Balance" tone="blue" icon={glyph('M4 4h8l8 8-8 8-8-8z')} value="$14.00" context="Covers 0 of 22" contextTone="warning" action={<Button variant="ink">Add funds</Button>} /><ActionCard title="Content" tone="orange" icon={glyph('M7 3h7l5 5v13H7z M14 3v5h5')} value="07" unit="assets" context="2 due today" action={<Button>Open queue</Button>} /><ActionCard title="Applications" tone="teal" icon={glyph('M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21a6 6 0 0 1 12 0 M17 11a3 3 0 1 0 0-6 M17 15a5 5 0 0 1 5 5')} value="22" unit="creators" context="4 waiting" action={<Button>Review</Button>} /></Tray> }],
    states: [
      { label: 'Action hover', node: action(), force: ['hover'], target: 'button' },
      { label: 'Action focus-visible', node: action(), force: ['focus'], target: 'button' },
      { label: 'Loading', node: action({ loading: true }) },
    ],
  },
  'widget-card': {
    states: [
      { label: 'Link card hover', node: widget(), force: ['hover'], target: 'a' },
      { label: 'Link card focus-visible', node: widget(), force: ['focus'], target: 'a' },
      { label: 'Loading', node: widget({ loading: true }) },
    ],
  },
  'kanban-card': {
    columns: 2,
    states: [
      { label: 'Default', node: kanban() },
      { label: 'Hover', node: kanban(), force: ['hover'], target: 'a' },
      { label: 'Focus-visible', node: kanban(), force: ['focus'], target: 'a' },
      { label: 'Without a link', node: kanban({ href: undefined }) },
    ],
  },
  'form-layout': {
    variants: [
      {
        label: 'Footer save states',
        node: (
          <div className="spec-stack" style={w(640)}>
            <div><FormFooter saveState="saved" saveText="Saved 2 minutes ago"><Button variant="secondary">Save draft</Button><Button variant="primary">Publish</Button></FormFooter></div>
            <div><FormFooter saveState="dirty"><Button variant="secondary">Save draft</Button><Button variant="primary">Publish</Button></FormFooter></div>
            <div><FormFooter saveState="saving"><Button variant="secondary" loading>Save draft</Button><Button variant="primary" disabled>Publish</Button></FormFooter></div>
            <div><FormFooter saveState="error"><Button variant="secondary">Save draft</Button><Button variant="primary">Publish</Button></FormFooter></div>
          </div>
        ),
      },
    ],
  },
  'detail-view': {
    columns: 2,
    states: [
      { label: 'Loading', node: (
        <div role="status" aria-label="Loading invoice" style={{ display: 'grid', gridTemplateColumns: '2fr 3fr', gap: 16, width: '100%' }}>
          <div className="spec-stack"><Skeleton /><Skeleton /><Skeleton /><Skeleton /><Skeleton /></div>
          <div className="spec-stack"><Skeleton width="70%" /><Skeleton shape="block" height={36} /><Skeleton shape="block" height={64} /></div>
        </div>
      ) },
      { label: 'Not found', node: <Card style={w(420)}><EmptyState size="compact" title="We cannot find invoice INV-2099" description="It may have been deleted. Go back to Invoices." /></Card> },
    ],
  },
}
