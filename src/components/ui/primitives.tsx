import { useId, useRef } from 'react'
import type { ButtonHTMLAttributes, KeyboardEvent, ReactNode } from 'react'

export function Button({ tone = 'secondary', className = '', type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'primary' | 'secondary' | 'danger' | 'ghost' }) {
  return <button {...props} type={type} className={`button button-${tone} ${className}`} />
}

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'blue' | 'green' | 'red' | 'teal' | 'amber' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

export function Panel({ title, detail, children, className = '', icon }: { title: string; detail?: ReactNode; children: ReactNode; className?: string; icon?: ReactNode }) {
  const id = useId()
  return <section className={`panel ${className}`} aria-labelledby={id}>
    <div className="panel-head"><h2 id={id}>{icon}{title}</h2>{detail && <div className="panel-detail">{detail}</div>}</div>
    {children}
  </section>
}

export function Tabs<T extends string>({ label, panelId, options, value, onChange, className = '' }: { label: string; panelId: string; options: { id: T; label: string }[]; value: T; onChange: (value: T) => void; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  function move(event: KeyboardEvent, index: number) {
    const target = event.key === 'ArrowRight' ? (index + 1) % options.length : event.key === 'ArrowLeft' ? (index + options.length - 1) % options.length : event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1 : -1
    if (target < 0) return
    event.preventDefault()
    onChange(options[target].id)
    ref.current?.querySelectorAll('button')[target]?.focus()
  }
  return <div ref={ref} className={`tabs ${className}`} role="tablist" aria-label={label}>
    {options.map((option, index) => <button type="button" role="tab" id={`${panelId}-${option.id}`} aria-controls={value === option.id ? panelId : undefined} aria-selected={value === option.id} tabIndex={value === option.id ? 0 : -1} key={option.id} onKeyDown={e => move(e, index)} onClick={() => onChange(option.id)}>{option.label}</button>)}
  </div>
}

export function Range({ label, text, value, min, max, step = 1, onChange, disabled, className = '', description }: { label: string; text: string; value: number; min: number; max: number; step?: number; onChange: (value: number) => void; disabled?: boolean; className?: string; description?: string }) {
  const id = useId()
  return <div className={`range-field ${className}`}>
    <div className="range-head"><label htmlFor={id}>{label}</label><output className="mono readout" htmlFor={id} aria-live="off">{text}</output></div>
    <input id={id} style={{ '--range-fill': `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} type="range" min={min} max={max} step={step} value={value} aria-valuetext={text} aria-describedby={description ? `${id}-description` : undefined} disabled={disabled} onChange={e => onChange(e.target.valueAsNumber)} />
    {description && <span id={`${id}-description`} className="sr-only">{description}</span>}
  </div>
}

export function DataTable({ headers, rows, className = '' }: { headers: ReactNode[]; rows: ReactNode[][]; className?: string }) {
  return <div className="table-frame"><table className={`data-table ${className}`}>
    <thead><tr>{headers.map((header, index) => <th key={index} scope="col">{header}</th>)}</tr></thead>
    <tbody>{rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => cellIndex === 0 ? <th key={cellIndex} scope="row">{cell}</th> : <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody>
  </table></div>
}
