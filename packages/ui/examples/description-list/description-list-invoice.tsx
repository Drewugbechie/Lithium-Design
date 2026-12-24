import { DescriptionList } from '@lithium-design/ui'

/** Invoice summary */
export default function DescriptionListInvoiceExample() {
  return (
    <DescriptionList
      style={{ width: '100%', maxWidth: 360 }}
      items={[
        { label: 'Invoice', value: 'INV-2041' },
        { label: 'Campaign', value: 'Stir in strength' },
        { label: 'Creator', value: 'Dana Hughes' },
        { label: 'Issued', value: '14 Mar 2026' },
        { label: 'Due', value: '28 Mar 2026' },
        { label: 'PO number' },
        { label: 'Amount', value: '$1,420.00' },
      ]}
    />
  )
}
