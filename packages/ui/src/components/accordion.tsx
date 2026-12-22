'use client'

import { createContext, useContext, useId, useState, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { ChevronDownIcon } from '../icons.js'

type AccordionContextValue = { open: string[]; toggle: (value: string) => void }
const AccordionContext = createContext<AccordionContextValue | null>(null)

export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue'> {
  /**
   * `multiple` lets several rows stay open; `single` closes the others.
   * @default 'multiple'
   */
  type?: 'single' | 'multiple'
  /** Open rows when controlled. */
  value?: string[]
  /** Rows open at first. Open the most useful one. */
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** `AccordionItem`s. */
  children: ReactNode
}

/** Expandable rows for FAQs and optional detail. Each header is a button with aria-expanded inside a heading. */
export function Accordion({ type = 'multiple', value, defaultValue = [], onValueChange, className, children, ...props }: AccordionProps) {
  const [internal, setInternal] = useState(defaultValue)
  const open = value ?? internal
  const toggle = (item: string) => {
    const isOpen = open.includes(item)
    const next = isOpen ? open.filter((x) => x !== item) : type === 'single' ? [item] : [...open, item]
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }
  return (
    <AccordionContext.Provider value={{ open, toggle }}>
      <div className={cx('li-accordion', className)} {...props}>{children}</div>
    </AccordionContext.Provider>
  )
}

export interface AccordionItemProps {
  value: string
  /** The header: a question or a noun that says what is inside. */
  title: ReactNode
  /**
   * Heading level for the header.
   * @default 3
   */
  headingLevel?: 2 | 3 | 4
  disabled?: boolean
  children: ReactNode
}

/** One row of an `Accordion`. */
export function AccordionItem({ value, title, headingLevel = 3, disabled = false, children }: AccordionItemProps) {
  const context = useContext(AccordionContext)
  if (!context) throw new Error('<AccordionItem> must be used inside <Accordion>.')
  const id = useId()
  const open = context.open.includes(value)
  const Heading = `h${headingLevel}` as 'h3'
  return (
    <div className="li-accordion-item" data-open={open || undefined}>
      <Heading className="li-accordion-heading">
        <button type="button" id={`${id}-header`} aria-expanded={open} aria-controls={`${id}-panel`} disabled={disabled} onClick={() => context.toggle(value)}>
          {title}
          <ChevronDownIcon className="li-accordion-chevron" />
        </button>
      </Heading>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-header`} className="li-accordion-panel" inert={!open}>
        <div className="li-accordion-panel-clip">
          <div className="li-accordion-panel-body">{children}</div>
        </div>
      </div>
    </div>
  )
}
