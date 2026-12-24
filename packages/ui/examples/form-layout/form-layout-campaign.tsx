'use client'

import { useState } from 'react'
import { Button, FormFooter, FormFull, FormLayout, FormSection, Select, TextField } from '@lithium-design/ui'

/** New campaign */
export default function FormLayoutCampaignExample() {
  const [state, setState] = useState<'saved' | 'dirty' | 'saving'>('saved')
  const touch = () => setState('dirty')
  return (
    <FormLayout onSubmit={(event) => event.preventDefault()} onChange={touch}>
      <FormSection title="Campaign details" description="What creators see when they apply.">
        <TextField label="Campaign name" required defaultValue="Summer hydration" />
        <Select label="Product" defaultValue="mix" onValueChange={touch} options={[
          { value: 'mix', label: 'Electrolyte mix, 30 sachets' }, { value: 'bottle', label: 'Insulated bottle' }, { value: 'bundle', label: 'Starter bundle' },
        ]} />
        <FormFull><TextField label="Goal" placeholder="For example, 50 posts in 30 days" /></FormFull>
      </FormSection>
      <FormSection title="Budget and payout" description="How much you spend and how creators are paid.">
        <TextField label="Total budget" leading="$" defaultValue="18,000.00" inputMode="decimal" />
        <Select label="Payout model" defaultValue="commission" onValueChange={touch} options={[
          { value: 'fixed', label: 'Fixed fee' }, { value: 'commission', label: 'Commission' }, { value: 'hybrid', label: 'Hybrid' },
        ]} />
      </FormSection>
      <FormFooter saveState={state} {...(state === 'saved' ? { saveText: 'Saved 2 minutes ago' } : {})}>
        <Button variant="ghost">Cancel</Button>
        <Button variant="secondary" onClick={() => {
          setState('saving')
          setTimeout(() => setState('saved'), 900)
        }}>Save draft</Button>
        <Button variant="primary" type="submit">Publish</Button>
      </FormFooter>
    </FormLayout>
  )
}
