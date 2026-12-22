import { describe, expect, it } from 'vitest'
import { forceStates, splitSelectors } from './force-states'

describe('forceStates', () => {
  it('adds an attribute twin to each interactive selector, in place', () => {
    const css = '.a { color: red; } .a:hover:not(:disabled) { color: blue; } .b { color: green; }'
    expect(forceStates(css)).toBe('.a { color: red; }.a:hover:not(:disabled), .a[data-force-hover]:not(:disabled) { color: blue; }.b { color: green; }')
  })

  it('keeps plain selectors in a list and only twins the interactive ones', () => {
    expect(forceStates('.a, .b:focus-visible { outline: 0 }')).toContain('.a, .b:focus-visible, .b[data-force-focus] {')
  })

  it('maps focus-within to :has() and active to an attribute', () => {
    const out = forceStates('.f:focus-within { x: 1 } .p:active { y: 2 }')
    expect(out).toContain('.f:has([data-force-focus])')
    expect(out).toContain('.p[data-force-active]')
  })

  it('walks into layers and media queries but copies keyframes untouched', () => {
    const out = forceStates('@layer lithium; @layer lithium { @media (hover: hover) { .a:hover { c: 1 } } @keyframes k { from { o: 0 } } }')
    expect(out).toContain('@layer lithium;')
    expect(out).toContain('@media (hover: hover) {.a:hover, .a[data-force-hover] {')
    expect(out).toContain('@keyframes k { from { o: 0 } }')
  })

  it('does not split commas inside functional pseudo-classes', () => {
    expect(splitSelectors(':is(.a, .b):hover, .c')).toEqual([':is(.a, .b):hover', '.c'])
  })
})
