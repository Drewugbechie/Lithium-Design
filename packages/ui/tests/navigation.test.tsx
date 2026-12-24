// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { Accordion, AccordionItem, Breadcrumbs, CommandMenu, Link, MobileTabBar, PageHeader, Pagination, Sidebar, SidebarItem, SidebarSection, Stepper } from '../src/index'

afterEach(cleanup)

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) { this.setAttribute('open', '') }
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) { this.removeAttribute('open') }
})

describe('Accordion', () => {
  it('opens the default row and toggles aria-expanded', () => {
    render(
      <Accordion defaultValue={['a']}>
        <AccordionItem value="a" title="When do creators get paid?">Every Friday.</AccordionItem>
        <AccordionItem value="b" title="Can I pause a campaign?">Yes.</AccordionItem>
      </Accordion>,
    )
    const first = screen.getByRole('button', { name: 'When do creators get paid?' })
    const second = screen.getByRole('button', { name: 'Can I pause a campaign?' })
    expect(first.getAttribute('aria-expanded')).toBe('true')
    expect(second.getAttribute('aria-expanded')).toBe('false')
    expect(first.closest('h3')).not.toBeNull()
    const panel = document.getElementById(second.getAttribute('aria-controls')!)!
    expect(panel.hasAttribute('inert')).toBe(true)
    fireEvent.click(second)
    expect(second.getAttribute('aria-expanded')).toBe('true')
    expect(panel.hasAttribute('inert')).toBe(false)
    expect(first.getAttribute('aria-expanded')).toBe('true')
  })

  it('keeps one row open with type="single"', () => {
    render(
      <Accordion type="single" defaultValue={['a']}>
        <AccordionItem value="a" title="One">1</AccordionItem>
        <AccordionItem value="b" title="Two">2</AccordionItem>
      </Accordion>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Two' }))
    expect(screen.getByRole('button', { name: 'One' }).getAttribute('aria-expanded')).toBe('false')
  })
})

describe('Breadcrumbs', () => {
  it('marks the current page and collapses long paths', () => {
    render(<Breadcrumbs homeHref="/" items={[{ label: 'Campaigns', href: '/c' }, { label: 'Summer', href: '/c/s' }, { label: 'Content', href: '/c/s/c' }, { label: 'Dana', href: '/d' }, { label: 'Post 12' }]} />)
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(within(nav).getByText('Post 12').getAttribute('aria-current')).toBe('page')
    expect(within(nav).queryByRole('link', { name: 'Post 12' })).toBeNull()
    expect(within(nav).getByRole('link', { name: 'Home' })).toBeTruthy()
    expect(within(nav).queryByRole('link', { name: 'Summer' })).toBeNull()
    expect(within(nav).getByRole('button', { name: 'Show 3 hidden levels' })).toBeTruthy()
  })
})

describe('Link', () => {
  it('says external links open in a new tab', () => {
    render(<Link href="https://status.stripe.com" external variant="standalone">Stripe status</Link>)
    // The space before the bracket depends on the stylesheet, which these tests do not load.
    const link = screen.getByRole('link', { name: /^Stripe status\s*\(opens in a new tab\)$/ })
    expect(link.getAttribute('target')).toBe('_blank')
    expect(link.getAttribute('rel')).toContain('noopener')
  })
})

describe('CommandMenu', () => {
  const groups = (onSelect: () => void) => [
    { label: 'Campaigns', items: [{ id: 'summer', label: 'Summer hydration', onSelect }, { id: 'stir', label: 'Stir in strength', onSelect: () => {} }] },
    { label: 'Actions', items: [{ id: 'new', label: 'New campaign', keywords: ['create'], shortcut: ['N'], onSelect: () => {} }] },
  ]

  it('opens on Cmd+K and filters by label and keyword', () => {
    const onOpenChange = vi.fn()
    const { rerender } = render(<CommandMenu open={false} onOpenChange={onOpenChange} groups={groups(() => {})} />)
    fireEvent.keyDown(window, { key: 'k', metaKey: true })
    expect(onOpenChange).toHaveBeenCalledWith(true)
    rerender(<CommandMenu open onOpenChange={onOpenChange} groups={groups(() => {})} />)
    const input = screen.getByRole('combobox', { name: 'Search' })
    fireEvent.change(input, { target: { value: 'create' } })
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['New campaignN'])
    fireEvent.change(input, { target: { value: 'zzz' } })
    expect(screen.getByText(/No results for/)).toBeTruthy()
  })

  it('moves with arrow keys across groups and runs the result on Enter', () => {
    const onSelect = vi.fn()
    const onOpenChange = vi.fn()
    render(<CommandMenu open onOpenChange={onOpenChange} groups={groups(onSelect)} />)
    const input = screen.getByRole('combobox', { name: 'Search' })
    const options = screen.getAllByRole('option')
    expect(options[0]!.getAttribute('aria-selected')).toBe('true')
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(input.getAttribute('aria-activedescendant')).toBe(options[2]!.id)
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(input.getAttribute('aria-activedescendant')).toBe(options[0]!.id)
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onSelect).toHaveBeenCalledOnce()
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
})

describe('MobileTabBar', () => {
  it('marks the current tab and reads badges as part of the name', () => {
    render(<MobileTabBar current="#a" items={[{ label: 'Home', href: '#h', icon: null }, { label: 'Alerts', href: '#a', icon: null, badge: 2 }]} />)
    const alerts = screen.getByRole('link', { name: /^Alerts ?, 2 new$/ })
    expect(alerts.getAttribute('aria-current')).toBe('page')
    expect(screen.getByRole('link', { name: 'Home' }).getAttribute('aria-current')).toBeNull()
  })
})

describe('PageHeader', () => {
  it('renders the title as the h1 with actions and filters', () => {
    render(<PageHeader title="Overview" actions={<button type="button">New campaign</button>} filters={<span>Last 30 days</span>} meta="Updated 4 min ago" />)
    expect(screen.getByRole('heading', { level: 1, name: 'Overview' })).toBeTruthy()
    expect(screen.getByText('Updated 4 min ago')).toBeTruthy()
  })
})

describe('Pagination', () => {
  it('shows the range, marks the current page and disables Prev on page 1', () => {
    const onPageChange = vi.fn()
    render(<Pagination page={1} total={248} onPageChange={onPageChange} pageSizeOptions={[10, 25]} />)
    expect(screen.getByText('Showing 1 to 10 of 248')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Page 1' }).getAttribute('aria-current')).toBe('page')
    expect((screen.getByRole('button', { name: /Prev/ }) as HTMLButtonElement).disabled).toBe(true)
    expect(screen.getByRole('button', { name: 'Page 25' })).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Page 10' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: /Next/ }))
    expect(onPageChange).toHaveBeenCalledWith(2)
    expect(screen.getByRole('combobox', { name: 'Rows' })).toBeTruthy()
  })

  it('shows neighbours around a middle page', () => {
    render(<Pagination page={12} total={248} onPageChange={() => {}} />)
    const pages = screen.getAllByRole('button', { name: /^Page / }).map((b) => b.textContent)
    expect(pages).toEqual(['1', '11', '12', '13', '25'])
  })
})

describe('Sidebar', () => {
  it('is a labelled nav with a current item and collapsible sections', () => {
    render(
      <Sidebar>
        <SidebarSection>
          <SidebarItem href="#" label="Overview" icon={null} current />
          <SidebarItem href="#" label="Messages" icon={null} badge={3} />
        </SidebarSection>
        <SidebarSection title="Work">
          <SidebarItem href="#" label="Creators" icon={null} count={48} />
        </SidebarSection>
      </Sidebar>,
    )
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Overview' }).getAttribute('aria-current')).toBe('page')
    expect(within(nav).getByRole('link', { name: /^Messages ?, 3 new$/ })).toBeTruthy()
    const work = within(nav).getByRole('button', { name: 'Work' })
    fireEvent.click(work)
    expect(work.getAttribute('aria-expanded')).toBe('false')
    expect(within(nav).queryByRole('link', { name: /Creators/ })).toBeNull()
  })

  it('keeps item names when collapsed to icons', () => {
    render(<Sidebar collapsed><SidebarSection><SidebarItem href="#" label="Campaigns" icon={null} /></SidebarSection></Sidebar>)
    const link = screen.getByRole('link', { name: 'Campaigns' })
    expect(link.getAttribute('title')).toBe('Campaigns')
  })
})

describe('Stepper', () => {
  it('lists steps with their status and only done steps are clickable', () => {
    const onStepClick = vi.fn()
    render(<Stepper steps={[{ label: 'Brief' }, { label: 'Creators' }, { label: 'Budget' }]} current={1} onStepClick={onStepClick} />)
    const items = screen.getAllByRole('listitem')
    expect(items[1]!.getAttribute('aria-current')).toBe('step')
    expect(items[0]!.textContent).toContain('Done')
    expect(items[2]!.textContent).toContain('Not started')
    expect(screen.getAllByRole('button')).toHaveLength(1)
    fireEvent.click(screen.getByRole('button', { name: /Brief/ }))
    expect(onStepClick).toHaveBeenCalledWith(0)
  })
})
