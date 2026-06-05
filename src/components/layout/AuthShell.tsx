import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import DeveloperCredit from '../ui/DeveloperCredit'
import AppLogo from '../ui/AppLogo'

interface AuthShellProps {
  companyName: string
  subtitle?: string
  tagline?: string
  children: ReactNode
}

export default function AuthShell({ companyName, subtitle, tagline, children }: AuthShellProps) {
  return (
    <div className="auth-shell-bg page-min relative flex flex-col">
      <div className="page-decor">
        <div className="absolute inset-0 bg-auth-mesh opacity-70" />
        <div className="mesh-orb mesh-orb-1 absolute -left-32 top-20 h-80 w-80 rounded-full bg-primary-500/25" />
        <div className="mesh-orb mesh-orb-2 absolute -right-24 top-32 h-72 w-72 rounded-full bg-accent-500/25" />
        <div className="mesh-orb mesh-orb-3 absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-primary-400/15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.28),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.2),transparent_50%)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-3 py-8 pb-16 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-6 text-center animate-fade-in-up sm:mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-1.5 text-sm font-semibold text-emerald-200 backdrop-blur-sm transition hover:border-emerald-400/35 hover:bg-emerald-500/20 hover:text-white"
          >
            ← Back to Home
          </Link>
          <div className="mt-4 flex justify-center sm:mt-6">
            <AppLogo companyName={companyName} subtitle={subtitle} light to="/" />
          </div>
          {tagline && (
            <p className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-300 sm:mt-4">
              <Sparkles className="h-3.5 w-3.5 text-accent-400" />
              {tagline}
            </p>
          )}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
      <DeveloperCredit variant="floating" />
    </div>
  )
}
