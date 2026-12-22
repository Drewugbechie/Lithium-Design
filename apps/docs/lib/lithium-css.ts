import { existsSync, readFileSync, watch, writeFileSync } from 'node:fs'
import path from 'node:path'
import { forceStates } from './force-states'

const docs = path.resolve(__dirname, '..')
const source = path.resolve(docs, '../../packages/ui/src/styles.css')
const target = path.join(docs, 'app/lithium.generated.css')

/**
 * Writes the library stylesheet with an attribute twin for each interactive state, so the States grids can show
 * hover, focus and pressed without a pointer. The layout imports the result, so it goes through Next's CSS
 * pipeline: hashed, minified, compressed and cached like any other stylesheet.
 */
export function writeLithiumCss() {
  const css = `/* Generated from packages/ui/src/styles.css by lib/lithium-css.ts. Do not edit. */\n${forceStates(readFileSync(source, 'utf8'))}`
  // Only touch the file when it changes, so the dev server doesn't reload for nothing
  if (!existsSync(target) || readFileSync(target, 'utf8') !== css) writeFileSync(target, css)
}

/** In development, rewrites the generated file whenever the library stylesheet changes, so edits show up live. */
export function watchLithiumCss() {
  let timer: ReturnType<typeof setTimeout> | undefined
  // Watch the folder: editors save by replacing the file, and a watcher on the file itself dies with the old copy
  watch(path.dirname(source), (_event, name) => {
    if (name !== path.basename(source)) return
    clearTimeout(timer)
    timer = setTimeout(() => {
      try {
        writeLithiumCss()
      } catch (error) {
        console.error('[lithium-css] could not regenerate the stylesheet', error)
      }
    }, 50)
  })
}
