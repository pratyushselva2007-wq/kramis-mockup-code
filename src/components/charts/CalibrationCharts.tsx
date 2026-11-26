import { useId } from 'react'
import { holdouts, posterior } from '../../data/illustrative'
import type { Point, ScenarioId } from '../../data/types'
import { CartesianGrid, ChartFrame, Legend, PlotFade } from './ChartFrame'
import { area, line } from './plots'

export function BacktestChart({ scenario, progress }: { scenario: ScenarioId; progress: number }) {
  const id = useId()
  const values = holdouts[scenario]
  return <>
    <Legend items={[
      { label: 'Actual ground truth', color: 'var(--text-primary)' },
      { label: 'Calibrated median · p10–p90', color: 'var(--accent-cobalt)' },
      { label: 'Naive LLM swarm', color: 'var(--text-muted)', dashed: true },
    ]} />
    <ChartFrame className="backtest-plot" height={172} label="Illustrative 16-week holdout. The calibrated median follows the observed trend far more closely than the naive baseline." inspect={progress === 1 ? { lastStep: 15, lines: week => [`Week ${week + 1}`, `Actual ${values.actual[week]} · Median ${values.calibrated[week]}`, `Naive swarm ${values.naive[week]}`] } : undefined}>
      {({ left, right, top, bottom }) => {
        const x = (week: number) => left + (right - left) * (week - 1) / 15
        const y = (value: number) => bottom - (bottom - top) * (value - 30) / 65
        const points = (v: number[], offset = 0): Point[] => v.map((value, index) => [x(index + 1), y(value + offset)])
        return <>
          <defs><clipPath id={id}><rect x={left - 3} y={0} width={Math.max(0, (right - left) * progress + 6)} height={bottom + 4} /></clipPath></defs>
          <CartesianGrid x={x} y={y} xTicks={[1, 4, 8, 12, 16]} yTicks={[30, 50, 70, 90]} left={left} right={right} bottom={bottom} formatX={week => `W${week}`} />
          <path d={line(points(values.naive))} className="chart-line naive-line" />
          <path d={line(points(values.actual))} className="chart-line actual-line" />
          <g clipPath={`url(#${id})`}>
            <path d={area(points(values.calibrated, 5), points(values.calibrated, -5))} fill="var(--wash-cobalt)" />
            <path d={line(points(values.calibrated))} className="chart-line baseline-line" />
          </g>
        </>
      }}
    </ChartFrame>
  </>
}

export function DensityChart({ progress, mode, preview }: { progress: number; mode: 0 | 1; preview: 0 | 1 | null }) {
  const id = useId()
  return <ChartFrame className="density-plot" height={113} inset={29} label={`Illustrative bimodal posterior density. Mode ${mode + 1} selected.`}>
    {({ left, right, top, bottom }) => {
      const x = (p: number) => left + (right - left) * p
      const y = (p: number) => bottom - (bottom - top) * p / 100
      const points: Point[] = posterior.map((p, i) => [x(i / (posterior.length - 1)), y(p)])
      const peaks = [points[6], points[16]]
      const smooth = `M${points[0].join(',')}` + points.slice(1).map(([px, py], i) => {
        const [prevX, prevY] = points[i]
        const mid = (prevX + px) / 2
        return ` C${mid},${prevY} ${mid},${py} ${px},${py}`
      }).join('')
      return <>
        <defs><clipPath id={id}><rect x={left - 3} y={0} width={Math.max(0, (right - left) * progress + 6)} height={bottom + 4} /></clipPath><PlotFade id={`${id}-density`} color="var(--accent-cobalt)" /></defs>
        <CartesianGrid x={x} y={y} yTicks={[0, 50, 100]} xTicks={[0, .25, .5, .75, 1]} left={left} right={right} bottom={bottom} formatY={() => ''} formatX={p => p.toFixed(2)} />
        <g clipPath={`url(#${id})`}>
          <path d={`${smooth} L${right},${bottom} L${left},${bottom} Z`} fill={`url(#${id}-density)`} />
          <path d={smooth} className="chart-line baseline-line" />
          {peaks.map(([px, py], i) => <g key={i} className={`density-marker ${(preview ?? mode) === i ? 'density-marker-active' : ''}`}>
            <line x1={px} x2={px} y1={py} y2={bottom} className="plot-guide" />
            <circle cx={px} cy={py} r={4.5} className="peak-point" />
          </g>)}
        </g>
      </>
    }}
  </ChartFrame>
}
