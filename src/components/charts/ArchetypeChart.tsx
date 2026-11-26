import { useState } from 'react'
import type { Archetype } from '../../data/types'
import { CartesianGrid, ChartFrame, Legend, PlotTooltip } from './ChartFrame'

export function ArchetypeChart({ cohorts, selected, onSelect }: { cohorts: Archetype[]; selected?: string; onSelect: (id: string) => void }) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [focused, setFocused] = useState<string | null>(null)
  const inspected = cohorts.find(cohort => cohort.id === (hovered ?? focused))
  return <>
    <Legend items={[
      { label: 'Routine cohorts', color: 'var(--accent-cobalt)', point: true },
      { label: 'Watch cohorts', color: 'var(--tier-slate)', point: true },
      { label: 'Loophole / defection cohorts', color: 'var(--status-crimson)', point: true },
    ]} />
    <ChartFrame className="scatter-plot" label="Archetype scatter plot: select a cohort by its price elasticity and peer social contagion weight." height={305} inset={50} interactive>
      {({ width, left, right, top, bottom }) => {
        const x = (n: number) => left + (right - left) * n
        const y = (n: number) => bottom - (bottom - top) * n
        const ticks = [0, .2, .4, .6, .8, 1]
        return <>
          <CartesianGrid x={x} y={y} xTicks={ticks} yTicks={ticks} left={left} right={right} bottom={bottom} formatX={v => v.toFixed(1)} formatY={v => v.toFixed(1)} />
          {cohorts.map((cohort) => {
            const active = selected === cohort.id
            const radius = 5 + Math.sqrt(cohort.count) * .28
            const color = cohort.shock ? 'var(--status-crimson)' : cohort.status.startsWith('Routine') ? 'var(--accent-cobalt)' : 'var(--tier-slate)'
            const labelBelow = cohort.shock && cohorts.some(other => other.shock && other.x < cohort.x && Math.hypot(other.x - cohort.x, other.y - cohort.y) < .12)
            return <g className="cohort-target" role="button" tabIndex={0} aria-pressed={active} aria-label={`${cohort.id}: ${cohort.name}, ${cohort.count.toLocaleString('en-IN')} agents, elasticity ${cohort.x.toFixed(2)}, peer weight ${cohort.y.toFixed(2)}`} key={cohort.id} onClick={() => onSelect(cohort.id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(cohort.id) } }} onPointerEnter={e => { if (e.pointerType !== 'touch') setHovered(cohort.id) }} onPointerLeave={() => setHovered(null)} onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setFocused(cohort.id) }} onBlur={() => setFocused(null)}>
              {cohort.shock && <circle cx={x(cohort.x)} cy={y(cohort.y)} r={radius + 4} className="cohort-halo" />}
              <circle cx={x(cohort.x)} cy={y(cohort.y)} r={Math.max(17, radius)} fill="transparent" />
              {active && <circle cx={x(cohort.x)} cy={y(cohort.y)} r={radius + 5} className="cohort-ring" stroke={color} />}
              <circle cx={x(cohort.x)} cy={y(cohort.y)} r={radius} stroke={color} fill={color} className="cohort-bubble" />
              <text x={labelBelow ? x(cohort.x) : x(cohort.x) + (cohort.x > .72 ? -radius - 9 : radius + 8)} y={y(cohort.y) + (labelBelow ? radius + 16 : 4)} textAnchor={labelBelow ? 'middle' : cohort.x > .72 ? 'end' : 'start'} className="axis-label cohort-label" style={{ fill: cohort.shock ? 'var(--text-shock)' : 'var(--text-primary)' }}>{cohort.id}</text>
            </g>
          })}
          {inspected && <PlotTooltip width={width} x={x(inspected.x)} y={Math.min(bottom - 55, y(inspected.y) + 15)} lines={[`${inspected.id} · ${inspected.count.toLocaleString('en-IN')} agents`, `Elasticity ${inspected.x.toFixed(2)} · Peer ${inspected.y.toFixed(2)}`]} />}
        </>
      }}
    </ChartFrame>
    <p className="axis-caption mono">X · Price / Fee Elasticity <span>Y · Peer Social Contagion Weight</span></p>
  </>
}
