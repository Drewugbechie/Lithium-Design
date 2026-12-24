'use client'

import { Accordion, AccordionItem } from '@lithium-design/ui'

/** Payout questions */
export default function AccordionPayoutFaqExample() {
  return (
    <Accordion defaultValue={['approved']} style={{ maxWidth: '40rem' }}>
      <AccordionItem value="approved" title="What counts as an approved post?">
        A post is approved once you accept it in the content queue. It moves to Live as soon as the creator publishes it.
      </AccordionItem>
      <AccordionItem value="paid" title="When do creators get paid?">
        Every Friday for posts approved by Wednesday. Payouts reach most banks by Monday.
      </AccordionItem>
      <AccordionItem value="pause" title="Can I pause a campaign?">
        Yes. Creators stop getting new tasks, live posts stay up, and you can resume at any time.
      </AccordionItem>
    </Accordion>
  )
}
