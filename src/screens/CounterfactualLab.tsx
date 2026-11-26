import { useId } from 'react'
import { Activity, ArrowRight, ChartNoAxesCombined, GitBranch, Play, Radio, ShieldCheck, SlidersHorizontal, TriangleAlert } from 'lucide-react'
import { TrajectoryChart } from '../components/charts/TrajectoryChart'
import { ScreenHeader } from '../components/shell/Workspace'
import { Badge, Button, Panel, Range, Tabs } from '../components/ui/primitives'
import { Pipeline } from '../components/ui/Pipeline'
import { PolicyControls } from '../components/ui/PolicyControls'
import { router, scenarios } from '../data/scenarios'
import { presets } from '../demo/useDemoState'
import type { Demo } from '../demo/useDemoState'

const metrics = [{ id: 'primary', label: 'Primary Economic Metric' }, { id: 'adoption', label: 'Adoption / Volume Metric' }, { id: 'harm', label: 'Exploitation / Harm Metric' }] as const

function Router({ demo }: { demo: Demo }) {
  const { state } = demo
  const { shock } = scenarios[state.scenario]
  const reached = state.tick >= shock
  const pulse = reached && state.job?.kind === 'replay' && state.tick < shock + 16
  const budget = Math.round(68 * state.tick / 100)
  return <Panel title="3-Tier Cognitive Router" icon={<Radio size={16} />} detail={<Badge tone={pulse ? 'teal' : 'neutral'}>{pulse ? 'Tier-3 Escalation' : 'R&D Telemetry'}</Badge>}>
    <div className={`router-bar ${pulse ? 'router-pulse' : ''}`} role="img" aria-label="94.8 percent Tier 1, 4.7 percent Tier 2, 0.5 percent Tier 3">
      <div className="router-fill" style={{ clipPath: state.job?.kind === 'replay' ? `inset(0 ${100 - state.tick}% 0 0)` : 'none' }}>
        {router.map(row => <span key={row.label} style={{ backgroundColor: row.color, flexGrow: row.share }} />)}
      </div>
    </div>
    {state.scenario === 'B' && <p className="fixture-note router-note">Reference tier costs and timings · Scenario A</p>}
    <ol className="router-list">{router.map((row, index) => <li key={row.label} className={index === 2 && pulse ? 'router-active' : ''}>
      <span className="router-index mono" style={{ color: row.color }}>T{index + 1}</span>
      <div><strong>{row.label}</strong><p className="mono">{row.count} · {row.cost} · {row.time}</p></div>
      <strong className="mono router-share">{row.share}%</strong>
    </li>)}</ol>
    <div className="budget-head"><span>Escalation Budget Used</span><strong className="mono">{budget}% / 100% Cap</strong></div>
    <meter className="budget-meter" aria-label="Escalation budget used" min={0} max={100} value={budget}>{budget}%</meter>
    <p className="fixture-note">Margin Protected</p>
  </Panel>
}

function Ledger() {
  return <Panel title="Hard Conservation & Invariant Ledger" icon={<ShieldCheck size={16} />} className="lab-ledger">
    <ul className="ledger-list mono">{['Total Mint + Transfers == Ending Liquidity', 'Zero Negative Balances', 'Seed Hash Reproducibility: 100%'].map(assertion => <li key={assertion}><span>{assertion}</span><Badge tone="green">PASS</Badge></li>)}</ul>
  </Panel>
}

function Sensitivity({ demo }: { demo: Demo }) {
  const { state } = demo
  const missing = state.source === 'byod' && !!state.intake
  return <Panel title="Sensitivity Tornado" icon={<SlidersHorizontal size={16} />} detail={<span className="panel-code mono">GRADABM</span>}>
    <ol className="sensitivity-list">{scenarios[state.scenario].drivers.map(([driver, share], index) => <li key={driver}>
      <div><span>{driver}</span><strong className="mono">{share}%</strong></div>
      <div className="sensitivity-track" aria-hidden="true"><span style={{ width: `${share / 41 * 100}%`, opacity: 1 - index * .15 }} /></div>
    </li>)}</ol>
    {(state.scenario === 'B' || missing) && <p className="fixture-note sensitivity-note">{state.scenario === 'B' ? 'Illustrative transit drivers. ' : ''}{missing ? 'BYOD sensitivity bounds expanded.' : ''}</p>}
  </Panel>
}

