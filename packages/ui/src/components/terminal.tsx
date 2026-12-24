import type { StepState } from '../ai.js'
import { cx } from '../cx.js'
import { TerminalIcon } from '../icons.js'
import { CopyButton } from './copy-button.js'

export interface TerminalProps {
  /** The command that was run, without a prompt sign. */
  command: string
  /** What it printed. */
  output?: string
  /** @default 'done' */
  state?: Extract<StepState, 'running' | 'done' | 'failed'>
  /** Exit code, shown when it failed. */
  exitCode?: number
  /** Folder it ran in. */
  cwd?: string
  /**
   * Scrolls past this height, in px.
   * @default 240
   */
  maxHeight?: number
  className?: string
}

/** A command an agent ran and what it printed. Says in words whether it worked. */
export function Terminal({ command, output, state = 'done', exitCode, cwd, maxHeight = 240, className }: TerminalProps) {
  return (
    <section aria-label={`Command: ${command}`} className={cx('li-code li-terminal', className)} data-state={state}>
      <div className="li-code-header"><TerminalIcon size={14} /><span className="li-truncate">{cwd ?? 'Terminal'}</span><span className="li-end li-row"><span role="status" className="li-terminal-state">{state === 'running' ? 'Running' : state === 'failed' ? `Failed${exitCode === undefined ? '' : `, exit ${exitCode}`}` : 'Finished'}</span><CopyButton value={command} iconOnly label="Copy command" /></span></div>
      <pre tabIndex={0} role="region" aria-label={`Output of ${command}`} style={{ maxHeight }}><code><span className="li-terminal-command"><span aria-hidden="true">$ </span>{command}</span>{output ? `\n${output}` : null}{state === 'running' ? <span className="li-caret" aria-hidden="true" /> : null}</code></pre>
    </section>
  )
}
