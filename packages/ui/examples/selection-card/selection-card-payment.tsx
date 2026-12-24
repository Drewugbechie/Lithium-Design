'use client'

import { SelectionCard, SelectionCardGroup } from '@lithium-design/ui'

/** Payment model */
export default function SelectionCardPaymentExample() {
  return (
    <SelectionCardGroup label="Payment model" defaultValue="conversion">
      <SelectionCard value="post" title="Per post" description="Pay a set fee for each approved post." meta="$142 avg" />
      <SelectionCard value="conversion" title="Per conversion" description="Pay only when a sale is attributed." meta="12% avg" />
      <SelectionCard value="flat" title="Flat fee" description="One fixed price for the whole campaign." meta="From $2,000" />
    </SelectionCardGroup>
  )
}