export function CounterfactualLab({ demo }: { demo: Demo }) {
  const { state, dispatch } = demo
  const scenario = scenarios[state.scenario]
  const metricPanelId = useId()
  const replay = state.job?.kind === 'replay'
  const updating = state.job?.kind === 'mitigation'
  const shook = state.forked && state.tick >= scenario.shock
  const preset = presets[state.scenario]
  const { intervention, cap, cooldown, credit, creditLine } = state.policy
  const adjusted = intervention !== preset.intervention || cap !== preset.cap || cooldown !== preset.cooldown || credit !== preset.credit
  const creditLineEdited = state.scenario === 'A' && creditLine !== preset.creditLine
  const stages = ['IPF Synthesis · 10k nodes', 'GradABM Calibration', `Tick Replay · T=${state.tick}/100${shook ? ` · Tier-3 Shock @ T=${scenario.shock}` : ''}`]
  return <div className="screen-enter" data-enter>
    <ScreenHeader title="Counterfactual Lab" step={2} detail={<Badge tone={updating ? 'green' : replay ? 'blue' : 'neutral'}><Activity size={13} />{updating ? 'Copy-on-Write Fork' : replay ? 'Replay in Progress' : state.tick === 100 ? 'Replay Complete' : 'Ready to Replay'}</Badge>}>
      Compare policy branches from a shared calibrated world. {state.scenario === 'A' ? 'UPI credit & cashback stress test.' : 'Transit fare & EV subsidy rollout.'}
    </ScreenHeader>
    <Panel title="Simulation Controls" icon={<SlidersHorizontal size={16} />} className="simulation-panel" detail={<Badge tone={state.applied ? 'green' : 'amber'}>{state.applied ? 'Branch C Applied' : 'Branch B · Unmitigated'}</Badge>}>
      <div className="simulation-settings">
        <PolicyControls demo={demo} compact inline showMitigation={state.mitigation} />
        <div className="mitigation-settings">
          <label className="mitigation-toggle"><input type="checkbox" checked={state.mitigation} disabled={!!state.job} onChange={e => dispatch({ type: 'mitigation', value: e.target.checked })} /><span><strong>Apply Branch C Mitigation</strong><small>{state.scenario === 'A' ? 'Add Velocity Cap + Trust-Graph Throttle (Max ₹200/wk)' : 'Add Targeted Shift-Worker Pass + Staggered EV Credit'}</small></span></label>
          {state.mitigation && <Button disabled={!!state.job} onClick={() => dispatch({ type: 'start', kind: 'mitigation' })}><GitBranch size={14} aria-hidden="true" />{updating ? 'Forking from T=30…' : 'Update Branch C'}</Button>}
        </div>
      </div>
      <div className="simulation-actions">
        <Button tone="primary" disabled={!!state.job} onClick={() => dispatch({ type: 'start', kind: 'replay' })}><Play size={14} aria-hidden="true" />{replay ? 'Simulating 10,000 Agents…' : 'Simulate 10,000 Agents'}</Button>
        <Button disabled={!!state.job} onClick={() => dispatch({ type: 'fork' })}><GitBranch size={14} aria-hidden="true" />Fork Counterfactual @ T=30</Button>
        <Range label="Tick Scrubber" text={`T=${state.tick}`} value={state.tick} min={0} max={100} disabled={!!state.job} onChange={value => dispatch({ type: 'tick', value })} />
      </div>
      <div className="simulation-telemetry mono"><span>Tick: <b>{state.tick} / 100</b></span><span>Equiv Wall Time: <b>{scenario.wall}</b></span><span>Run Cost: <b>{scenario.cost}</b></span><span>Conservation Audit: <b className="text-c">Δ ₹0.000 PASS</b></span></div>
      {replay && <Pipeline stages={stages} current={state.tick < 9 ? 0 : state.tick < 20 ? 1 : 2} progress={state.job!.progress} label="Simulation engine pipeline" announcement={state.tick >= 20 ? shook ? `Tier-3 shock at tick ${scenario.shock}` : 'Tick replay' : undefined} />}
      {updating && <Pipeline stages={['World Fork @ T=30', 'Replay Mitigated Branch C']} current={state.job!.progress < .25 ? 0 : 1} progress={state.job!.progress} label="Branch C update" />}
    </Panel>
    <div className="workspace-grid lab-grid">
      <div className="grid-stack">
        <Panel title="Primary Outcome & Net Impact Trajectory" icon={<ChartNoAxesCombined size={16} />} className="trajectory-panel" detail={<span className="panel-code mono">T=0–100</span>}>
          <Tabs label="Outcome metric" panelId={metricPanelId} className="metric-tabs" value={state.metric} onChange={value => dispatch({ type: 'metric', value })} options={[...metrics]} />
          <div role="tabpanel" id={metricPanelId} aria-labelledby={`${metricPanelId}-${state.metric}`} tabIndex={0}>
          <div className="trajectory-title"><h3 className="eyebrow">{scenario[state.metric]}</h3>{(state.metric !== 'primary' || adjusted) && <span className="fixture-note">{adjusted ? 'Illustrative policy variation' : 'Illustrative secondary series'}</span>}</div>
          {creditLineEdited && <p className="fixture-note">Credit Line saved as a mock setting; no separate trajectory is supplied.</p>}
          <TrajectoryChart state={state} afterPlot={shook && <button type="button" className={`shock-callout ${state.applied ? 'shock-mitigated' : ''}`} onClick={() => dispatch({ type: 'inspect' })}>
            <TriangleAlert size={17} aria-hidden="true" /><span><strong>{state.applied ? (adjusted ? 'Branch C Mitigation Applied' : scenario.blocked) : `${adjusted ? 'Recorded Shock' : 'Shock Detected'} @ T=${scenario.shock}`}</strong><span>{scenario.shockCopy}</span></span><span className="shock-action">Inspect Loophole <ArrowRight size={14} aria-hidden="true" /></span>
          </button>} />
          <p className="fork-caption mono"><GitBranch size={13} aria-hidden="true" /> World Fork @ T=30 (Copy-on-Write Parquet Delta)</p>
          </div>
        </Panel>
      </div>
      <div className="grid-stack"><Router demo={demo} /><Sensitivity demo={demo} /></div>
      <Ledger />
    </div>
  </div>
}
