import type { ReactNode } from 'react'
import { AlertCircle, CheckCircle2, Info } from 'lucide-react'

interface AlertProps {
  children: ReactNode
  type?: 'success' | 'error' | 'info'
}

const styles = {
  success: 'border-emerald-200/80 bg-gradient-to-r from-emerald-50 to-teal-50/80 text-emerald-800 shadow-sm shadow-emerald-500/5',
  error: 'border-red-200/80 bg-gradient-to-r from-red-50 to-rose-50/80 text-red-800 shadow-sm shadow-red-500/5',
  info: 'border-primary-200/80 bg-gradient-to-r from-primary-50 to-violet-50/80 text-primary-800 shadow-sm shadow-primary-500/5',
}

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
}

export default function Alert({ children, type = 'success' }: AlertProps) {
  const Icon = icons[type]
  return (
    <div className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm font-medium ${styles[type]}`}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0 opacity-80" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
