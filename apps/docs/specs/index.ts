import type { Spec } from './types'
import { actions } from './actions'
import { core } from './core'
import { forms } from './forms'
import { data } from './data'
import { overlays } from './overlays'

/** Variants and States for each component page, keyed by registry id. Labels follow the design canvas. */
export const specs: Record<string, Spec> = { ...core, ...actions, ...forms, ...data, ...overlays }
