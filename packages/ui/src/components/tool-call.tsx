'use client'

import { useId, useState, type ReactNode } from 'react'
import { StepMark, type StepState } from '../ai.js'
import { cx } from '../cx.js'
import { ChevronDownIcon, ToolIcon } from '../icons.js'

export interface ToolCallProps {
  /** What it did, in plain words: "Searched your calendar". */
  title: string
  /** The tool's own name, in mono: "calendar.search". */
  tool?: string
  /** @default 'done' */
  state?: StepState
  /** How long it took: "1.2 s". */
  duration?: string
  icon?: ReactNode
  /** What was sent to the tool. Strings are shown as code. */
  input?: ReactNode
  /** What came back, or the error. Strings are shown as code. */
  output?: ReactNode
  /** @default false */
  defaultOpen?: boolean
  className?: string
}

const Block = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="li-stack-xs"><span className="li-note">{label}</span>{typeof children === 'string' ? <pre className="li-tool-data" tabIndex={0} role="region" aria-label={label}>{children}</pre> : children}</div>
)

/** One use of a tool by an agent. Reads as a sentence, and opens to show exactly what was sent and what came back. */
export function ToolCall({ title, tool, state = 'done', duration, icon, input, output, defaultOpen = false, className }: ToolCallProps) {
  const id = useId()
  const [open, setOpen] = useState(defaultOpen)
  const expandable = input != null || output != null
  const row = (
    <>
      <span className="li-tool-icon" aria-hidden="true">{icon ?? <ToolIcon />}</span>
      <span className="li-tool-title li-truncate">{title}</span>
      {tool ? <code className="li-tool-name li-truncate">{tool}</code> : null}
      <span className="li-end li-row">{duration ? <span className="li-note">{duration}</span> : null}<StepMark state={state} />{expandable ? <ChevronDownIcon size={14} className="li-chevron" /> : null}</span>
    </>
  )
  return (
    <div className={cx('li-tool', className)} data-state={state}>
      {expandable
        ? <button type="button" className="li-tool-row" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{row}</button>
        : <div className="li-tool-row">{row}</div>}
      {expandable ? (
        <div id={id} hidden={!open} className="li-tool-body">
          {input != null ? <Block label="Sent">{input}</Block> : null}
          {output != null ? <Block label={state === 'failed' ? 'Error' : 'Returned'}>{output}</Block> : null}
        </div>
      ) : null}
    </div>
  )
}
