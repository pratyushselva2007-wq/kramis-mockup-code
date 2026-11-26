import { useEffect, useRef } from 'react'
import { Workspace } from './components/shell/Workspace'
import { useDemoState } from './demo/useDemoState'
import { WorldCalibration } from './screens/WorldCalibration'
import { CounterfactualLab } from './screens/CounterfactualLab'
import { EmergenceLoopholes } from './screens/EmergenceLoopholes'
import { DecisionAudit } from './screens/DecisionAudit'

const screens = { world: WorldCalibration, lab: CounterfactualLab, emergence: EmergenceLoopholes, audit: DecisionAudit }

export default function App() {
  const demo = useDemoState()
  const { screen, scenario, resetVersion } = demo.state
  const previous = useRef(screen)
  const Screen = screens[screen]

  useEffect(() => {
    if (previous.current !== screen) {
      document.getElementById('workspace-title')?.focus({ preventScroll: true })
      previous.current = screen
    }
    window.scrollTo(0, 0)
  }, [screen, scenario, resetVersion])

  return <Workspace demo={demo}><Screen key={`${screen}-${scenario}-${resetVersion}`} demo={demo} /></Workspace>
}
