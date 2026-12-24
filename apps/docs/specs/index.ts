import type { Spec } from './types'
import { actions } from './actions'
import { core } from './core'
import { forms } from './forms'
import { data } from './data'
import { overlays } from './overlays'
import { conversation } from './conversation'
import { agents } from './agents'
import { general } from './general'

/** Variants and States for each component page, keyed by registry id. Labels follow the design canvas. */
export const specs: Record<string, Spec> = { ...core, ...actions, ...forms, ...data, ...overlays, ...conversation, ...agents, ...general }
