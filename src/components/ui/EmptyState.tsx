import type { ReactNode } from 'react'
import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  message: string
  icon?: ReactNode
  className?: string
}

export default function EmptyState({ message, icon, className = '' }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center py-14 text-center ${className}`}>
      <div className="empty-icon-pulse mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-primary-50 text-slate-400 ring-1 ring-slate-200/80 shadow-sm">
        {icon ?? <Inbox className="h-6 w-6" />}
      </div>
      <p className="max-w-xs text-sm font-medium text-slate-500">{message}</p>
    </div>
  )
}

export function TableEmptyRow({ colSpan, message }: { colSpan: number; message: string }) {
  return (
    <tr>
      <td colSpan={colSpan} className="!border-b-0 !py-0">
        <EmptyState message={message} />
      </td>
    </tr>
  )
}
