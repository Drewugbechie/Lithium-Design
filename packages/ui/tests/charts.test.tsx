// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { BarChart, DetailView, DotMatrixChart, Gauge, HexMosaic, RingChart, StackedBarChart } from '../src/index.js'

afterEach(cleanup)

const week = [
  { label: 'Mon', value: 420 },
  { label: 'Tue', value: 610 },
  { label: 'Sun', value: 880 },
]

describe('BarChart', () => {
  it('names each bar with its value and has one tab stop', () => {
    render(<BarChart label="Revenue by day" data={week} formatValue={(v) => `$${v}`} />)
    expect(screen.getByRole('group', { name: 'Revenue by day' })).toBeTruthy()
    const bars = screen.getAllByRole('button')
    expect(bars.map((b) => b.getAttribute('aria-label'))).toEqual(['Mon, $420', 'Tue, $610', 'Sun, $880'])
    expect(bars.filter((b) => b.tabIndex === 0)).toHaveLength(1)
    expect(bars[2]!.tabIndex).toBe(0)
  })

  it('moves with the arrow keys and shows a tooltip on focus', () => {
    const { container } = render(<BarChart label="Revenue" data={week} />)
    const bars = screen.getAllByRole('button')
    bars[2]!.focus()
    fireEvent.keyDown(bars[2]!, { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(bars[1])
    expect(container.querySelector('.li-chart-tip')!.textContent).toBe('610')
    fireEvent.keyDown(bars[1]!, { key: 'Escape' })
    expect(container.querySelector('.li-chart-tip')).toBeNull()
  })
})

describe('DotMatrixChart', () => {
  it('uses the summary as the name and fills dots by value', () => {
    const { container } = render(<DotMatrixChart summary="Daily revenue" data={[{ label: 'Jul 6', value: 50 }, { label: 'Jul 7', value: 100 }]} rows={10} labelCount={0} />)
    expect(screen.getByRole('group', { name: 'Daily revenue' })).toBeTruthy()
    const cols = container.querySelectorAll('.li-dot-column')
    expect(cols[0]!.querySelectorAll('[data-filled]')).toHaveLength(5)
    expect(cols[1]!.querySelectorAll('[data-filled]')).toHaveLength(10)
  })
})

describe('Gauge', () => {
  it('reads the score and scale as text and hides the arc', () => {
    const { container } = render(<Gauge value={85} caption="from 374 projects" insight={{ title: 'On track', text: 'Sales are stable.' }} />)
    expect(container.querySelector('.li-gauge-score')!.textContent).toBe('85 out of /100')
    expect(container.querySelector('svg')!.getAttribute('aria-hidden')).toBe('true')
    expect(screen.getByText('On track')).toBeTruthy()
  })

  it('fills ticks in proportion', () => {
    const { container } = render(<Gauge value={50} variant="ticks" />)
    expect(container.querySelectorAll('.li-gauge-tick[data-filled]')).toHaveLength(18)
  })
})

describe('HexMosaic', () => {
  it('summarises the shares and leaves the remainder empty', () => {
    const { container } = render(
      <HexMosaic
        cells={10}
        total={100}
        items={[
          { name: 'Paid', value: 30, color: 'blue' },
          { name: 'Organic', value: 50, color: 'teal' },
        ]}
      />,
    )
    expect(screen.getByRole('img', { name: 'Organic 50%, Paid 30%' })).toBeTruthy()
    expect(container.querySelectorAll('.li-hex[data-color="teal"]')).toHaveLength(5)
    expect(container.querySelectorAll('.li-hex:not([data-color])')).toHaveLength(2)
  })
})

describe('RingChart', () => {
  it('draws at most two rings and lists values as text', () => {
    const { container } = render(
      <RingChart
        rings={[
          { label: 'Budget used', value: 72, color: 'blue', detail: '$3,600 of $5,000' },
          { label: 'Posts live', value: 48, color: 'teal' },
          { label: 'Extra', value: 10, color: 'pink' },
        ]}
      />,
    )
    expect(container.querySelectorAll('.li-ring-track')).toHaveLength(2)
    expect(screen.getByText('72%')).toBeTruthy()
    expect(screen.queryByText('Extra')).toBeNull()
    expect(screen.getByRole('img', { name: 'Budget used, $3,600 of $5,000' })).toBeTruthy()
  })
})

describe('StackedBarChart', () => {
  const data = [
    { label: 'Thu', fullLabel: 'Thursday', values: [520, 160], changes: [15, -6] },
    { label: 'Fri', fullLabel: 'Friday', values: [470, 240], changes: [12, 0] },
  ]
  const series = [
    { name: 'Paid', color: 'blue' as const },
    { name: 'Organic', color: 'teal' as const },
  ]

  it('names each column with every series and signed change', () => {
    render(<StackedBarChart label="Revenue by source" data={data} series={series} formatValue={(v) => `$${v}`} />)
    const cols = screen.getAllByRole('button')
    expect(cols[0]!.getAttribute('aria-label')).toBe('Thursday: Paid $520, up 15%; Organic $160, down 6%')
    expect(cols[1]!.getAttribute('aria-pressed')).toBe('true')
  })

  it('selects a column on click', () => {
    const onSelect = vi.fn()
    render(<StackedBarChart label="Revenue" data={data} series={series} onSelect={onSelect} />)
    const cols = screen.getAllByRole('button')
    fireEvent.click(cols[0]!)
    expect(onSelect).toHaveBeenCalledWith(0)
    expect(cols[0]!.getAttribute('aria-pressed')).toBe('true')
  })
})

describe('DetailView', () => {
  it('has a named aside and a main region', () => {
    render(<DetailView summary={<p>INV-2041</p>} action={<button type="button">Approve invoice</button>}>Details</DetailView>)
    expect(screen.getByRole('complementary', { name: 'Summary' })).toBeTruthy()
    expect(screen.getByRole('main').textContent).toBe('Details')
    expect(screen.getByRole('button', { name: 'Approve invoice' })).toBeTruthy()
  })
})
