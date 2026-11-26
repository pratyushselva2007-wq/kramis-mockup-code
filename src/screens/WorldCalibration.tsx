import { useId, useRef, useState } from 'react'
import { ArrowRight, ChartNoAxesCombined, ClipboardList, Database, FileUp, FlaskConical, ScanLine, ShieldCheck, Table2, TriangleAlert } from 'lucide-react'
import { BacktestChart, DensityChart } from '../components/charts/CalibrationCharts'
import { ScreenHeader } from '../components/shell/Workspace'
import { Badge, Button, DataTable, Panel, Tabs } from '../components/ui/primitives'
import { Pipeline } from '../components/ui/Pipeline'
import { PolicyControls } from '../components/ui/PolicyControls'
import { intakeRows } from '../data/illustrative'
import { scenarios } from '../data/scenarios'
import type { Demo } from '../demo/useDemoState'

const stages = ['IPF Synthesis', 'GradABM Pass', 'Double-Flow NPE']
type Mode = 0 | 1

function Intake({ demo }: { demo: Demo }) {
  const { state, dispatch } = demo
  const scenario = scenarios[state.scenario]
  const file = useRef<HTMLInputElement>(null)
  const [drag, setDrag] = useState(false)
  const panelId = useId()
  const load = (value: string) => dispatch({ type: 'intake', value })
  return <Panel title="Population Synthesis" icon={<Database size={16} />} detail={<span className="panel-code mono">01 / INTAKE</span>}>
    <Tabs label="Population source" panelId={panelId} value={state.source} onChange={value => dispatch({ type: 'source', value })} options={[{ id: 'baseline', label: 'India Baseline Population Pack' }, { id: 'byod', label: 'BYOD Upload (Zero-Egress IPF)' }]} />
    <div role="tabpanel" id={panelId} aria-labelledby={`${panelId}-${state.source}`} tabIndex={state.source === 'baseline' ? 0 : undefined}>
    {state.source === 'baseline' ? <>
      <div className="population-summary"><span className="population-icon"><Database size={18} aria-hidden="true" /></span><div><strong>India Baseline Population Pack</strong><p>{state.scenario === 'A' ? 'Tier-2 / Tier-3 credit and payments cohorts' : 'Commuter and informal driver cohorts'}</p></div><Badge tone="teal">IPF Ready</Badge></div>
      <DataTable className="marginals-table" headers={['Population Marginal', 'Structural Slice']} rows={scenario.marginals} />
    </> : <>
      <input ref={file} type="file" className="sr-only" tabIndex={-1} aria-label="Choose an anonymized demo file" onChange={e => { if (e.currentTarget.files?.[0]) load(e.currentTarget.files[0].name); e.currentTarget.value = '' }} />
      <button type="button" className={`dropzone ${drag ? 'dropzone-drag' : ''}`} onClick={() => file.current?.click()} onDragOver={e => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)} onDrop={e => { e.preventDefault(); setDrag(false); if (e.dataTransfer.files[0]) load(e.dataTransfer.files[0].name) }}>
        <FileUp size={19} aria-hidden="true" /><span><strong>Drop Anonymized CSV / Parquet</strong><small>PII Auto-Stripped via IPF · simulated only</small></span>
      </button>
      <button className="text-button sample-button" type="button" onClick={() => load(scenario.sampleFilename)}>Load Sample Historical Cohort <span className="mono">({scenario.sampleFilename})</span> <ArrowRight size={13} aria-hidden="true" /></button>
      {state.intake && <div className="intake-preview">
        <p className="preview-caption mono" role="status">{state.intake} · 4 illustrative preview rows</p>
        <DataTable className="compact-table" headers={['Cohort ID', state.scenario === 'A' ? 'Payment mix' : 'Commute profile', 'Debt ratio']} rows={intakeRows[state.scenario]} />
        <p className="inline-warning"><TriangleAlert size={14} aria-hidden="true" /><span>Covariate Check: 14% missing informal-debt ratio → Sensitivity bounds auto-expanded</span></p>
      </div>}
    </>}
    </div>
  </Panel>
}

