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
      className="card-shine group flex w-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:shadow-lg hover:shadow-black/20 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
    >
      <div className="min-w-0 flex-1">
        <span className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow-sm ${badgeClass}`}>
          {roleTitle}
        </span>
        <p className="mt-1.5 truncate text-sm font-bold text-white">{name}</p>
        <p className="truncate text-xs text-slate-400">{email}</p>
      </div>
      <span className="flex shrink-0 items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1.5 text-sm font-bold text-primary-300 transition group-hover:bg-white/10 group-hover:text-white">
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
