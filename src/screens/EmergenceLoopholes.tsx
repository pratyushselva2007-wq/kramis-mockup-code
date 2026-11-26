import { ChartScatter, CodeXml, Crosshair, Filter, Search, ShieldCheck, Split, TriangleAlert } from 'lucide-react'
import { ArchetypeChart } from '../components/charts/ArchetypeChart'
import { ScreenHeader } from '../components/shell/Workspace'
import { Badge, Button, Panel } from '../components/ui/primitives'
import { scenarios } from '../data/scenarios'
import type { Archetype } from '../data/types'
import type { Demo, DemoState } from '../demo/useDemoState'

const filters: { id: DemoState['filter']; label: string }[] = [
  { id: 'all', label: 'All Archetypes (K=180)' },
  { id: 'shock', label: 'Tier-3 Shock Escalated (9)' },
  { id: 'anomaly', label: 'Crimson Anomaly: Gaming / Defection Cohort' },
]

function Inspector({ cohort, scenarioId }: { cohort?: Archetype; scenarioId: DemoState['scenario'] }) {
  const scenario = scenarios[scenarioId]
  const hasTrace = cohort?.id === scenario.shockId
  return <div className="grid-stack">
    <Panel title="Selected Archetype Forensic Profile" icon={<Crosshair size={16} />} detail={cohort && <Badge tone={cohort.shock ? 'red' : 'blue'}>{cohort.id}</Badge>}>
      {cohort ? <>
        <h3 className="cohort-name">{cohort.name}</h3>
        <p className={`cohort-status ${cohort.shock ? 'text-shock' : ''}`}><span className="status-dot" />{cohort.status}{cohort.illustrative && ' · Illustrative cohort'}</p>
        <dl className="profile-stats mono">
          <div><dt>Population</dt><dd>{cohort.count.toLocaleString('en-IN')} agents</dd></div>
          <div><dt>Price elasticity</dt><dd>{cohort.x.toFixed(2)}</dd></div>
          <div><dt>{scenarioId === 'B' && hasTrace ? 'Schedule flexibility' : 'Social contagion'}</dt><dd>{scenarioId === 'B' && hasTrace ? '0.08' : cohort.y.toFixed(2)}</dd></div>
        </dl>
        <p className="technical-caption"><span className="mono">T=30 → T=60</span> · {hasTrace ? (scenarioId === 'A' ? 'Promo-gaming propensity shifts by +0.28 after shock.' : 'Cash-auto shift increases by +0.29 after shock.') : 'No behavioral shift supplied for this cohort.'} Baseline balances not supplied.</p>
      </> : <p className="empty-copy">Select a visible cohort to inspect its profile.</p>}
    </Panel>
    <Panel title="Tier-3 Constrained XGrammar Output" icon={<CodeXml size={16} />} detail={<Badge tone={hasTrace ? 'red' : 'neutral'}>Tick T={scenario.shock}</Badge>}>
      {hasTrace ? <>
        <div className="trace-status"><Badge tone="green"><ShieldCheck size={12} />Schema Valid</Badge><span className="fixture-note">No arithmetic mutation</span><span className="mono trace-clamp">Clamp [−0.30, +0.30]</span></div>
        <pre className="trace-code mono" tabIndex={0} aria-label={`Structured JSON trace for ${cohort.id}`}>{JSON.stringify(scenario.trace, null, 2)}</pre>
      </> : <p className="empty-copy">{cohort ? `No Tier-3 payload is supplied for ${cohort.id}. Select ${scenario.shockId} to inspect the recorded shock.` : 'No cohort selected.'}</p>}
    </Panel>
  </div>
}

