import { DescriptionList, Gauge, HexMosaic, LegendList, RingChart, TickProgress, type SeriesColor } from '@lithium/ui'
import { CampaignTable, MoneyBarChart, MoneyDotMatrix, MoneyStackedBars } from './live-data'
import type { Spec } from './types'

const w = (width: number) => ({ width, maxWidth: '100%' })

const invoice = [
  { label: 'Invoice', value: 'INV-2041' },
  { label: 'Campaign', value: 'Stir in strength' },
  { label: 'Creator', value: 'Dana Hughes' },
  { label: 'Issued', value: '14 Mar 2026' },
  { label: 'Due', value: '28 Mar 2026' },
  { label: 'Amount', value: '$1,420.00' },
]
const legend: { name: string; share: number; value: string; color: SeriesColor; change: { value: number; unit?: string; decimals?: number } }[] = [
  { name: 'Stir in strength', share: 51, value: '$3,420', color: 'blue', change: { value: 12, unit: '%', decimals: 0 } },
  { name: 'Healthier every day', share: 28, value: '$1,880', color: 'teal', change: { value: 4, unit: '%', decimals: 0 } },
  { name: 'Iron boost Q3', share: 12, value: '$840', color: 'orange', change: { value: -3, unit: '%', decimals: 0 } },
  { name: 'Ambassador program', share: 9, value: '$610', color: 'purple', change: { value: 0 } },
]
const week = [
  { label: 'Mon', value: 420 }, { label: 'Tue', value: 610 }, { label: 'Wed', value: 540 }, { label: 'Thu', value: 760 },
  { label: 'Fri', value: 690 }, { label: 'Sat', value: 380 }, { label: 'Sun', value: 880 },
]
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((label, i) => ({ label, value: Math.round(3200 + i * 410 + 900 * Math.sin(i)) }))
const days = Array.from({ length: 30 }, (_, i) => ({ label: `Jul ${6 + i > 31 ? 6 + i - 31 : 6 + i}`, value: Math.round(280 + i * 21 + 90 * Math.sin(i * 1.3)) }))
const sources = [
  { label: 'Mon', fullLabel: 'Monday', values: [320, 140], changes: [4, -2] },
  { label: 'Tue', fullLabel: 'Tuesday', values: [410, 180], changes: [9, 3] },
  { label: 'Wed', fullLabel: 'Wednesday', values: [380, 210], changes: [-3, 11] },
  { label: 'Thu', fullLabel: 'Thursday', values: [520, 160], changes: [15, -6] },
  { label: 'Fri', fullLabel: 'Friday', values: [470, 240], changes: [12, -4] },
  { label: 'Sat', fullLabel: 'Saturday', values: [290, 120], changes: [-8, 0] },
  { label: 'Sun', fullLabel: 'Sunday', values: [610, 260], changes: [21, 8] },
]
const series = [{ name: 'Paid', color: 'blue' as const }, { name: 'Organic', color: 'teal' as const }]
const mosaic: { name: string; value: number; color: SeriesColor }[] = [
  { name: 'Stir in strength', value: 3420, color: 'purple' },
  { name: 'Healthier every day', value: 1880, color: 'blue' },
  { name: 'Iron boost Q3', value: 840, color: 'pink' },
  { name: 'Ambassador program', value: 610, color: 'orange' },
]
const insight = { title: 'On track, needs improvement', text: 'Sales are stable. Tighten deal execution to reach the next target.' }
const rings = [
  { label: 'Budget used', value: 72, color: 'blue' as const, detail: '$3,600 of $5,000' },
  { label: 'Posts live', value: 48, color: 'teal' as const, detail: '24 of 50' },
]
const column = '[role="group"] button:last-of-type'

