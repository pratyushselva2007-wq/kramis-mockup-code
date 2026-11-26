import { Activity, ArrowDownToLine, Binary, FlaskConical, GitBranch, Layers3, RotateCcw, ScanLine, ShieldCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { scenarios } from '../../data/scenarios'
import type { Screen } from '../../data/types'
import type { Demo } from '../../demo/useDemoState'

export const workflow = [
  { id: 'world', title: 'World & Calibration', short: 'Calibration', icon: FlaskConical, badge: 'SBI + GradABM' },
  { id: 'lab', title: 'Counterfactual Lab', short: 'Lab', icon: GitBranch, badge: 'Fork @ T=30' },
  { id: 'emergence', title: 'Emergence & Loopholes', short: 'Loopholes', icon: ScanLine, badge: 'Distilled Tier-3' },
  { id: 'audit', title: 'Decision & Audit', short: 'Audit', icon: ShieldCheck, badge: 'DPDP Seal' },
] as const

function Wordmark({ className = '' }: { className?: string }) {
  return <div className={`wordmark ${className}`}><span className="brand-icon"><Layers3 size={18} aria-hidden="true" /></span><span>SimKernel</span><span className="version">v0.4-R&amp;D</span></div>
}

export function Workspace({ demo, children }: { demo: Demo; children: ReactNode }) {
  const { state, dispatch } = demo
  const scenario = scenarios[state.scenario]
  return <>
    <a href="#workspace-title" className="skip-link">Skip to workspace</a>
    <header className="pitch-header">
      <Wordmark className="mobile-wordmark" />
      <div className="scenario-switch" role="group" aria-label="Demo scenario">
        {(['A', 'B'] as const).map(id => <button key={id} type="button" aria-pressed={state.scenario === id} onClick={() => dispatch({ type: 'scenario', value: id })}><span className="scenario-prefix">Scenario {id}:</span> {scenarios[id].label}</button>)}
      </div>
      <div className="header-telemetry">
        <div className="head-stat"><span>Agents:</span><strong>10,000</strong></div>
        <div className="head-stat"><span>Horizon:</span><strong>100 Ticks</strong></div>
        <div className="head-stat head-cost"><span>Est. Run COGS:</span><strong>{scenario.cost} ({scenario.usd})</strong><small>{state.scenario === 'A' ? '−99.4%' : '−99.5%'} vs LLM</small></div>
      </div>
      <div className="header-actions">
        <button className="header-reset" type="button" onClick={() => dispatch({ type: 'reset' })}><RotateCcw size={14} aria-hidden="true" /><span>Reset Demo</span></button>
        <span className="prototype"><span className="status-dot" />Simulated Client</span>
      </div>
    </header>
    <aside className="workflow-rail">
      <Wordmark className="rail-wordmark" />
      <nav aria-label="Workflow pipeline">
        <p className="rail-label eyebrow">Workflow Pipeline</p>
        <ol>{workflow.map(({ id, title, short, icon: Icon, badge }, index) => <li key={id}><button className="rail-link" type="button" aria-label={`${index + 1}. ${title}`} aria-current={state.screen === id ? 'step' : undefined} onClick={() => dispatch({ type: 'screen', value: id as Screen })}>
          <Icon size={16} aria-hidden="true" /><span><strong className="rail-full">{index + 1}. {title}</strong><strong className="rail-short">{short}</strong><small>{badge}</small></span>
        </button></li>)}</ol>
      </nav>
      <div className="invariant-rail">
        <div className="invariant-title"><Activity size={15} aria-hidden="true" /> Core Invariant Monitor</div>
        <dl>
          <div><dt><ShieldCheck size={13} aria-hidden="true" />Ledger Conservation</dt><dd className="rail-pass"><span className="status-dot" />PASS (Δ ₹0.00)</dd></div>
          <div><dt><Binary size={13} aria-hidden="true" />Calibration Baseline</dt><dd>MAPE {scenario.benchmarks[0][1]} (Calibrated)</dd></div>
          <div><dt><ArrowDownToLine size={13} aria-hidden="true" />Third-Party API Egress</dt><dd>0 Bytes (Self-Hosted)</dd></div>
        </dl>
      </div>
    </aside>
    <main className="workspace" id="workspace">{children}</main>
  </>
}

export function ScreenHeader({ title, step, children, detail }: { title: string; step: number; children: ReactNode; detail?: ReactNode }) {
  return <div className="screen-header">
    <div><p className="screen-index eyebrow"><span>0{step}</span> / 04 <span className="slash" /> Workflow Pipeline</p><h1 id="workspace-title" tabIndex={-1}>{title}</h1><p className="screen-description">{children}</p></div>
    {detail && <div className="screen-detail">{detail}</div>}
  </div>
}
