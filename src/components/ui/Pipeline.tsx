import { Check, Circle, CircleDot } from 'lucide-react'

export function Pipeline({ stages, current, done = false, progress = 0, label, announcement, compact = false }: { stages: string[]; current: number; done?: boolean; progress?: number; label: string; announcement?: string; compact?: boolean }) {
  return <div className={`pipeline ${compact ? 'pipeline-compact' : ''}`}>
    <div className="sr-only" role="status">{done ? `${label} complete` : current < 0 ? `${label} ready` : `[${current + 1}/${stages.length}] ${announcement ?? stages[current]}`}</div>
    <ol aria-label={label}>{stages.map((stage, i) => {
      const complete = done || i < current
      const active = i === current && !done
      const Icon = complete ? Check : active ? CircleDot : Circle
      return <li className={complete ? 'stage-complete' : active ? 'stage-current' : ''} key={i} aria-current={active ? 'step' : undefined}>
        {compact ? <><span className="stage-number mono" aria-hidden="true">{complete ? <Check size={12} /> : i + 1}</span><span>{stage}</span></> : <><Icon size={13} aria-hidden="true" />{stage}</>}
      </li>
    })}</ol>
    <div className="pipeline-track" aria-hidden="true"><span style={{ width: `${(done ? 1 : progress) * 100}%` }} /></div>
  </div>
}
