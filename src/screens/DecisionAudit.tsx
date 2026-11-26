import { useEffect, useRef, useState } from 'react'
import { Check, ClipboardCheck, Copy, Download, FileCode2, GitBranch, ShieldCheck, TriangleAlert } from 'lucide-react'
import { ScreenHeader } from '../components/shell/Workspace'
import { Badge, Button, DataTable, Panel } from '../components/ui/primitives'
import { scenarios } from '../data/scenarios'
import type { Demo } from '../demo/useDemoState'
import { downloadManifest } from '../lib/manifest'

function AuditManifest({ demo }: { demo: Demo }) {
  const { state } = demo
  const { manifest } = scenarios[state.scenario]
  const [notice, setNotice] = useState<{ text: string; error?: boolean } | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false; window.clearTimeout(timer.current) }
  }, [])
  function notify(text: string, error = false) {
    if (!mounted.current) return
    setNotice({ text, error })
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setNotice(null), 3500)
  }
  async function copySHA() {
    try {
      await navigator.clipboard.writeText(manifest.engine_git_sha ?? '')
      notify('Copied!')
    } catch { notify('Clipboard access denied. Select the engine Git SHA to copy it manually.', true) }
  }
  return <Panel title="Immutable Cryptographic Run Manifest" icon={<FileCode2 size={16} />} detail={<Badge tone="green"><ShieldCheck size={12} /> DPDP Seal</Badge>}>
    <p className="subtle-copy">Simulated audit artifact · zero third-party API egress</p>
    <div className="audit-actions">
      <Button tone="primary" onClick={() => { try { downloadManifest(manifest, state.scenario); notify('Run manifest download started.') } catch { notify('Could not start the download. Try again.', true) } }}><Download size={15} aria-hidden="true" />Download Run Manifest (.json)</Button>
      <Button onClick={copySHA} disabled={!manifest.engine_git_sha}><Copy size={14} aria-hidden="true" />Copy Audit SHA</Button>
    </div>
    <dl className="manifest-code mono">{Object.entries(manifest).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value ?? 'not supplied'}</dd></div>)}</dl>
    <div className="toast-region" role="status" aria-live="polite">{notice && <div className={`toast ${notice.error ? 'toast-error' : ''}`}>{notice.error ? <TriangleAlert size={16} /> : <Check size={16} />}{notice.text}</div>}</div>
  </Panel>
}

export function DecisionAudit({ demo }: { demo: Demo }) {
  const { state } = demo
  const scenario = scenarios[state.scenario]
  const go = state.applied
  const VerdictIcon = go ? ShieldCheck : TriangleAlert
  return <div className="screen-enter" data-enter>
    <ScreenHeader title="Decision & Audit" step={4} detail={<Badge tone="teal">DPDP Seal · Simulated</Badge>}>Review the policy verdict, mandatory field checks, and reproducible run record.</ScreenHeader>
    <section className={`verdict ${go ? 'verdict-go' : ''}`} aria-labelledby="verdict-title">
      <span className="verdict-icon"><VerdictIcon size={24} aria-hidden="true" /></span>
      <div><h2 id="verdict-title">{go ? 'VERDICT: CONDITIONAL GO — Mitigated Policy Preserves Margin & Inclusion' : 'VERDICT: REDESIGN REQUIRED — High-Confidence Second-Order Leakage Detected'}</h2><p>{scenario.verdicts[go ? 1 : 0]}</p></div>
      <Badge tone={go ? 'green' : 'red'}>{go ? 'Branch C · Mitigated' : 'Branch B · Unmitigated'}</Badge>
    </section>
    <Panel title="Counterfactual Decision Comparison" icon={<GitBranch size={16} />} detail={<span className="panel-code mono">PRESET COMPARISON · T=100</span>} className="decision-panel">
      <DataTable className={`decision-table ${go ? 'decision-go' : ''}`} headers={['Decision KPI', <span className="text-a">Branch A · Status Quo</span>, <span className="text-b">Branch B · Unmitigated</span>, <span className="text-c">Branch C · Mitigated</span>]} rows={scenario.rows} />
      <p className="fixture-note decision-note">— Not supplied in the mock data. Slider variations appear in the Lab; this scorecard compares the scenario presets.</p>
    </Panel>
    <div className="workspace-grid audit-grid">
      <Panel title="Mandatory Sim-to-Real Verification" icon={<ClipboardCheck size={16} />} detail={<Badge tone="amber">Before Rollout</Badge>}>
        <div className="field-warning"><TriangleAlert size={16} aria-hidden="true" /><div><h3>Epistemic Warning {state.scenario === 'A' && <span className="mono">· Confidence: 64%</span>}</h3><p>{state.scenario === 'A' ? 'Informal cash-lending reaction among the Rural Ultra-Low-Income decile (<₹12k/mo) lacks longitudinal ground truth.' : 'The simulated response of rigid-shift low-income commuters to a peak surcharge needs field validation before rollout. Scenario B confidence is not supplied.'}</p></div></div>
        <h3 className="eyebrow field-heading">Recommended Micro-Validation Action</h3>
        <div className="field-action"><span className="kpi">150</span><div><strong>User Field Phone Check</strong><p>Conduct targeted calls before statewide or national launch.</p></div></div>
        <div className="field-facts mono"><span>Estimated cost <b>₹35k</b></span><span>Duration <b>4 days</b></span>{state.scenario === 'B' && <span>Reference protocol</span>}</div>
      </Panel>
      <AuditManifest key={state.scenario} demo={demo} />
    </div>
  </div>
}
