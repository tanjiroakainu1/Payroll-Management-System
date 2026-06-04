import type { ApprovalStatus, EntityStatus, PayrollRunStatus } from '../../types/entities'

const statusStyles: Record<string, string> = {
  active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/25 shadow-sm shadow-emerald-500/5',
  inactive: 'bg-slate-100 text-slate-600 ring-slate-500/15',
  'on-leave': 'bg-sky-50 text-sky-700 ring-sky-600/25 shadow-sm shadow-sky-500/5',
  terminated: 'bg-red-50 text-red-700 ring-red-600/25 shadow-sm shadow-red-500/5',
  pending: 'bg-amber-50 text-amber-700 ring-amber-600/25 shadow-sm shadow-amber-500/5',
  approved: 'bg-emerald-50 text-emerald-700 ring-emerald-600/25 shadow-sm shadow-emerald-500/5',
  rejected: 'bg-red-50 text-red-700 ring-red-600/25 shadow-sm shadow-red-500/5',
  draft: 'bg-slate-100 text-slate-600 ring-slate-500/15',
  pending_approval: 'bg-amber-50 text-amber-700 ring-amber-600/25 shadow-sm shadow-amber-500/5',
  processed: 'bg-emerald-50 text-emerald-700 ring-emerald-600/25 shadow-sm shadow-emerald-500/5',
  generated: 'bg-emerald-50 text-emerald-700 ring-emerald-600/25 shadow-sm shadow-emerald-500/5',
  sent: 'bg-sky-50 text-sky-700 ring-sky-600/25 shadow-sm shadow-sky-500/5',
  present: 'bg-emerald-50 text-emerald-700 ring-emerald-600/25 shadow-sm shadow-emerald-500/5',
  absent: 'bg-red-50 text-red-700 ring-red-600/25 shadow-sm shadow-red-500/5',
  late: 'bg-amber-50 text-amber-700 ring-amber-600/25 shadow-sm shadow-amber-500/5',
}

interface StatusBadgeProps {
  status: EntityStatus | ApprovalStatus | PayrollRunStatus | string
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const label = status.replace(/_/g, ' ')
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ring-1 ring-inset ${statusStyles[status] ?? 'bg-slate-100 text-slate-600 ring-slate-500/15'}`}
    >
      {label}
    </span>
  )
}
