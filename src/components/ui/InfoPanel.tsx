import type { ReactNode } from 'react'
import Card from './Card'

interface InfoPanelProps {
  children: ReactNode
  title?: string
  className?: string
}

export default function InfoPanel({ children, title, className = '' }: InfoPanelProps) {
  return (
    <Card padding="md" variant="muted" className={`border-primary-100/80 bg-gradient-to-br from-slate-50 to-primary-50/30 ${className}`}>
      {title && <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary-600">{title}</p>}
      <div className="text-sm leading-relaxed text-slate-700">{children}</div>
    </Card>
  )
}
