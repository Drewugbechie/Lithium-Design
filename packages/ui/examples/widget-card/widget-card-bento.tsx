import { Delta, WidgetCard, WidgetGrid } from '@lithium-design/ui'

const months = [
  { m: 'Apr', v: 52 },
  { m: 'May', v: 70 },
  { m: 'Jun', v: 60 },
  { m: 'Jul', v: 84 },
  { m: 'Aug', v: 110 },
]

const big = { fontSize: 48, lineHeight: 1, fontWeight: 500, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' } as const

/** Bento of three */
export default function WidgetCardBentoExample() {
  return (
    <WidgetGrid style={{ width: '100%' }}>
      <WidgetCard label="Active shoppers" meta="Europe">
        <span style={big}>179</span>
        <Delta value={44} unit="%" decimals={0} comparison="today" />
      </WidgetCard>
      <WidgetCard label="Monthly sales" meta="Aug">
        <span style={{ ...big, fontSize: 40 }}>$9,100</span>
        <div role="img" aria-label="Monthly sales April to August, August highest at $9,100" style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 120 }}>
          {months.map((x, i) => (
            <div key={x.m} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <span style={{ width: '100%', height: x.v, borderRadius: 6, background: i === months.length - 1 ? 'var(--li-color-action-primary)' : 'var(--li-color-action-selected-bg)' }} />
              <span style={{ fontSize: 11, color: 'var(--li-color-text-tertiary)' }}>{x.m}</span>
            </div>
          ))}
        </div>
      </WidgetCard>
      <WidgetCard label="Sales report" meta="This week" href="#sales-report">
        <span style={big}>$17,900</span>
        <Delta value={80} unit="%" decimals={0} comparison="weekly change" />
      </WidgetCard>
    </WidgetGrid>
  )
}
