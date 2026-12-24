'use client'

import { useId, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'

export interface ComparedResponse {
  id: string
  /** Keep it neutral, such as "Reply A", so the name does not sway the choice. */
  label: string
  /** Speed or length: "2.1 s · 140 words". */
  meta?: string
  content: ReactNode
}

export interface ResponseCompareProps {
  /** @default 'Which reply is better?' */
  question?: string
  /** Two or three replies to the same prompt. */
  responses: ComparedResponse[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  /**
   * Adds "They are about the same".
   * @default true
   */
  allowTie?: boolean
  className?: string
}

/** Replies side by side, to pick the better one. Used to rate models, prompts and versions. */
export function ResponseCompare({ question = 'Which reply is better?', responses, value, defaultValue, onValueChange, allowTie = true, className }: ResponseCompareProps) {
  const name = useId()
  const [internal, setInternal] = useState(defaultValue)
  const current = value ?? internal
  const choose = (id: string) => {
    if (value === undefined) setInternal(id)
    onValueChange?.(id)
  }
  return (
    <fieldset className={cx('li-compare', className)}>
      <legend className="li-strong">{question}</legend>
      <div className="li-compare-options">
        {responses.map((response) => (
          <div key={response.id} className="li-compare-option" data-selected={current === response.id || undefined}>
            <label className="li-row"><input type="radio" className="li-radio" name={name} checked={current === response.id} onChange={() => choose(response.id)} /><span className="li-strong">{response.label}</span>{response.meta ? <span className="li-note li-end">{response.meta}</span> : null}</label>
            <div className="li-prose">{response.content}</div>
          </div>
        ))}
      </div>
      {allowTie ? <label className="li-row li-compare-tie"><input type="radio" className="li-radio" name={name} checked={current === 'tie'} onChange={() => choose('tie')} />They are about the same</label> : null}
    </fieldset>
  )
}
