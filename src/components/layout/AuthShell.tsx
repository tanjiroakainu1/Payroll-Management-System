import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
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
    <div className="page-min relative flex flex-col bg-gradient-to-br from-slate-950 via-indigo-950 to-primary-900">
      <div className="page-decor">
        <div className="absolute inset-0 bg-auth-mesh opacity-60" />
        <div className="mesh-orb mesh-orb-1 absolute -left-32 top-20 h-80 w-80 rounded-full bg-violet-600/20" />
        <div className="mesh-orb mesh-orb-2 absolute -right-24 top-32 h-72 w-72 rounded-full bg-primary-500/20" />
        <div className="mesh-orb mesh-orb-3 absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-pink-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.25),transparent_55%)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-3 py-8 pb-16 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-6 text-center animate-fade-in-up sm:mb-8">
          <Link to="/" className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-semibold text-primary-200 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/10 hover:text-white">
            ← Back to Home
          </Link>
          <div className="mt-4 flex justify-center sm:mt-6">
            <AppLogo companyName={companyName} subtitle={subtitle} light to="/" />
          </div>
          {tagline && <p className="mt-3 text-sm text-slate-400 sm:mt-4">{tagline}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
      <DeveloperCredit variant="floating" />
    </div>
  )
}