function Fidelity({ cohort, scenarioId }: { cohort?: Archetype; scenarioId: DemoState['scenario'] }) {
  const hasFidelity = scenarioId === 'A' && cohort?.id === scenarios[scenarioId].shockId
  return <Panel title="Staged Semantic Distillation Fidelity" icon={<Split size={16} />} className="emergence-fidelity" detail={<Badge tone="teal">R&amp;D</Badge>}>
    <div className="fidelity-grid mono">
      <div><span>Tier-2 Student Surrogate Parity</span><strong>{cohort?.parity ?? '—'}</strong><small>Tail Fidelity</small></div>
      <div><span>KL Divergence vs. Tier-3 Teacher</span><strong>{hasFidelity ? '0.062' : '—'}</strong><small>Threshold &lt; 0.15</small></div>
      <div><span>Cost Savings on Ticks 35–100</span><strong>{hasFidelity ? '99.1%' : '—'}</strong><small>After Distillation</small></div>
    </div>
  </Panel>
}

export function EmergenceLoopholes({ demo }: { demo: Demo }) {
  const { state, dispatch } = demo
  const scenario = scenarios[state.scenario]
  const search = state.search.trim().toLowerCase()
  const cohorts = scenario.archetypes.filter(cohort => (state.filter === 'all' || cohort.shock) && `${cohort.id} ${cohort.name} ${cohort.tags}`.toLowerCase().includes(search))
  const selected = cohorts.find(cohort => cohort.id === state.archetype) ?? cohorts[0]
  const select = (value: string) => dispatch({ type: 'archetype', value })
  return <div className="screen-enter" data-enter>
    <ScreenHeader title="Emergence & Loopholes" step={3} detail={<Badge tone="teal">Distilled Tier-3</Badge>}>Inspect the outlier cohorts behind each shock and the bounded changes they triggered.</ScreenHeader>
    <div className="filter-ribbon panel">
      <div className="filter-chips" role="group" aria-label="Archetype filters"><Filter size={16} aria-hidden="true" />{filters.map(filter => <Button key={filter.id} className="filter-button" aria-pressed={state.filter === filter.id} onClick={() => dispatch({ type: 'filter', value: filter.id })}>{filter.id === 'anomaly' && <TriangleAlert size={13} aria-hidden="true" />}{filter.label}</Button>)}</div>
      <label className="search-box"><Search size={15} aria-hidden="true" /><input type="search" placeholder="Search by archetype tag" aria-label="Search by archetype tag" value={state.search} onChange={e => dispatch({ type: 'search', value: e.target.value })} /></label>
    </div>
    <div className="workspace-grid emergence-grid">
      <Panel title="Behavioral Archetype Scatter Plot" icon={<ChartScatter size={16} />} detail={<span className="panel-code mono">K=180</span>} className="emergence-panel">
        <p className="subtle-copy">10,000 agents clustered into K=180 archetypes <span className="fixture-note">· {cohorts.length} sample {cohorts.length === 1 ? 'cohort' : 'cohorts'} shown</span></p>
        {cohorts.length ? <>
          <ArchetypeChart cohorts={cohorts} selected={selected?.id} onSelect={select} />
          <ul className="cohort-list" aria-label="Visible archetypes">{cohorts.map(cohort => <li key={cohort.id}><button type="button" aria-pressed={selected?.id === cohort.id} onClick={() => select(cohort.id)}><span className={cohort.shock ? 'cohort-dot anomaly-dot' : 'cohort-dot'} /><span className="mono">{cohort.id}</span><strong>{cohort.name}</strong><span className="mono">{cohort.count.toLocaleString('en-IN')}</span></button></li>)}</ul>
        </> : <div className="no-cohorts" role="status"><Search size={22} aria-hidden="true" /><strong>No archetypes match this search</strong><p>Try another archetype tag or clear the search.</p><Button onClick={() => { dispatch({ type: 'search', value: '' }); dispatch({ type: 'filter', value: 'all' }) }}>Clear Filters</Button></div>}
        <div className="variance-note"><ShieldCheck size={15} aria-hidden="true" /><span>{state.scenario === 'A' ? 'Variance Preservation Check: Gini Dispersion = 0.41 (Healthy Heterogeneity — Zero LLM Consensus Collapse)' : 'Variance Preservation Check: Scenario B dispersion not supplied · illustrative transit cohort coordinates.'}</span></div>
      </Panel>
      <Inspector cohort={selected} scenarioId={state.scenario} />
      <Fidelity cohort={selected} scenarioId={state.scenario} />
    </div>
  </div>
}
