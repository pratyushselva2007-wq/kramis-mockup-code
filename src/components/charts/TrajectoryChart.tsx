import { useId } from 'react'
import type { ReactNode } from 'react'
import type { Point } from '../../data/types'
import type { DemoState } from '../../demo/useDemoState'
import { scenarios } from '../../data/scenarios'
import { CartesianGrid, ChartFrame, Legend, PlotFade } from './ChartFrame'
import { area, atTick, line, series } from './plots'

const format = (n: number) => n.toFixed(2).replace(/^-/, '−')

export function TrajectoryChart({ state, afterPlot }: { state: DemoState; afterPlot?: ReactNode }) {
  const shadeId = useId()
  const data = scenarios[state.scenario]
  const rows = series(state)
  const last = atTick(rows, state.tick)
  const fork = state.forked && state.tick >= 30
  const shock = fork && state.tick >= data.shock
  const c = state.applied && fork
  const cTick = state.job?.kind === 'mitigation' ? Math.max(30, 30 + 70 * state.job.progress) : state.tick
  const range = state.metric === 'primary' ? (state.scenario === 'A' ? [-6, 10, 4] : [-15, 20, 5]) : state.metric === 'adoption' ? [0, 100, 25] : state.scenario === 'A' ? [0, 15, 5] : [0, 30, 10]
  const [baseMin, baseMax, increment] = range
  const displayed = rows.flatMap(row => [row.a, ...(fork ? [row.b, row.low, row.high] : []), ...(c ? [row.c] : [])])
  const min = Math.min(baseMin, ...displayed) < baseMin ? Math.floor(Math.min(...displayed) / increment) * increment : baseMin
  const max = Math.max(baseMax, ...displayed) > baseMax ? Math.ceil(Math.max(...displayed) / increment) * increment : baseMax
  const tickSpacing = state.metric === 'primary' && state.scenario === 'A' ? 5 : increment
  const firstY = Math.ceil(min / tickSpacing) * tickSpacing
  const yTicks = Array.from({ length: Math.floor((max - firstY) / tickSpacing) + 1 }, (_, i) => firstY + i * tickSpacing)
  return <>
    <Legend items={[
      { label: 'A · Status Quo', color: 'var(--accent-cobalt)' },
      { label: state.metric === 'primary' ? 'B · Unmitigated (p10–p90)' : 'B · Unmitigated', color: 'var(--accent-amber)' },
      ...(state.applied ? [{ label: 'C · Mitigated', color: 'var(--status-emerald)' }] : []),
    ]} />
    <ChartFrame className="trajectory-plot" height={267} label={`${data.label} trajectory at tick ${state.tick}. Branch A ${format(last.a)}${fork ? `, branch B ${format(last.b)}` : ''}${c ? `, branch C ${format(last.c)}` : ''}.`} inspect={state.job ? undefined : {
      lastStep: 100, initialStep: state.tick,
      lines: tick => {
        const row = atTick(rows, tick)
        return [`T=${tick}${tick > state.tick ? ' · Baseline reference' : ''}`, `A · ${format(row.a)}`,
          ...(fork && tick >= 30 && tick <= state.tick ? [`B · ${format(row.b)}`] : []),
          ...(c && tick >= 30 && tick <= cTick ? [`C · ${format(row.c)}`] : [])]
      },
    }}>
      {({ top, left, right, bottom }) => {
        const x = (t: number) => left + (right - left) * t / 100
        const y = (n: number) => bottom - (bottom - top) * (n - min) / (max - min)
        const points = (key: 'a' | 'b' | 'c' | 'low' | 'high', start: number, end: number): Point[] => [atTick(rows, start), ...rows.filter(row => row.t > start && row.t < end), atTick(rows, end)].map(row => [x(row.t), y(row[key])])
        const baseline = points('a', 0, state.tick)
        return <>
          <defs><PlotFade id={shadeId} color="var(--accent-cobalt)" /></defs>
          <CartesianGrid x={x} y={y} xTicks={[0, 15, 30, 50, 75, 100]} yTicks={yTicks} left={left} right={right} bottom={bottom} formatX={t => `T=${t}`} />
          {state.tick > 0 && <path d={area(baseline, baseline.map(([px]) => [px, bottom]))} fill={`url(#${shadeId})`} />}
          <path d={line(points('a', 0, 100))} className="chart-line reference-line" />
          {fork && state.metric === 'primary' && <path d={area(points('high', 30, state.tick), points('low', 30, state.tick))} fill="var(--wash-amber)" />}
          <path d={line(baseline)} className="chart-line baseline-line" />
          {fork && <>
            <line x1={x(30)} x2={x(30)} y1={top} y2={bottom} className="fork-line" />
            <text x={x(30) - 5} y={top + 12} textAnchor="end" className="axis-label fork-label">FORK @ 30</text>
            <path d={line(points('b', 30, state.tick))} className="chart-line counter-line" />
          </>}
          {c && <path d={line(points('c', 30, cTick))} className="chart-line mitigation-line" />}
          {shock && <g>
            <line x1={x(data.shock)} x2={x(data.shock)} y1={top} y2={bottom} className="shock-line" />
            <text x={x(data.shock) + 7} y={top + 12} className="axis-label shock-label">SHOCK @ {data.shock}</text>
            <circle cx={x(data.shock)} cy={y(atTick(rows, data.shock).b)} r={9} className="shock-halo" />
            <circle cx={x(data.shock)} cy={y(atTick(rows, data.shock).b)} r={4.5} className="shock-point" />
          </g>}
          <circle cx={x(state.tick)} cy={y(last.a)} r={3.3} className="end-point end-a" />
          {fork && state.tick > 30 && <circle cx={x(state.tick)} cy={y(last.b)} r={3.3} className="end-point end-b" />}
          {c && cTick > 30 && <circle cx={x(cTick)} cy={y(atTick(rows, cTick).c)} r={3.3} className="end-point end-c" />}
        </>
      }}
    </ChartFrame>
    {afterPlot}
    <div className="trajectory-values mono"><span>T={state.tick}</span><span><b className="text-a">A</b> {format(last.a)}</span>{fork && <span><b className="text-b">B</b> {format(last.b)}</span>}{c && <span><b className="text-c">C</b> {format(atTick(rows, cTick).c)}</span>}{fork && state.tick > 30 && <span className="trajectory-delta">Δ vs A · {format(last.b - last.a)} (B){c ? ` / ${format(atTick(rows, cTick).c - atTick(rows, cTick).a)} (C)` : ''}</span>}</div>
  </>
}
