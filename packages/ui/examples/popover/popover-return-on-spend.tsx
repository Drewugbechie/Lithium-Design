'use client'

import { InfoIcon, Link, Popover } from '@lithium/ui'

/** Help on a metric */
export default function PopoverReturnOnSpendExample() {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', minHeight: '10rem', alignItems: 'flex-start' }}>
      <div style={{ flex: '1 1 14rem', padding: '1rem', borderRadius: '0.875rem', background: 'var(--li-color-bg-surface)', boxShadow: 'var(--li-shadow-raised)', display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.8125rem', color: 'var(--li-color-text-secondary)' }}>
          Return on spend
          <Popover trigger={<InfoIcon />} triggerLabel="About return on spend" title="Return on spend">
            <p>Attributed revenue divided by what you paid creators in the same period.</p>
            <Link href="#">Learn how we attribute</Link>
          </Popover>
        </span>
        <span style={{ fontSize: '1.5rem', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>4.2×</span>
      </div>
    </div>
  )
}
