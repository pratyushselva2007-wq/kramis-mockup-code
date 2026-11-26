import { transitCohorts, transitDrivers } from './illustrative'
import type { Scenario, ScenarioId } from './types'

export const router = [
  { label: 'Vectorized Tensor Math', share: 94.8, count: '948,000 ticks', cost: '₹1.20', time: '8.2s', color: 'var(--accent-cobalt)' },
  { label: 'Distilled Behavioral Surrogate', share: 4.7, count: '47,000 ticks', cost: '₹3.80', time: '3.1s', color: 'var(--tier-slate)' },
  { label: 'Surprise-Gated SGLang (XGrammar)', share: 0.5, count: '5,000 archetype calls', cost: '₹107.00', time: '11m 28s', color: 'var(--accent-teal)' },
]

export const scenarios: Record<ScenarioId, Scenario> = {
  A: {
    label: 'Fintech UPI Credit & Cashback', context: 'Zero-fee ₹10k instant credit line · 3% merchant cashback · 10,000 Tier-2/Tier-3 users',
    cost: '₹112', usd: '$1.35', wall: '11m 40s',
    sampleFilename: 'nbfc_credit_q3.parquet',
    posteriorModes: [{ label: 'Genuine Liquidity Need', mass: 62 }, { label: 'Opportunistic Promo Gaming', mass: 38 }],
    benchmarks: [
      ['SimKernel Hybrid (GradABM + NPE)', '4.2%', '11 min 40 sec', '₹112 ($1.35)', 'Exact (Δ ₹0.000)'],
      ['Naive LLM Agent Swarm', '21.8%', '28 hrs 15 min', '₹22,500 ($270.00)', 'Fails (+₹1.4 Cr drift)'],
      ['Static Regression (OLS)', '16.4%', '2 sec', '₹0.50', 'N/A (No agent ledger)'],
    ],
    marginals: [['UPI + Cash Hybrid Usage', 'Payment mix'], ['WhatsApp Peer Cluster Density', 'Social graph'], ['Informal Credit Access', 'Liquidity segment'], ['Sub-Cohort Count', '10,000 Nodes']],
    shock: 34, shockId: 'K-047',
    shockCopy: 'Tier-3 SGLang Escalation triggered across 2 semi-urban peer clusters: Circular self-merchant cashback farming detected (+11.4% parasitic volume).',
    blocked: '86% Arbitrage Blocked', primary: 'Cumulative Net Margin (₹ Cr)', adoption: 'Genuine Merchant Adoption (%)', harm: 'Gaming Leakage (%)',
    checkpoints: [
      [0, 0, 0, 0, 0, 0, .4, 'Baseline IPF Population Init'],
      [15, 1.10, 1.10, 1.02, 1.18, 1.10, .5, 'Pre-fork shared historical trend'],
      [30, 2.25, 2.25, 2.08, 2.42, 2.25, .6, 'CoW Fork Point (T=30)'],
      [34, 2.58, 2.94, 2.65, 3.22, 2.72, 4.8, 'WhatsApp Peer Circular-Promo Surge'],
      [50, 3.85, 1.92, .95, 2.74, 4.45, 9.2, 'Self-merchant collusion cascades across Tier-2 towns'],
      [75, 5.60, -.85, -2.4, .55, 6.85, 11.4, 'Unmitigated cashback burn flips cumulative margin negative'],
      [100, 7.40, -2.60, -4.82, -.70, 9.55, 12.1, 'Net Gap: −₹4.82 Cr downside vs. +₹9.55 Cr mitigated'],
    ],
    archetypes: [
      { id: 'K-012', name: 'Salaried Metro UPI Regulars', count: 1840, x: .32, y: .24, status: 'Routine (Tier 1/2)', parity: '96.1%', tags: 'metro salaried upi' },
      { id: 'K-047', name: 'Tier-2 Semi-Urban Youth Peer Ring', count: 640, x: .89, y: .91, status: 'CRIMSON SHOCK (Tier 3)', parity: '93.4%', tags: 'cashback gaming defection whatsapp peer', shock: true },
      { id: 'K-088', name: 'Kirana Micro-Merchants Cash-Hybrid', count: 1420, x: .64, y: .58, status: 'Moderate Arbitrage Risk', parity: '94.2%', tags: 'kirana merchant cash' },
      { id: 'K-103', name: 'Informal Credit-Constrained Gig Workers', count: 1190, x: .81, y: .47, status: 'High Liquidity Churn', parity: '91.8%', tags: 'gig informal credit' },
      { id: 'K-149', name: 'Collusive Shell-QR Micro-Brokers', count: 310, x: .94, y: .86, status: 'CRIMSON SHOCK (Tier 3)', parity: '92.7%', tags: 'brokers shell qr gaming defection', shock: true },
    ],
    trace: {
      run_id: 'sim_in_upi_20261126_094', tick: 34, archetype_id: 'K-047',
      escalation_trigger: 'KL_SURPRISE_0.41 > 0.25', schema_enforced: 'xgrammar_v1_bounded_delta',
      bounded_parameter_deltas: { promo_gaming_propensity_delta: 0.28, peer_referral_contagion_delta: 0.30, repayment_trust_decay_delta: -0.11 },
      clamp_bounds: [-0.30, 0.30], arithmetic_mutation_permitted: false, distilled_surrogate_kl_drift: 0.062,
      qualitative_summary: 'Agents observe low KYC friction on newly onboarded small-ticket QR codes and coordinate split-ticket circular cashback loops via peer messaging.',
    },
    drivers: [['WhatsApp Peer Ring Density', 41], ['Merchant Collusion Threshold', 33], ['Informal Liquidity Buffer', 18], ['Missing BYOD Debt Covariate', 8]],
    verdicts: ['Projected ₹4.82 Cr annualized promo exploitation turns unit economics negative by Tick 75; apply Branch C Velocity Cap before pilot rollout.', 'Velocity cap reduces arbitrage leakage by 86% while retaining 91% genuine merchant adoption.'],
    rows: [['Cumulative Net Margin (p50)', '₹7.40 Cr', '−₹2.60 Cr', '+₹9.55 Cr'], ['90% Worst-Case Downside (p10)', '—', '−₹4.82 Cr', '—'], ['Projected Leakage at T=100', '—', '12.1%', '86% reduction'], ['Net Margin vs. Status Quo', 'Reference', '−₹10.00 Cr', '+₹2.15 Cr']],
    manifest: { run_id: 'sim_in_upi_20261126_094', engine_git_sha: '9f4e2a1c', sglang_model_weights_sha: 'qwen3-32b-q4_k_m-8c11', ipf_data_hash: 'ind_upi_v2_7a3d', world_seed: 42091847, third_party_api_egress: '0_BYTES (DPDP_COMPLIANT)' },
  },
  B: {
    label: 'Municipal Transit & EV Subsidy', context: '+₹15 peak bus surcharge · ₹15,000 EV auto-rickshaw fleet credits · 10,000 commuters & informal drivers',
    cost: '₹118', usd: '$1.42', wall: '12m 10s',
    sampleFilename: 'urban_commuter_q3.parquet',
    posteriorModes: [{ label: 'Genuine Schedule Constraint', mass: 64 }, { label: 'Opportunistic Cash-Auto Switching', mass: 36 }],
    benchmarks: [
      ['SimKernel Hybrid (GradABM + NPE)', '5.1%', '12 min 10 sec', '₹118 ($1.42)', 'Exact (Δ ₹0.000)'],
      ['Naive LLM Agent Swarm', '24.2%', '29 hrs 10 min', '₹23,100 ($277.00)', 'Fails (+₹0.8 Cr subsidy drift)'],
      ['Static Regression (OLS)', '18.7%', '2 sec', '₹0.50', 'N/A (No agent ledger)'],
    ],
    marginals: [['Peak Bus & Cash-Auto Usage', 'Transport mix'], ['Rigid Shift-Hour Cohorts', 'Commute constraints'], ['Informal EV Fleet Credit Access', 'Driver eligibility'], ['Sub-Cohort Count', '10,000 Nodes']],
    shock: 42, shockId: 'K-112',
    shockCopy: 'Tier-3 SGLang Escalation: Rigid-shift low-income commuters switched to cash autos; shift-worker defection reached 18.4% at T=42.',
    blocked: 'Targeted Pass Preserves Peak Relief', primary: 'Peak Congestion Reduction Index', adoption: 'Transit & EV Uptake Index', harm: 'Shift-Worker Defection (%)',
    checkpoints: [
      [0, 0, 0, 0, 0, 0, 2.1, 'Commuter & Fleet Init'],
      [30, 1.2, 1.2, .8, 1.6, 1.2, 2.2, 'CoW Fork Point (T=30)'],
      [42, 1.5, -3.8, -5.9, -1.7, 4.6, 18.4, 'Rigid Shift-Hour Backlash to Cash Autos'],
      [70, 2.1, -7.4, -10.2, -4.5, 11.8, 24.6, 'Unregulated 3-wheeler deadheading worsens bottlenecks'],
      [100, 2.8, -9.1, -12.6, -5.8, 16.4, 26.1, 'Mitigated Branch C achieves +16.4 congestion drop cleanly'],
    ],
    archetypes: transitCohorts,
    trace: { run_id: 'simkernel_demo_scnB', tick: 42, archetype_id: 'K-112', schema_enforced: 'xgrammar_v1_bounded_delta', bounded_parameter_deltas: { unregulated_cash_auto_shift_delta: .29, ev_subsidy_capture_lag: .18 }, clamp_bounds: [-.30, .30], arithmetic_mutation_permitted: false },
    drivers: transitDrivers,
    verdicts: ['Unmitigated peak surcharge pushes rigid-schedule low-income commuters onto cash autos, increasing congestion by 9.1%.', 'The targeted digital shift-pass and staggered EV credit unlock +16.4% peak relief with ₹3.1 Cr in annual fuel and subsidy efficiency gains.'],
    rows: [['Peak Congestion Reduction (p50)', '+2.8', '−9.1', '+16.4'], ['90% Worst-Case Downside (p10)', '—', '−12.6', '—'], ['Shift-Worker Defection at T=100', '—', '26.1%', '—'], ['Annual Fuel / Subsidy Efficiency Gain', 'Reference', '—', '+₹3.1 Cr']],
    manifest: { run_id: 'simkernel_demo_scnB', engine_git_sha: '9f4e2a1c', sglang_model_weights_sha: 'qwen3-32b-q4_k_m-8c11', ipf_data_hash: null, world_seed: null, third_party_api_egress: '0_BYTES (DPDP_COMPLIANT)' },
  },
}
