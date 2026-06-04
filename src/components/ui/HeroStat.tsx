import type { LucideIcon } from 'lucide-react'

interface HeroStatProps {
  value: string | number
  label: string
  icon?: LucideIcon
  delay?: number
}

export default function HeroStat({ value, label, icon: Icon, delay = 0 }: HeroStatProps) {
  return (
    <div
      className="hero-stat-glass group rounded-2xl border border-white/10 bg-white/5 p-5 ring-1 ring-white/10"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between gap-2">
        {Icon && (
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-primary-300 ring-1 ring-white/15 transition group-hover:bg-white/15">
            <Icon className="h-4 w-4" />
          </span>
        )}
        <p className="ml-auto text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{value}</p>
      </div>
      <p className="mt-2 text-sm font-semibold text-slate-400">{label}</p>
    </div>
  )
}
