import { useEffect, useReducer } from 'react'
import { scenarios } from '../data/scenarios'
import type { Metric, ScenarioId, Screen } from '../data/types'

type JobKind = 'calibration' | 'replay' | 'mitigation'
type Job = { kind: JobKind; progress: number }
export type Policy = { intervention: number; cap: number; cooldown: number; credit: number; creditLine: number }
export const presets: Record<ScenarioId, Policy> = {
  A: { intervention: 3, cap: 200, cooldown: 7, credit: 15000, creditLine: 10000 },
  B: { intervention: 15, cap: 200, cooldown: 7, credit: 15000, creditLine: 10000 },
}
const duration: Record<JobKind, number> = { calibration: 1800, replay: 2400, mitigation: 600 }

function initial(scenario: ScenarioId = 'A', screen: Screen = 'world') {
  return {
    scenario, screen, tick: 0, forked: false, calibrated: false, mitigation: false, applied: false,
    resetVersion: 0,
    job: null as Job | null, metric: 'primary' as Metric, policy: presets[scenario],
    source: 'baseline' as 'baseline' | 'byod', intake: '', archetype: scenarios[scenario].archetypes[0].id,
    filter: 'all' as 'all' | 'shock' | 'anomaly', search: '',
  }
}

export type DemoState = ReturnType<typeof initial>
type Action =
  | { type: 'reset' }
  | { type: 'scenario'; value: ScenarioId }
  | { type: 'screen'; value: Screen }
  | { type: 'start'; kind: JobKind }
  | { type: 'advance'; kind: JobKind; progress: number }
  | { type: 'tick'; value: number }
  | { type: 'fork' }
  | { type: 'inspect' }
  | { type: 'mitigation'; value: boolean }
  | { type: 'policy'; key: keyof Policy; value: number }
  | { type: 'metric'; value: Metric }
  | { type: 'source'; value: DemoState['source'] }
  | { type: 'intake' | 'archetype' | 'search'; value: string }
  | { type: 'filter'; value: DemoState['filter'] }

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'reset': return { ...initial(), resetVersion: state.resetVersion + 1 }
    case 'scenario': return action.value === state.scenario ? state : { ...initial(action.value, state.screen), resetVersion: state.resetVersion }
    case 'screen': return { ...state, screen: action.value }
    case 'start': {
      if (state.job) return state
      const next = { ...state, job: { kind: action.kind, progress: 0 } }
      if (action.kind === 'replay') return { ...next, tick: 0, forked: false }
      if (action.kind === 'calibration') return { ...next, calibrated: false }
      return state.mitigation ? { ...next, tick: 100, forked: true, applied: true } : state
    }
    case 'advance': {
      if (state.job?.kind !== action.kind) return state
      const done = action.progress >= 1
      const job = done ? null : { kind: action.kind, progress: action.progress }
      if (action.kind === 'replay') {
        const tick = Math.floor(action.progress * 100 + 1e-6)
        return { ...state, job, tick, forked: tick >= 30 }
      }
      return { ...state, job, calibrated: state.calibrated || (done && action.kind === 'calibration') }
    }
    case 'fork': return { ...state, tick: 30, forked: true }
    case 'tick': return { ...state, tick: action.value, forked: action.value >= 30 || state.forked }
    case 'inspect': return { ...state, screen: 'emergence', archetype: scenarios[state.scenario].shockId, filter: 'anomaly', search: '' }
    case 'mitigation': return { ...state, mitigation: action.value, applied: action.value && state.applied }
    case 'policy': return { ...state, policy: { ...state.policy, [action.key]: action.value } }
    case 'intake': return { ...state, intake: action.value, source: 'byod' }
    case 'metric': case 'source': case 'archetype': case 'filter': case 'search': return { ...state, [action.type]: action.value }
  }
}

export function useDemoState() {
  const [state, dispatch] = useReducer(reducer, undefined, () => initial())
  const kind = state.job?.kind
  useEffect(() => {
    if (!kind) return
    let raf: number
    const start = performance.now()
    function update(now: number) {
      if (!kind) return
      const progress = Math.min(1, (now - start) / duration[kind])
      dispatch({ type: 'advance', kind, progress: Math.max(0, progress) })
      if (progress < 1) raf = requestAnimationFrame(update)
    }
    raf = requestAnimationFrame(update)
    return () => cancelAnimationFrame(raf)
  }, [kind])
  return { state, dispatch }
}

export type Demo = ReturnType<typeof useDemoState>
