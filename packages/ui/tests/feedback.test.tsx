// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Banner, EmptyState, ErrorState, NotificationBell, NotificationList, type NotificationItem } from '../src/index.js'

afterEach(cleanup)

const items: NotificationItem[] = [
  { id: '1', actor: { name: 'Dana Hughes' }, message: 'Dana Hughes submitted 2 posts', time: '12 min ago', unread: true },
  { id: '2', actor: { name: 'Sam Reyes' }, message: 'Sam Reyes accepted your invite', time: '1 h ago' },
]

describe('Banner', () => {
  it('is a status with a labelled dismiss button', () => {
    const onDismiss = vi.fn()
    render(<Banner onDismiss={onDismiss} action={<a href="#d">Details</a>}>Maintenance on Saturday.</Banner>)
    expect(screen.getByRole('status').textContent).toContain('Maintenance on Saturday.')
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }))
    expect(onDismiss).toHaveBeenCalledOnce()
  })

  it('has no dismiss button without onDismiss', () => {
    render(<Banner>Payouts are paused.</Banner>)
    expect(screen.queryByRole('button')).toBeNull()
  })
})

describe('NotificationList', () => {
  it('says Unread in text and filters the Unread tab', () => {
    render(<NotificationList items={items} />)
    const rows = screen.getAllByRole('button', { name: /submitted|accepted/ })
    expect(rows[0]!.textContent).toContain('Unread')
    expect(rows[1]!.textContent).not.toContain('Unread')
    fireEvent.click(screen.getByRole('tab', { name: /Unread/ }))
    const panel = screen.getByRole('tabpanel')
    expect(panel.textContent).toContain('Dana Hughes submitted')
    expect(panel.textContent).not.toContain('Sam Reyes accepted')
  })

  it('marks all as read and opens a row', () => {
    const onMarkAllRead = vi.fn()
    const onSelect = vi.fn()
    render(<NotificationList items={items} onMarkAllRead={onMarkAllRead} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole('button', { name: 'Mark all as read' }))
    expect(onMarkAllRead).toHaveBeenCalledOnce()
    fireEvent.click(screen.getByRole('button', { name: /Sam Reyes accepted/ }))
    expect(onSelect).toHaveBeenCalledWith(items[1])
  })

  it('hides Mark all as read when nothing is unread and shows the empty state', () => {
    render(<NotificationList items={[]} onMarkAllRead={() => {}} />)
    expect(screen.queryByRole('button', { name: 'Mark all as read' })).toBeNull()
    expect(screen.getByText('You are all caught up')).toBeTruthy()
  })

  it('names the bell with the count', () => {
    render(<NotificationBell count={2} />)
    expect(screen.getByRole('button', { name: 'Notifications, 2 unread' })).toBeTruthy()
  })
})

describe('EmptyState', () => {
  it('uses a heading and hides the illustration', () => {
    const { container } = render(<EmptyState title="No campaigns yet" description="Create one." headingLevel={2} />)
    expect(screen.getByRole('heading', { level: 2, name: 'No campaigns yet' })).toBeTruthy()
    expect(container.querySelector('[aria-hidden="true"].li-empty-cards')).toBeTruthy()
  })

  it('drops the illustration when compact', () => {
    const { container } = render(<EmptyState size="compact" title="No posts" />)
    expect(container.querySelector('.li-empty-cards')).toBeNull()
  })
})

describe('ErrorState', () => {
  it('is an alert with default copy and Try again', () => {
    const onRetry = vi.fn()
    render(<ErrorState onRetry={onRetry} />)
    expect(screen.getByRole('alert').textContent).toContain('Your data is safe')
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalledOnce()
  })

  it('shows retrying as busy and uses the kind copy', () => {
    render(<ErrorState kind="not-found" onRetry={() => {}} retrying />)
    expect(screen.getByRole('heading', { name: 'We cannot find that page' })).toBeTruthy()
    expect(screen.getByRole('button', { name: /Trying again/ }).getAttribute('aria-busy')).toBe('true')
  })
})