export function WorldCalibration({ demo }: { demo: Demo }) {
  const { state, dispatch } = demo
  const scenario = scenarios[state.scenario]
  const [mode, setMode] = useState<Mode>(0)
  const [hoveredMode, setHoveredMode] = useState<Mode | null>(null)
  const [focusedMode, setFocusedMode] = useState<Mode | null>(null)
  const active = state.job?.kind === 'calibration'
  const progress = active ? state.job!.progress : 0
  const step = !active ? -1 : progress < 400 / 1800 ? 0 : progress < 1100 / 1800 ? 1 : 2
  const chartProgress = active ? Math.max(0, Math.min(1, (progress - .22) / .78)) : 1
  const densityProgress = active ? Math.max(0, Math.min(1, (progress - .60) / .40)) : 1
  return <div className="screen-enter" data-enter>
    <ScreenHeader title="World & Calibration" step={1} detail={<Badge tone={state.calibrated ? 'green' : active ? 'blue' : 'neutral'}><span className="status-dot" />{state.calibrated ? 'Calibration Complete' : active ? 'Calibration in Progress' : 'Ready for Calibration'}</Badge>}>
      {scenario.context}
    </ScreenHeader>
    <div className="workspace-grid world-grid">
      <div className="grid-stack world-inputs">
        <Intake demo={demo} />
        <Panel title="Typed Intervention Spec" icon={<ClipboardList size={16} />} detail={<span className="panel-code mono">WORLD IR</span>}>
          <div className="ir-badge"><Badge tone="green"><ShieldCheck size={12} />Compiled World IR: Hard Ledger Physics Enforced</Badge></div>
          <Button tone="primary" className="calibrate-button" disabled={!!state.job} onClick={() => dispatch({ type: 'start', kind: 'calibration' })}><FlaskConical size={15} aria-hidden="true" />{active ? 'Running Blind Historical Calibration…' : 'Run Blind Historical Calibration (GradABM + SBI)'}</Button>
          <PolicyControls demo={demo} compact showMitigation />
          <Pipeline stages={stages} current={step} done={state.calibrated} progress={progress} label="Calibration pipeline" compact />
        </Panel>
      </div>
      <div className="grid-stack world-analysis">
        <Panel title="Blind Historical Holdout Backtest" icon={<ChartNoAxesCombined size={16} />} detail={<span className="panel-code mono">WEEKS 1–16</span>} className="chart-panel">
          <div className="backtest-metrics">
            <div><p>SimKernel · Holdout MAPE</p><strong className="kpi text-a">{scenario.benchmarks[0][1]}</strong></div>
            <div><p>Naive LLM Swarm</p><strong className="kpi quiet">{scenario.benchmarks[1][1]}</strong></div>
            <span className="fixture-note mono">Illustrative weekly series</span>
          </div>
          <BacktestChart scenario={state.scenario} progress={chartProgress} />
        </Panel>
        <Panel title="Double-Flow NPE Posterior Density" icon={<ScanLine size={16} />} detail={<Badge tone="teal">R&amp;D Core: Double-Flow NPE (SBI)</Badge>} className="chart-panel">
          <DensityChart progress={densityProgress} mode={mode} preview={hoveredMode ?? focusedMode} />
          <div className="density-modes" role="group" aria-label="Posterior modes">
            {scenario.posteriorModes.map(({ label, mass }, i) => <button type="button" key={label} aria-pressed={i === mode} onClick={() => setMode(i as Mode)} onPointerEnter={e => { if (e.pointerType !== 'touch') setHoveredMode(i as Mode) }} onPointerLeave={() => setHoveredMode(null)} onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setFocusedMode(i as Mode) }} onBlur={() => setFocusedMode(null)}><span className="mode-number mono">0{i + 1}</span><span>{label}</span><strong className="mono">{mass}% mass</strong></button>)}
          </div>
          <p className="technical-caption">Likelihood-intractable inference recovered 2 distinct behavioral regimes from identical past totals—exposing hidden tail risk invisible to scalar OLS. <span className="fixture-note">Illustrative density.</span></p>
        </Panel>
      </div>
      <Panel title="Benchmark Superiority Scorecard" icon={<Table2 size={16} />} className="scorecard-panel">
        <DataTable className="benchmark-table" headers={['Model / Engine Variant', 'Holdout Error (MAPE)', '10k-Agent Runtime', 'Compute Cost / Run', 'Conservation Integrity']} rows={scenario.benchmarks.map((row, index) => row.map((cell, col) => col === 1 && index === 0 ? <strong className="text-a">{cell}</strong> : cell))} />
      </Panel>
    </div>
  </div>
}
