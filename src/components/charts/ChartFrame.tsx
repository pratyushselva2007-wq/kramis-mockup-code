import { useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

type Frame = { width: number; height: number; left: number; right: number; top: number; bottom: number }
type Inspection = { lastStep: number; initialStep?: number; lines: (step: number) => string[] }

export function PlotTooltip({ x, y, width, lines }: { x: number; y: number; width: number; lines: string[] }) {
  const boxWidth = Math.min(width - 8, Math.ceil(Math.max(...lines.map(text => text.length)) * 7 + 20))
  const left = Math.max(4, x + boxWidth + 12 < width ? x + 9 : x - boxWidth - 9)
  return <g className="plot-tooltip" transform={`translate(${left},${Math.max(4, y)})`} aria-hidden="true">
    <rect width={boxWidth} height={lines.length * 16 + 12} rx={8} />
    {lines.map((text, i) => <text key={i} x={10} y={17 + i * 16}>{text}</text>)}
  </g>
}

export function PlotFade({ id, color }: { id: string; color: string }) {
  return <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
    <stop offset="0%" stopColor={color} stopOpacity={.12} />
    <stop offset="100%" stopColor={color} stopOpacity={0} />
  </linearGradient>
}

export function ChartFrame({ height, label, children, className = '', inset = 43, interactive = false, inspect }: { height: number; label: string; children: (frame: Frame) => ReactNode; className?: string; inset?: number; interactive?: boolean; inspect?: Inspection }) {
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 500, height })
  const [pointer, setPointer] = useState<number | null>(null)
  const [keyboard, setKeyboard] = useState<number | null>(null)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const measure = () => {
      const width = Math.max(240, element.clientWidth)
      const height = element.clientHeight
      setSize(prev => prev.width === width && prev.height === height ? prev : { width, height })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  const frame = { ...size, left: inset, right: size.width - 17, top: 16, bottom: size.height - 29 }
  const initial = inspect?.initialStep ?? 0
  const bound = (step: number) => Math.max(0, Math.min(inspect?.lastStep ?? 0, step))
  const step = pointer ?? keyboard
  const plotX = step === null ? null : frame.left + (frame.right - frame.left) * bound(step) / (inspect?.lastStep || 1)
  return <div ref={ref} className={`chart-frame ${className}`} style={{ '--chart-height': `${height}px` } as React.CSSProperties}
    tabIndex={inspect ? 0 : undefined} role={inspect ? 'group' : undefined} aria-label={inspect ? `${label} Use arrow keys to inspect.` : undefined}
    onFocus={inspect ? e => { if (e.target === e.currentTarget && e.currentTarget.matches(':focus-visible')) setKeyboard(initial) } : undefined}
    onBlur={inspect ? () => setKeyboard(null) : undefined}
    onKeyDown={inspect ? e => {
      const current = bound(keyboard ?? initial)
      const next = e.key === 'ArrowLeft' ? current - 1 : e.key === 'ArrowRight' ? current + 1 : e.key === 'Home' ? 0 : e.key === 'End' ? inspect.lastStep : null
      if (next !== null) { e.preventDefault(); setPointer(null); setKeyboard(bound(next)) }
    } : undefined}
    onPointerMove={inspect ? e => {
      if (e.pointerType === 'touch') return
      const rect = e.currentTarget.getBoundingClientRect()
      const x = (e.clientX - rect.left) * size.width / rect.width
      const y = (e.clientY - rect.top) * size.height / rect.height
      setPointer(y < frame.top || y > frame.bottom || x < frame.left - 5 || x > frame.right + 5 ? null : bound(Math.round((x - frame.left) * inspect.lastStep / (frame.right - frame.left))))
    } : undefined}
    onPointerLeave={inspect ? () => setPointer(null) : undefined}>
    <svg viewBox={`0 0 ${size.width} ${size.height}`} width={size.width} height={size.height} role={interactive ? 'group' : 'img'} aria-label={label} aria-hidden={inspect ? true : undefined}>
      {children(frame)}
      {inspect && step !== null && plotX !== null && <>
        <line className="plot-guide" x1={plotX} x2={plotX} y1={frame.top} y2={frame.bottom} />
        <PlotTooltip x={plotX} y={frame.top + 8} width={size.width} lines={inspect.lines(bound(step))} />
      </>}
    </svg>
    {inspect && <span className="sr-only" aria-live="polite">{keyboard === null ? '' : inspect.lines(bound(keyboard)).join('. ')}</span>}
  </div>
}

export function CartesianGrid({ yTicks, xTicks, x, y, left, right, bottom, formatX = String, formatY = String }: { yTicks: number[]; xTicks: number[]; x: (n: number) => number; y: (n: number) => number; left: number; right: number; bottom: number; formatX?: (n: number) => string; formatY?: (n: number) => string }) {
  return <g aria-hidden="true">
    {yTicks.map(value => <g key={value}>
      <line x1={left} x2={right} y1={y(value)} y2={y(value)} className={value === 0 ? 'chart-axis' : 'chart-grid'} />
      <text x={left - 8} y={y(value) + 4} textAnchor="end" className="axis-label">{formatY(value)}</text>
    </g>)}
    {xTicks.map((value, i) => <g key={value}>
      <text x={x(value)} y={bottom + 18} textAnchor={i === 0 ? 'start' : i === xTicks.length - 1 ? 'end' : 'middle'} className="axis-label">{formatX(value)}</text>
    </g>)}
  </g>
}

export function Legend({ items }: { items: { label: string; color: string; dashed?: boolean; point?: boolean }[] }) {
  return <ul className="chart-legend" aria-label="Chart legend">{items.map(item => <li key={item.label}>
    <span aria-hidden="true" className={item.point ? 'legend-point' : 'legend-line'} style={{ color: item.color, borderTopStyle: item.dashed ? 'dashed' : 'solid' }} />{item.label}
  </li>)}</ul>
}
