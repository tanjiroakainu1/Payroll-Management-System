import { ArrowRight } from 'lucide-react'

interface QuickAccessTileProps {
  roleTitle: string
  badgeClass: string
  name: string
  email: string
  disabled?: boolean
  onClick: () => void
}

export default function QuickAccessTile({
  roleTitle,
  badgeClass,
  name,
  email,
  disabled,
  onClick,
}: QuickAccessTileProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="card-shine group flex w-full items-center justify-between gap-4 rounded-xl border border-emerald-400/15 bg-white/[0.04] px-4 py-3.5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/35 hover:bg-emerald-500/10 hover:shadow-lg hover:shadow-emerald-900/20 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
    >
      <div className="min-w-0 flex-1">
        <span className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow-sm ${badgeClass}`}>
          {roleTitle}
        </span>
        <p className="mt-1.5 truncate text-sm font-bold text-white">{name}</p>
        <p className="truncate text-xs text-emerald-100/60">{email}</p>
      </div>
      <span className="flex shrink-0 items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1.5 text-sm font-bold text-emerald-200 transition group-hover:bg-emerald-500/25 group-hover:text-white">
        {disabled ? '—' : (
          <>
            Enter
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </>
        )}
      </span>
    </button>
  )
}
