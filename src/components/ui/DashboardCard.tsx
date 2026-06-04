import type { LucideIcon } from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

interface DashboardCardProps {
  title: string
  description: string
  icon: LucideIcon
  to: string
  accentClass: string
}

export default function DashboardCard({
  title,
  description,
  icon: Icon,
  to,
  accentClass,
}: DashboardCardProps) {
  return (
    <Link
      to={to}
      className="card-premium card-shine group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200/80 p-4 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-primary-200/70 hover:shadow-[var(--shadow-card-hover)] sm:rounded-2xl sm:p-5"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary-500/5 blur-2xl transition-all duration-500 group-hover:bg-primary-500/10" />
      <div className="relative flex items-start justify-between gap-3">
        <div
          className={`inline-flex h-12 w-12 items-center justify-center rounded-xl shadow-sm transition duration-300 group-hover:scale-110 group-hover:shadow-md ${accentClass}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-300 transition duration-300 group-hover:bg-primary-50 group-hover:text-primary-600">
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
      <h3 className="relative mt-4 font-bold text-slate-900 transition group-hover:text-primary-700">
        {title}
      </h3>
      <p className="relative mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
    </Link>
  )
}
