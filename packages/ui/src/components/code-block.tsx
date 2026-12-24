import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { CopyButton } from './copy-button.js'

export interface CodeBlockProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'> {
  code: string
  /** Shown in the header when there is no title: "TypeScript". */
  language?: string
  /** File name or what the code does. */
  title?: string
  /** @default false */
  lineNumbers?: boolean
  /** Lines to mark, from 1. */
  highlight?: number[]
  /** Scrolls past this height, in px. */
  maxHeight?: number
  /** Extra controls in the header, before Copy. */
  actions?: ReactNode
}

const TOKENS = /(\/\/[^\n]*|#(?= )[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\\n]|\\.)*`)|\b(import|from|export|default|const|let|var|function|return|if|else|for|while|async|await|new|class|extends|type|interface|def|in|not|and|or|None|True|False|true|false|null|undefined|SELECT|FROM|WHERE|GROUP|ORDER|BY)\b|\b(\d+(?:\.\d+)?)\b/g

/** Light colouring for comments, strings, keywords and numbers in any common language, with no parser to load. */
function paint(line: string) {
  const out: ReactNode[] = []
  let last = 0
  for (const match of line.matchAll(TOKENS)) {
    if (match.index > last) out.push(line.slice(last, match.index))
    const kind = match[1] ? 'comment' : match[2] ? 'string' : match[3] ? 'keyword' : 'number'
    out.push(<span key={match.index} data-token={kind}>{match[0]}</span>)
    last = match.index + match[0].length
  }
  out.push(line.slice(last))
  return out
}

/** Code with a name, a copy button and optional line numbers. Long lines scroll sideways and are never cut. */
export function CodeBlock({ code, language, title, lineNumbers = false, highlight = [], maxHeight, actions, className, ...props }: CodeBlockProps) {
  const name = title ?? language ?? 'Code'
  return (
    <div className={cx('li-code', className)} {...props}>
      <div className="li-code-header"><span className="li-truncate">{name}</span><span className="li-end li-row">{actions}<CopyButton value={code} iconOnly label="Copy code" /></span></div>
      <pre tabIndex={0} role="region" aria-label={name} style={{ maxHeight }}>
        <code>{code.replace(/\n$/, '').split('\n').map((line, index) => (
          <span key={index} className="li-code-line" data-highlight={highlight.includes(index + 1) || undefined}>
            {lineNumbers ? <span className="li-code-number" aria-hidden="true">{index + 1}</span> : null}<span>{paint(line)}{'\n'}</span>
          </span>
        ))}</code>
      </pre>
    </div>
  )
}
