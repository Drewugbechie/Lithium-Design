import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const root = path.resolve(__dirname, '../../..')
const read = (file: string) => readFileSync(path.join(root, file), 'utf8')

// Set inline by components (style={{ '--li-…': … }}), so no stylesheet defines them
const inline = new Set(['--li-chart-height', '--li-depth', '--li-level', '--li-orb-a', '--li-orb-b', '--li-slider-from', '--li-slider-to', '--li-split', '--li-tray-columns'])

describe('CSS variables', () => {
  it('only uses --li-* variables that a token or a rule defines', () => {
    const sheets = ['packages/ui/src/styles.css', 'apps/docs/app/styles.css'].map(read).join('\n')
    const defined = new Set([...`${read('packages/tokens/dist/theme.css')}\n${sheets}`.matchAll(/(--li-[a-z0-9-]+)\s*:/g)].map((m) => m[1]))
    const used = new Set([...sheets.matchAll(/var\((--li-[a-z0-9-]+)/g)].map((m) => m[1]!))
    const missing = [...used].filter((name) => !defined.has(name) && !inline.has(name))
    // An undefined variable makes the whole declaration invalid, so the property silently falls back to its initial value
    expect(missing).toEqual([])
  })
})
