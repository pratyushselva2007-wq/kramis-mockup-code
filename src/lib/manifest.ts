import type { Manifest, ScenarioId } from '../data/types'

export function downloadManifest(manifest: Manifest, scenario: ScenarioId) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(manifest, null, 2) + '\n'], { type: 'application/json' }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `simkernel_manifest_scn${scenario}.json`
  document.body.append(anchor)
  try { anchor.click() } finally { anchor.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000) }
}
