import type { Archetype, ScenarioId } from './types'

// Visual-only values missing from the pitch spec. Keep them out of the audit KPIs.
export const holdouts: Record<ScenarioId, { actual: number[]; calibrated: number[]; naive: number[] }> = {
  A: {
    actual: [43, 46, 44, 52, 56, 49, 60, 66, 58, 73, 67, 75, 70, 84, 78, 88],
    calibrated: [44, 45, 46, 51, 54, 51, 59, 64, 60, 71, 69, 74, 72, 82, 79, 86],
    naive: [42, 43, 45, 46, 47, 49, 50, 51, 53, 54, 56, 57, 58, 60, 61, 63],
  },
  B: {
    actual: [66, 64, 69, 61, 63, 56, 64, 53, 47, 55, 44, 51, 40, 44, 35, 38],
    calibrated: [65, 65, 67, 62, 62, 58, 62, 53, 49, 53, 46, 49, 42, 43, 37, 39],
    naive: [65, 65, 64, 64, 63, 62, 62, 61, 60, 60, 60, 59, 58, 58, 57, 56],
  },
}

export const posterior = [0, 2, 6, 17, 41, 74, 92, 81, 53, 24, 10, 7, 10, 19, 36, 55, 61, 52, 34, 16, 6, 2, 0]

export const intakeRows: Record<ScenarioId, string[][]> = {
  A: [['NB-001', 'UPI + cash', '0.24'], ['NB-002', 'UPI only', '0.11'], ['NB-003', 'Cash hybrid', '—'], ['NB-004', 'UPI + cash', '0.36']],
  B: [['NB-001', 'Fixed shift', '0.18'], ['NB-002', 'Flexible shift', '0.12'], ['NB-003', 'Cash auto', '—'], ['NB-004', 'Bus commuter', '0.31']],
}

export const adoption: Record<ScenarioId, [number, number, number, number][]> = {
  A: [[0, 5, 5, 5], [30, 35, 35, 35], [34, 38, 54, 45], [75, 60, 86, 78], [100, 70, 100, 91]],
  B: [[0, 10, 10, 10], [30, 28, 28, 28], [42, 37, 22, 40], [70, 49, 24, 60], [100, 60, 27, 76]],
}

export const transitCohorts: Archetype[] = [
  { id: 'K-025', name: 'Flexible-Hour Bus Commuters', count: 1450, x: .42, y: .32, status: 'Routine (Tier 1/2)', tags: 'commuters bus flexible', illustrative: true },
  { id: 'K-063', name: 'Informal Auto-Rickshaw Drivers', count: 940, x: .66, y: .55, status: 'Subsidy uptake watch', tags: 'informal fleet ev', illustrative: true },
  { id: 'K-112', name: 'Rigid-Shift Industrial & Domestic Workers', count: 1680, x: .92, y: .83, status: 'CRIMSON SHOCK (Tier 3)', tags: 'gaming defection cash auto rigid shift', shock: true },
  { id: 'K-128', name: 'Off-Peak Multimodal Riders', count: 760, x: .24, y: .47, status: 'Routine (Tier 1/2)', tags: 'multimodal off peak', illustrative: true },
  { id: 'K-166', name: 'Cash-Auto Transfer Cohort', count: 380, x: .83, y: .72, status: 'CRIMSON SHOCK (Tier 3)', tags: 'harm defection cash auto', shock: true, illustrative: true },
]

export const transitDrivers: [string, number][] = [['Shift-Hour Rigidity', 41], ['Cash-Auto Substitution', 33], ['Fleet Credit Timing', 18], ['Missing BYOD Debt Covariate', 8]]
