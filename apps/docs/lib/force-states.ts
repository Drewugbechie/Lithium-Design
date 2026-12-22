/**
 * Lets the docs show interaction states without a pointer or keyboard. Every rule in the library stylesheet
 * that uses :hover, :focus-visible, :focus-within or :active gets a twin selector that matches a data attribute
 * instead, added to the same rule so the cascade stays exactly as the library wrote it.
 *
 *   .li-button:hover:not(:disabled)  →  .li-button:hover:not(:disabled), .li-button[data-force-hover]:not(:disabled)
 *
 * The States grid then sets data-force-hover, data-force-focus or data-force-active on one element.
 */
const SWAPS: [RegExp, string][] = [
  [/:hover\b/g, '[data-force-hover]'],
  [/:focus-visible\b/g, '[data-force-focus]'],
  [/:focus-within\b/g, ':has([data-force-focus])'],
  [/:active\b/g, '[data-force-active]'],
]
const PSEUDO = /:(hover|focus-visible|focus-within|active)\b/
// At-rules whose blocks hold style rules; the others (keyframes, font-face) are copied as they are
const NESTING = /^@(media|supports|layer|container|scope)\b/

/** Splits a selector list on top-level commas, leaving those inside :is(), :not() and :has() alone. */
export function splitSelectors(list: string) {
  const parts: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < list.length; i++) {
    const char = list[i]
    if (char === '(') depth++
    else if (char === ')') depth--
    else if (char === ',' && depth === 0) {
      parts.push(list.slice(start, i).trim())
      start = i + 1
    }
  }
  parts.push(list.slice(start).trim())
  return parts.filter(Boolean)
}

function forceSelector(selector: string) {
  return SWAPS.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), selector)
}

function walk(css: string): string {
  let out = ''
  let index = 0
  while (index < css.length) {
    const open = css.indexOf('{', index)
    if (open === -1) {
      out += css.slice(index)
      break
    }
    let depth = 1
    let close = open + 1
    while (close < css.length && depth > 0) {
      if (css[close] === '{') depth++
      else if (css[close] === '}') depth--
      close++
    }
    // Statements such as `@layer a, b;` can sit before the block: keep them and work on what follows
    const head = css.slice(index, open)
    const split = head.lastIndexOf(';') + 1
    const prelude = head.slice(split).trim()
    const body = css.slice(open + 1, close - 1)
    out += head.slice(0, split)
    if (prelude.startsWith('@')) {
      out += `${prelude} {${NESTING.test(prelude) ? walk(body) : body}}`
    } else {
      const selectors = splitSelectors(prelude)
      const forced = selectors.filter((selector) => PSEUDO.test(selector)).map(forceSelector)
      out += `${[...selectors, ...forced].join(', ')} {${body}}`
    }
    index = close
  }
  return out
}

export function forceStates(css: string) {
  return walk(css.replace(/\/\*[\s\S]*?\*\//g, ''))
}
