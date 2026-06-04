interface StatCardProps {
  label: string
  value: string | number
  hint?: string
}

export default function StatCard({ label, value, hint }: StatCardProps) {
  return (
    <div className="card-premium card-gradient-top group min-w-0 rounded-xl border border-slate-200/80 p-4 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-0.5 hover:border-primary-200/60 hover:shadow-[var(--shadow-card-hover)] sm:rounded-2xl sm:p-5">
      <p className="truncate text-[10px] font-bold uppercase tracking-widest text-slate-500 sm:text-xs">{label}</p>
      <p className="stat-value-gradient mt-1.5 truncate text-xl font-extrabold tracking-tight sm:mt-2 sm:text-2xl">{value}</p>
      {hint && <p className="mt-1 truncate text-xs font-medium text-slate-500">{hint}</p>}
    </div>
  )
}
