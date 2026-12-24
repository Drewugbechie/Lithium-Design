'use client'

import { Card, CardHeader, DescriptionList, DetailView, MenuItem, SplitButton } from '@lithium-design/ui'

const lines = [
  { name: 'Unboxing reel · 1 post', amount: '$420.00' },
  { name: 'Recipe carousel · 2 posts', amount: '$760.00' },
  { name: 'Usage rights · 30 days', amount: '$240.00' },
]

const row = { display: 'flex', justifyContent: 'space-between', padding: '12px 16px', borderTop: '1px solid var(--li-color-border-subtle)', fontSize: 14 } as const

/** Invoice */
export default function DetailViewInvoiceExample() {
  return (
    <DetailView
      mainAs="div"
      style={{ width: '100%' }}
      summary={
        <Card>
          <CardHeader title="Summary" />
          <div style={{ padding: '4px 16px 8px' }}>
            <DescriptionList
              items={[
                { label: 'Invoice', value: 'INV-2041' },
                { label: 'Campaign', value: 'Stir in strength' },
                { label: 'Creator', value: 'Dana Hughes' },
                { label: 'Issued', value: '14 Mar 2026' },
                { label: 'Due', value: '28 Mar 2026' },
                { label: 'Amount', value: '$1,420.00' },
              ]}
            />
          </div>
        </Card>
      }
      action={
        <SplitButton
          subject="invoice"
          menu={
            <>
              <MenuItem>Request changes</MenuItem>
              <MenuItem>Download PDF</MenuItem>
            </>
          }
        >
          Approve invoice
        </SplitButton>
      }
    >
      <Card>
        <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 500 }}>INV-2041 · Dana Hughes</h2>
          <span style={{ fontSize: 14, color: 'var(--li-color-text-secondary)' }}>Stir in strength · 3 deliverables approved on 12 Mar</span>
        </div>
      </Card>
      <div style={{ padding: '12px 16px', borderRadius: 'var(--li-radius-xl)', background: 'var(--li-color-warning-bg)', fontSize: 14 }}>
        <strong style={{ fontWeight: 500 }}>Note from Dana:</strong> Usage rights extended to 30 days as agreed on the call.
      </div>
      <Card>
        <CardHeader title="Line items" />
        {lines.map((line) => (
          <div key={line.name} style={row}>
            <span>{line.name}</span>
            <span style={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{line.amount}</span>
          </div>
        ))}
        <div style={{ ...row, borderTop: '1px solid var(--li-color-border-default)', fontWeight: 600 }}>
          <span>Total</span>
          <span style={{ fontVariantNumeric: 'tabular-nums' }}>$1,420.00</span>
        </div>
      </Card>
    </DetailView>
  )
}
