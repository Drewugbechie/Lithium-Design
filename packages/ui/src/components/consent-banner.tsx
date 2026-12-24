'use client'

import { useId, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { Button } from './button.js'
import { Switch } from './switch.js'

export interface ConsentBannerProps {
  /** @default 'Cookies on this site' */
  title?: string
  /** What is stored and why, with a link to the policy. */
  children: ReactNode
  /** Kinds people can turn on. They start off. */
  choices?: { id: string; label: string; description: string }[]
  /** Called with the ids allowed. An empty list means only what the site needs. */
  onDecide?: (allowed: string[]) => void
  /** Opens with the choices showing. */
  defaultExpanded?: boolean
  className?: string
}

/** Asks before storing anything optional. Saying no is as easy as saying yes. */
export function ConsentBanner({ title = 'Cookies on this site', children, choices = [], onDecide, defaultExpanded = false, className }: ConsentBannerProps) {
  const id = useId()
  const [open, setOpen] = useState(defaultExpanded)
  const [allowed, setAllowed] = useState<string[]>([])
  return (
    <section aria-labelledby={id} className={cx('li-consent', className)}>
      <div className="li-stack-xs"><span id={id} className="li-strong">{title}</span><div className="li-copy">{children}</div></div>
      {open ? choices.map((choice) => <Switch key={choice.id} label={choice.label} description={choice.description} checked={allowed.includes(choice.id)} onChange={(event) => setAllowed(event.target.checked ? [...allowed, choice.id] : allowed.filter((item) => item !== choice.id))} />) : null}
      <div className="li-row li-wrap">
        <Button variant="secondary" onClick={() => onDecide?.([])}>Reject optional</Button>
        {open ? <Button variant="secondary" onClick={() => onDecide?.(allowed)}>Save choices</Button> : <Button variant="secondary" onClick={() => onDecide?.(choices.map((choice) => choice.id))}>Accept all</Button>}
        {choices.length && !open ? <Button variant="ghost" aria-expanded={open} onClick={() => setOpen(true)}>Choose</Button> : null}
      </div>
    </section>
  )
}
