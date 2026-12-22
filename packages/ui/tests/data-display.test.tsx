// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { ActionCard, Button, DescriptionList, KanbanCard, LegendList, MetricCard, TickProgress, WidgetCard } from '../src/index.js'

afterEach(cleanup)

describe('ActionCard', () => {
  it('has a heading, value, context and one named action', () => {
    render(<ActionCard title="Available to spend" icon={<svg />} value="$14.00" context="Covers 0 of 22" action={<Button>Add funds</Button>} />)
    expect(screen.getByRole('heading', { name: 'Available to spend' })).toBeTruthy()
    expect(screen.getByText('$14.00')).toBeTruthy()
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })

  it('hides the action while loading', () => {
    render(<ActionCard title="Queue" icon={<svg />} value="07" action={<Button>Open queue</Button>} loading />)
    expect(screen.queryByRole('button')).toBeNull()
  })
})

describe('MetricCard', () => {
  it('announces the direction of the change', () => {
    render(<MetricCard title="Revenue" value="$18,420" change={{ value: 24.1, unit: '%' }} comparison="vs $14,850" />)
    expect(screen.getByRole('heading', { name: 'Revenue' })).toBeTruthy()
    expect(screen.getByText(/Up/).textContent).toContain('Up')
    expect(screen.getByText('vs $14,850')).toBeTruthy()
  })

  it('shows the empty text without a value', () => {
    render(<MetricCard title="Live posts" />)
    expect(screen.getByText('No data in this period yet')).toBeTruthy()
  })
})

describe('WidgetCard', () => {
  it('is a heading inside an article, or a link with href', () => {
    const { rerender } = render(<WidgetCard label="Active shoppers">179</WidgetCard>)
    expect(screen.getByRole('article')).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Active shoppers' })).toBeTruthy()
    rerender(<WidgetCard label="Sales report" href="#r">$17,900</WidgetCard>)
    expect(screen.getByRole('link').getAttribute('href')).toBe('#r')
  })
})

describe('DescriptionList', () => {
  it('uses dl, dt and dd and fills missing values', () => {
    const { container } = render(<DescriptionList items={[{ label: 'Invoice', value: 'INV-2041' }, { label: 'PO number' }]} />)
    expect(container.querySelectorAll('dl dt')).toHaveLength(2)
    expect(container.querySelectorAll('dl dd')[1]!.textContent).toBe('Not set')
  })
})

describe('LegendList', () => {
  it('orders by share and names each series in text', () => {
    render(
      <LegendList
        items={[
          { name: 'Iron boost', share: 12, value: '$840', color: 'orange' },
          { name: 'Stir in strength', share: 51, value: '$3,420', color: 'blue' },
        ]}
      />,
    )
    const rows = screen.getAllByRole('listitem')
    expect(rows[0]!.textContent).toContain('Stir in strength')
    expect(rows[0]!.textContent).toContain('51%')
  })
})

describe('TickProgress', () => {
  it('names the count and caps the ticks at 40', () => {
    const { container } = render(<TickProgress value={30} max={120} />)
    expect(screen.getByRole('img', { name: '30 of 120' })).toBeTruthy()
    expect(container.querySelectorAll('.li-tick-row > span')).toHaveLength(40)
    expect(container.querySelectorAll('.li-tick-row > span[data-filled]')).toHaveLength(10)
  })
})

describe('KanbanCard', () => {
  it('links the title and reads counts with labels', () => {
    render(<KanbanCard title="Film unboxing reel" href="#c" reference="CAM-142" meta={[{ label: 'Due', value: '21 Mar' }, { label: 'A', value: 1 }, { label: 'B', value: 2 }, { label: 'C', value: 3 }]} comments={3} files={1} />)
    expect(screen.getByRole('link', { name: 'Film unboxing reel' })).toBeTruthy()
    expect(screen.getByRole('article').textContent).toContain('3 comments')
    expect(screen.getByRole('article').textContent).toContain('1 file')
    expect(screen.getByRole('article').querySelectorAll('dt')).toHaveLength(3)
  })
})