export const data: Record<string, Spec> = {
  'data-table': {
    variants: [
      { label: 'Rows', node: <div style={w(820)}><CampaignTable /></div> },
      { label: 'Selection with bulk bar', node: <div style={w(820)}><CampaignTable selected={['1042', '1031']} /></div> },
      { label: 'Phones · stacked rows', node: <div style={w(375)}><CampaignTable stack="always" /></div> },
    ],
    states: [
      { label: 'Row · hover', node: <CampaignTable />, force: ['hover'], target: 'tbody tr:nth-child(2)', wide: true },
      { label: 'Selected rows', node: <CampaignTable selected={['1038']} />, wide: true },
      { label: 'Sort header · focus-visible', node: <CampaignTable />, force: ['focus'], target: 'th button', wide: true },
      { label: 'Loading', node: <CampaignTable state="loading" />, wide: true },
      { label: 'Empty · filters return nothing', node: <CampaignTable state="empty" />, wide: true },
      { label: 'Error · failed to load', node: <CampaignTable state="error" />, wide: true },
    ],
  },
  'description-list': {
    variants: [
      { label: 'Split · default', node: <DescriptionList style={w(360)} items={invoice} /> },
      { label: 'Stacked · narrow columns', node: <DescriptionList style={w(240)} layout="stacked" items={invoice.slice(0, 4)} /> },
      { label: 'No dividers · inside a card', node: <DescriptionList style={w(360)} dividers={false} items={invoice} /> },
    ],
    states: [
      { label: 'Missing value', node: <DescriptionList style={w(320)} items={[{ label: 'Invoice', value: 'INV-2041' }, { label: 'PO number' }]} /> },
      { label: 'Long value wraps', node: <DescriptionList style={w(320)} items={[{ label: 'Billing address', value: 'Unit 4, 118 Harbour Road, Leith, Edinburgh EH6 6LL, United Kingdom' }]} /> },
    ],
  },
  'legend-list': {
    variants: [
      { label: 'With change', node: <LegendList style={w(440)} items={legend} /> },
      { label: 'Without change · compact', node: <LegendList style={w(360)} items={legend.map(({ change: _, ...rest }) => rest)} /> },
    ],
    states: [
      { label: 'Row hover', node: <LegendList style={w(420)} items={legend} />, force: ['hover'], target: 'li:nth-child(2)' },
      { label: 'Loading', node: <LegendList style={w(420)} items={legend} loading /> },
    ],
  },
  'tick-progress': {
    variants: [
      { label: 'Default · series blue', node: <TickProgress label="Posts approved" value={12} max={32} change={{ value: 3, decimals: 0 }} /> },
      { label: 'Teal · complete', node: <TickProgress label="Creators onboarded" value={12} max={12} color="teal" change={{ value: 2, decimals: 0 }} /> },
      { label: 'Short ticks · in a table row', node: <TickProgress size="sm" value={7} max={20} /> },
    ],
    states: [
      { label: 'None yet', node: <TickProgress label="Posts live" value={0} max={24} /> },
      { label: 'Over target · orange', node: <TickProgress label="Budget used" value={30} max={32} color="orange" change={{ value: -96, unit: '%', decimals: 0 }} /> },
      { label: 'Loading', node: <TickProgress label="Posts live" value={0} max={24} loading /> },
    ],
  },
  'bar-chart': {
    variants: [
      { label: 'Seven days · latest highlighted', node: <div style={{ ...w(420), paddingTop: 32 }}><MoneyBarChart label="Revenue by day this week, highest on Sunday" data={week} /></div> },
      { label: 'Twelve months · a chosen period', node: <div style={{ ...w(560), paddingTop: 32 }}><MoneyBarChart label="Revenue by month this year" data={months} highlight={7} /></div> },
    ],
    states: [
      { label: 'Hover · tooltip with the value', node: <div style={{ ...w(360), paddingTop: 32 }}><MoneyBarChart label="Revenue by day" data={week} /></div>, open: 'hover', target: '[role="group"] button:nth-child(4)' },
      { label: 'Focus-visible · same tooltip', node: <div style={{ ...w(360), paddingTop: 32 }}><MoneyBarChart label="Revenue by day" data={week} /></div>, open: 'focus', force: ['focus'], target: column },
      { label: 'No data yet', node: <div style={{ ...w(360), paddingTop: 32 }}><MoneyBarChart label="Revenue by day, no sales yet" data={week.map((d) => ({ ...d, value: 0 }))} /></div> },
    ],
  },
  'dot-matrix-chart': {
    variants: [
      { label: 'Blue · revenue', node: <div style={{ paddingTop: 32 }}><MoneyDotMatrix data={days} max={1000} summary="Daily revenue over 30 days, rising from about $280 to $920" /></div> },
      { label: 'Teal · posts', node: <div style={{ paddingTop: 32 }}><MoneyDotMatrix data={days.map((d) => ({ ...d, value: Math.round(d.value / 10) }))} max={100} color="teal" summary="Posts per day over 30 days, from 28 to 92" /></div> },
      { label: 'Compact · no labels', node: <div style={{ paddingTop: 32 }}><MoneyDotMatrix data={days.slice(0, 14)} max={1000} rows={8} labelCount={0} summary="Daily revenue over two weeks" /></div> },
    ],
    states: [
      { label: 'Hover or focus a column', node: <div style={{ paddingTop: 32 }}><MoneyDotMatrix data={days.slice(0, 14)} max={1000} summary="Daily revenue over two weeks" /></div>, open: 'focus', force: ['focus'], target: '[role="group"] button:last-of-type', wide: true },
      { label: 'No data yet', node: <div style={{ paddingTop: 32 }}><MoneyDotMatrix data={days.slice(0, 14).map((d) => ({ ...d, value: 0 }))} max={1000} summary="No revenue yet in these two weeks" /></div>, wide: true },
    ],
  },
  gauge: {
    variants: [
      { label: 'Arc · gradient', node: <div style={w(320)}><Gauge value={85} caption="from 374 projects" insight={insight} /></div> },
      { label: 'Ticks · 36 ticks', node: <div style={w(320)}><Gauge value={75} variant="ticks" caption="from 120 surveys" /></div> },
    ],
    states: [
      { label: 'Low · 22', node: <div style={w(280)}><Gauge value={22} caption="from 12 projects" /></div> },
      { label: 'Full · 100', node: <div style={w(280)}><Gauge value={100} variant="ticks" /></div> },
      { label: 'Loading', node: <div style={w(280)}><Gauge value={0} loading /></div> },
    ],
  },
  'hex-mosaic': {
    variants: [
      { label: 'Four series · 60 hexes', node: <div className="spec-stack" style={w(420)}><HexMosaic items={mosaic} total={8000} /><LegendList items={mosaic.map((m) => ({ name: m.name, color: m.color, share: (m.value / 6750) * 100, value: `$${m.value.toLocaleString('en-US')}` }))} /></div> },
      { label: 'Two series · 40 hexes', node: <div style={w(360)}><HexMosaic items={mosaic.slice(0, 2)} total={6000} cells={40} /></div> },
    ],
    states: [
      { label: 'No data yet', node: <div style={w(360)}><HexMosaic items={[]} total={1} summary="No revenue yet" /></div> },
    ],
  },
  'ring-chart': {
    variants: [
      { label: 'Two rings', node: <div style={{ paddingTop: 24 }}><RingChart rings={rings} /></div> },
      { label: 'One ring · 120 px', node: <div style={{ paddingTop: 24 }}><RingChart rings={rings.slice(0, 1)} size={120} /></div> },
    ],
    states: [
      { label: 'Hover · tooltip', node: <div style={{ paddingTop: 48 }}><RingChart rings={rings} /></div>, open: 'hover', target: '[tabindex]' },
      { label: 'Focus-visible · same tooltip', node: <div style={{ paddingTop: 48 }}><RingChart rings={rings} /></div>, open: 'focus', force: ['focus'], target: '[tabindex]' },
      { label: 'Empty', node: <div style={{ paddingTop: 24 }}><RingChart rings={rings.map(({ detail: _, ...r }) => ({ ...r, value: 0 }))} /></div> },
    ],
  },
  'stacked-bar-chart': {
    variants: [
      { label: 'Two series · week', node: <div style={{ ...w(480), paddingTop: 96 }}><MoneyStackedBars label="Revenue by source this week" series={series} data={sources} defaultSelected={-1} /></div> },
      { label: 'Selected day with tooltip', node: <div style={{ ...w(480), paddingTop: 96 }}><MoneyStackedBars label="Revenue by source this week" series={series} data={sources} /></div> },
    ],
    states: [
      { label: 'Focus-visible on a column', node: <div style={{ ...w(420), paddingTop: 96 }}><MoneyStackedBars label="Revenue by source" series={series} data={sources} /></div>, open: 'focus', force: ['focus'], target: '[role="group"] button:last-of-type', wide: true },
      { label: 'Loading', node: <div style={{ ...w(420), paddingTop: 24 }}><MoneyStackedBars label="Revenue by source" series={series} data={sources} loading /></div> },
    ],
  },
}
