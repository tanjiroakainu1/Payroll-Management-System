import type { LucideIcon } from 'lucide-react'
import { Download } from 'lucide-react'
import Button from './Button'

interface ReportTileProps {
  label: string
  description?: string
  icon?: LucideIcon
  onClick: () => void
}

export default function ReportTile({ label, description, icon: Icon, onClick }: ReportTileProps) {
  return (
    <Button
      variant="secondary"
      onClick={onClick}
      className="card-shine h-auto w-full min-w-0 flex-col items-start gap-1 rounded-xl px-4 py-3.5 text-left shadow-[var(--shadow-soft)] hover:border-primary-200/60 hover:shadow-[var(--shadow-card-hover)] sm:rounded-2xl sm:px-5 sm:py-4"
    >
      <span className="flex w-full items-center justify-between gap-2">
        <span className="font-bold text-slate-900">{label}</span>
        {Icon ? <Icon className="h-4 w-4 shrink-0 text-primary-400" /> : <Download className="h-4 w-4 shrink-0 text-primary-400" />}
      </span>
      {description && <span className="text-xs font-normal text-slate-500">{description}</span>}
    </Button>
  )
}
