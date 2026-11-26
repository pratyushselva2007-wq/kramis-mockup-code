export type ScenarioId = 'A' | 'B'
export type Screen = 'world' | 'lab' | 'emergence' | 'audit'
export type Metric = 'primary' | 'adoption' | 'harm'
export type Point = [x: number, y: number]
export type Checkpoint = [tick: number, a: number, b: number, low: number, high: number, c: number, harm: number, event: string]

export interface Archetype {
  id: string
  name: string
  count: number
  x: number
  y: number
  status: string
  shock?: boolean
  parity?: string
  tags: string
  illustrative?: boolean
}

export interface Manifest {
  run_id: string
  engine_git_sha: string | null
  sglang_model_weights_sha: string | null
  ipf_data_hash: string | null
  world_seed: number | null
  third_party_api_egress: string
}

export interface Scenario {
  label: string
  context: string
  cost: string
  usd: string
  wall: string
  sampleFilename: string
  posteriorModes: readonly [{ label: string; mass: number }, { label: string; mass: number }]
  benchmarks: string[][]
  marginals: string[][]
  shock: number
  shockId: string
  shockCopy: string
  blocked: string
  primary: string
  adoption: string
  harm: string
  checkpoints: Checkpoint[]
  archetypes: Archetype[]
  trace: object
  drivers: [string, number][]
  verdicts: [string, string]
  rows: string[][]
  manifest: Manifest
}
