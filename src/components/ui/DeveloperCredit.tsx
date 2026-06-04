import { Code2, Sparkles } from 'lucide-react'
import { developer } from '../../config/developer'

type Variant = 'footer' | 'compact' | 'floating' | 'sidebar' | 'inline'

interface DeveloperCreditProps {
  variant?: Variant
  className?: string
}

export default function DeveloperCredit({ variant = 'footer', className = '' }: DeveloperCreditProps) {
  if (variant === 'floating') {
    return (
      <div className={`pointer-events-none fixed bottom-3 left-1/2 z-20 w-[calc(100%-1.5rem)] max-w-sm -translate-x-1/2 safe-bottom sm:bottom-4 sm:w-auto sm:max-w-none ${className}`}>
        <div className="pointer-events-auto dev-shimmer mx-auto flex items-center gap-2 rounded-full border border-white/15 bg-slate-900/90 px-3 py-2 shadow-lg backdrop-blur-xl ring-1 ring-white/10 sm:gap-2.5 sm:px-4">
          <span className="dev-avatar flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-black text-white sm:h-7 sm:w-7 sm:text-[10px]">
            {developer.initials}
          </span>
          <div className="min-w-0 flex-1 text-left sm:flex-none">
            <p className="text-[9px] font-bold uppercase tracking-widest text-primary-300 sm:text-[10px]">Developer</p>
            <p className="dev-name-gradient truncate text-xs font-bold leading-tight sm:text-sm">{developer.name}</p>
          </div>
          <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-amber-400 dev-sparkle sm:block" />
        </div>
      </div>
    )
  }

  if (variant === 'sidebar') {
    return (
      <div className={`dev-sidebar-card header-chip mx-2 rounded-xl p-3 ${className}`}>
        <div className="flex items-center gap-2.5">
          <span className="dev-avatar flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-black text-white shadow-sm">
            {developer.initials}
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{developer.role}</p>
            <p className="truncate text-xs font-bold text-slate-800">{developer.name}</p>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'compact') {
    return (
      <div className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-2 text-center text-xs text-slate-500 ${className}`}>
        <Code2 className="h-3.5 w-3.5 shrink-0 text-primary-500" />
        <span>
          Built by{' '}
          <span className="dev-name-gradient font-bold">{developer.name}</span>
        </span>
      </div>
    )
  }

  if (variant === 'inline') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-sm ${className}`}>
        <Sparkles className="h-3.5 w-3.5 text-primary-500" />
        <span className="text-slate-500">{developer.role}:</span>
        <span className="dev-name-gradient font-bold">{developer.name}</span>
      </span>
    )
  }

  // footer (default)
  return (
    <footer className={`glass-header border-t border-[var(--color-header-border)] ${className}`}>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:flex-row sm:px-6 sm:py-8 sm:text-left lg:px-8">
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <span className="dev-avatar flex h-10 w-10 items-center justify-center rounded-xl text-sm font-black text-white shadow-sm">
            {developer.initials}
          </span>
          <div>
            <p className="text-sm font-bold text-slate-900">
              Payroll Management System
            </p>
            <p className="text-xs text-slate-500">
              © {developer.year} · Designed & developed by{' '}
              <span className="dev-name-gradient font-semibold">{developer.name}</span>
            </p>
          </div>
        </div>
        <div className="flex max-w-xs items-center justify-center gap-2 text-xs text-slate-400 sm:max-w-none sm:justify-end">
          <Sparkles className="h-3.5 w-3.5 text-primary-400" />
          <span>{developer.tagline}</span>
        </div>
      </div>
    </footer>
  )
}
