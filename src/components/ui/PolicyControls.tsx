import { Range } from './primitives'
import type { Demo } from '../../demo/useDemoState'

const rupees = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

export function PolicyControls({ demo, compact = false, showMitigation = false, inline = false }: { demo: Demo; compact?: boolean; showMitigation?: boolean; inline?: boolean }) {
  const { state, dispatch } = demo
  const transit = state.scenario === 'B'
  return <div className={`policy-fields ${compact ? 'policy-compact' : ''} ${inline ? 'policy-inline' : ''}`}>
    <Range className={transit && !showMitigation ? 'range-wide' : undefined} label={transit ? 'Branch B: Peak Bus Surcharge' : 'Branch B: Instant Cashback Rate'} value={state.policy.intervention} min={transit ? 0 : .5} max={transit ? 30 : 6} step={transit ? 1 : .1} text={transit ? `+₹${state.policy.intervention}` : `${state.policy.intervention.toFixed(1)}%`} onChange={value => dispatch({ type: 'policy', key: 'intervention', value })} />
    {!transit && <Range label="Credit Line" value={state.policy.creditLine} min={2000} max={25000} step={500} text={`₹${rupees.format(state.policy.creditLine)}`} description="Editable mock input; no separate trajectory is supplied for this parameter." onChange={value => dispatch({ type: 'policy', key: 'creditLine', value })} />}
    {(!compact || showMitigation) && (transit
      ? <Range label="Driver Credit" value={state.policy.credit} min={5000} max={35000} step={500} text={`₹${rupees.format(state.policy.credit)}`} onChange={value => dispatch({ type: 'policy', key: 'credit', value })} />
      : <>
        <Range label="Cashback Cap" value={state.policy.cap} min={200} max={600} step={20} text={`₹${state.policy.cap}/wk`} onChange={value => dispatch({ type: 'policy', key: 'cap', value })} />
        <Range label="Cooldown Window" value={state.policy.cooldown} min={0} max={7} text={`${state.policy.cooldown} days`} onChange={value => dispatch({ type: 'policy', key: 'cooldown', value })} />
      </>)}
  </div>
}
