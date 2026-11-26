import { adoption } from '../../data/illustrative'
import { scenarios } from '../../data/scenarios'
import type { Point } from '../../data/types'
import type { DemoState } from '../../demo/useDemoState'
import { presets } from '../../demo/useDemoState'

export const line = (points: Point[]) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')
export const area = (top: Point[], bottom: Point[]) => `${line(top)} ${line([...bottom].reverse()).replace(/^M/, 'L')} Z`
const blend = (a: number, b: number, portion: number) => a + (b - a) * portion
const percent = (value: number) => Math.min(100, Math.max(0, value))
// Display-only variation around the supplied scenario: exact at the preset,
// with deliberately limited extrapolation above it.
const weight = (value: number, preset: number, max: number, upperChange: number) =>
  value <= preset ? value / preset : 1 + upperChange * Math.min(1, (value - preset) / (max - preset))

export function series(state: DemoState) {
  const scenario = scenarios[state.scenario]
  const preset = presets[state.scenario]
  const intensity = weight(state.policy.intervention, preset.intervention, preset.intervention * 2, .35)
  const protection = state.scenario === 'A' ? ((600 - state.policy.cap) / 400 + state.policy.cooldown / 7) / 2 : weight(state.policy.credit, preset.credit, 35000, .2)
  const display = state.metric === 'primary' ? (value: number) => value : percent

  const values = state.metric === 'adoption'
    ? adoption[state.scenario].map(([t, a, b, c]) => ({ t, a, b, c, low: b, high: b }))
    : scenario.checkpoints.map(([t, a, b, low, high, c, harm]) => {
        if (state.metric === 'primary') return { t, a, b, c, low, high }
        const shared = scenario.checkpoints.find(row => row[0] === 30)![6]
        return { t, a: t <= 30 ? harm : shared, b: harm, c: t <= 30 ? harm : shared + (harm - shared) * (state.scenario === 'A' ? .14 : .28), low: harm, high: harm }
      })
  return values.map(({ t, a, b, c, low, high }) => ({ t, a, b: display(blend(a, b, intensity)), c: display(blend(a, blend(b, c, protection), intensity)), low: display(blend(a, low, intensity)), high: display(blend(a, high, intensity)) }))
}

export type SeriesRow = ReturnType<typeof series>[number]
export function atTick(rows: SeriesRow[], tick: number): SeriesRow {
  const index = rows.findIndex(row => row.t >= tick)
  if (index <= 0) return rows[index === 0 ? 0 : rows.length - 1]
  const next = rows[index]
  const prior = rows[index - 1]
  const fraction = (tick - prior.t) / (next.t - prior.t)
  return { t: tick, a: blend(prior.a, next.a, fraction), b: blend(prior.b, next.b, fraction), c: blend(prior.c, next.c, fraction), low: blend(prior.low, next.low, fraction), high: blend(prior.high, next.high, fraction) }
}
