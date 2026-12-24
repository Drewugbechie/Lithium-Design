'use client'

import { useId, useState } from 'react'
import { cx } from '../cx.js'
import { Button } from './button.js'

export interface AgentQuestionOption {
  value: string
  label: string
  description?: string
}

export interface AgentQuestionProps {
  /** One question, about one decision. */
  question: string
  /** Two to four answers. Put the one the agent suggests first. */
  options: AgentQuestionOption[]
  /** Allows more than one answer. */
  multiple?: boolean
  /**
   * Adds a field for an answer that is not listed.
   * @default true
   */
  allowOther?: boolean
  /** The answer already given. Locks the question. */
  answer?: string
  onAnswer?: (values: string[], other: string) => void
  /** Lets the agent decide. Hidden when left out. */
  onSkip?: () => void
  className?: string
}

/** A question an agent asks when it cannot go on without a decision. Offers likely answers and always leaves room for another. */
export function AgentQuestion({ question, options, multiple = false, allowOther = true, answer, onAnswer, onSkip, className }: AgentQuestionProps) {
  const id = useId()
  const [chosen, setChosen] = useState<string[]>([])
  const [other, setOther] = useState('')
  if (answer !== undefined) return <div className={cx('li-panel li-question', className)}><p className="li-copy">{question}</p><p className="li-strong">{answer}</p></div>
  const toggle = (value: string) => setChosen((now) => multiple ? (now.includes(value) ? now.filter((item) => item !== value) : [...now, value]) : [value])
  return (
    <form
      className={cx('li-panel li-question', className)}
      onSubmit={(event) => {
        event.preventDefault()
        if (chosen.length || other.trim()) onAnswer?.(chosen, other.trim())
      }}
    >
      <fieldset>
        <legend className="li-strong">{question}</legend>
        {options.map((option) => (
          <label key={option.value} className="li-question-option">
            <input type={multiple ? 'checkbox' : 'radio'} className={multiple ? 'li-checkbox' : 'li-radio'} name={id} checked={chosen.includes(option.value)} onChange={() => toggle(option.value)} />
            <span className="li-stack-xs"><span>{option.label}</span>{option.description ? <span className="li-note">{option.description}</span> : null}</span>
          </label>
        ))}
        {allowOther ? <div className="li-input"><input type="text" aria-label="Another answer" placeholder="Something else" value={other} onChange={(event) => { setOther(event.target.value); if (!multiple) setChosen([]) }} /></div> : null}
      </fieldset>
      <div className="li-row li-justify-end">{onSkip ? <Button variant="ghost" onClick={onSkip}>You decide</Button> : null}<Button type="submit" variant="primary" disabled={!chosen.length && !other.trim()}>Continue</Button></div>
    </form>
  )
}
