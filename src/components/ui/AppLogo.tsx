import { Wallet } from 'lucide-react'
import { Link } from 'react-router-dom'

interface AppLogoProps {
  companyName?: string
  subtitle?: string
  light?: boolean
  to?: string
  compact?: boolean
}

export default function AppLogo({
  companyName,
  subtitle = 'Payroll Management System',
  light,
  to = '/',
  compact = false,
}: AppLogoProps) {
  const content = (
    <div className={`flex items-center ${compact ? 'gap-2' : 'gap-2.5 sm:gap-3'}`}>
      <div
        className={`flex shrink-0 items-center justify-center rounded-xl shadow-md transition duration-300 hover:scale-105 ${
          compact ? 'h-8 w-8' : 'h-9 w-9 sm:h-10 sm:w-10'
        } ${
          light
            ? 'bg-white/15 text-white ring-1 ring-white/25 shadow-black/10'
            : 'bg-gradient-to-br from-primary-500 to-violet-600 text-white shadow-primary-500/30'
        }`}
      >
        <Wallet className={compact ? 'h-4 w-4' : 'h-4 w-4 sm:h-5 sm:w-5'} />
      </div>
      <div className="min-w-0 text-left">
        {companyName && (
          <p
            className={`truncate font-bold uppercase tracking-wider ${
              compact ? 'text-[10px]' : 'text-[10px] sm:text-xs'
            } ${light ? 'text-white/70' : 'text-primary-600'}`}
          >
            {companyName}
          </p>
        )}
        <p
          className={`truncate font-extrabold leading-tight ${
            compact ? 'text-xs' : 'text-sm sm:text-base'
          } ${light ? 'text-white' : 'text-slate-900'}`}
        >
          {subtitle}
        </p>
      </div>
    </div>
  )

  if (to) {
    return (
      <Link to={to} className="inline-flex max-w-full transition hover:opacity-95">
        {content}
      </Link>
    )
  }

  return content
}
