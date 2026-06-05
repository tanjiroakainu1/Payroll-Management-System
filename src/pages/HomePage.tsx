import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Layers,
  LayoutDashboard,
  Rocket,
  Shield,
  Users,
  Wallet,
  Zap,
} from 'lucide-react'
import { developer } from '../config/developer'
import { roles } from '../config/roles'
import { roleGuides, systemFlow, systemModules } from '../config/systemGuide'
import { useData } from '../context/DataContext'
import HomeSectionHeader from '../components/home/HomeSectionHeader'
import AppFooter from '../components/layout/AppFooter'
import AppLogo from '../components/ui/AppLogo'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import HeroStat from '../components/ui/HeroStat'
import type { RoleId } from '../types'

const heroFeatures = [
  { icon: Shield, label: 'Role-based security' },
  { icon: Zap, label: 'Instant demo access' },
  { icon: Layers, label: 'Unified payroll data' },
]

const roleAccentRing: Record<RoleId, string> = {
  'super-admin': 'ring-primary-400/60',
  'hr-manager': 'ring-emerald-400/60',
  'payroll-officer': 'ring-blue-400/60',
  'department-manager': 'ring-amber-400/60',
  employee: 'ring-slate-400/60',
}

const roleDotClass: Record<RoleId, string> = {
  'super-admin': 'bg-primary-500',
  'hr-manager': 'bg-emerald-500',
  'payroll-officer': 'bg-blue-500',
  'department-manager': 'bg-amber-500',
  employee: 'bg-slate-500',
}

export default function HomePage() {
  const { data } = useData()
  const [activeRole, setActiveRole] = useState<RoleId>('super-admin')

  const guide = roleGuides.find((g) => g.roleId === activeRole)
  const activeRoleConfig = roles.find((r) => r.id === activeRole)
  const activeCount = data.users.filter((u) => u.status === 'active').length

  return (
    <div className="page-min overflow-x-hidden bg-app-mesh">
      <header className="glass-header safe-top sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:gap-4 sm:px-6 sm:py-3.5 lg:px-8">
          <div className="min-w-0 flex-1">
            <AppLogo companyName={data.company.name} compact />
          </div>
          <nav className="hidden items-center gap-1 md:flex">
            <a
              href="#how-it-works"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-primary-100/60 hover:text-primary-800"
            >
              How it works
            </a>
          </nav>
          <div className="flex shrink-0 gap-1.5 sm:gap-2">
            <Link to="/login"><Button variant="secondary" size="sm">Sign In</Button></Link>
            <Link to="/register"><Button variant="primary" size="sm">Register</Button></Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/50 bg-gradient-to-br from-[#0c1929] via-[#0f2744] to-[#064e3b] text-white">
        <div className="page-decor home-hero-grid">
          <div className="absolute inset-0 bg-auth-mesh opacity-50" />
          <div className="mesh-orb mesh-orb-1 absolute -right-20 top-16 h-96 w-96 rounded-full bg-primary-500/30" />
          <div className="mesh-orb mesh-orb-2 absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-accent-500/25" />
          <div className="mesh-orb mesh-orb-3 absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-primary-400/20" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(37,99,235,0.35),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(16,185,129,0.25),transparent_45%)]" />
          <div className="home-shine-bar" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-3 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="animate-fade-in-up">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 backdrop-blur-sm">
                <span className="dev-avatar flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-black text-white">
                  {developer.initials}
                </span>
                <span className="truncate text-xs text-slate-300">
                  Crafted by <span className="dev-name-gradient font-bold">{developer.name}</span>
                </span>
              </div>

              <h1 className="home-hero-title mt-4 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                Payroll that feels premium
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Five beautiful portals for every stakeholder — from HR setup to payslips — powered by one
                smart, demo-ready system built for {data.company.name}.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {heroFeatures.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-100"
                  >
                    <Icon className="h-3.5 w-3.5 text-accent-300" />
                    {label}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to="/login" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" className="w-full gap-2 sm:w-auto">
                    <Rocket className="h-4 w-4" />
                    Get Started Free
                  </Button>
                </Link>
                <Link to="/login" className="w-full sm:w-auto">
                  <Button variant="inverse" size="lg" className="w-full gap-2 sm:w-auto">
                    Try Demo Login
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                Demo password for all accounts: <span className="font-bold text-slate-400">password123</span>
              </p>
            </div>

            {/* Dashboard mockup */}
            <div className="home-float relative hidden lg:block">
              <div className="home-mockup overflow-hidden p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500/30 text-primary-200">
                      <Wallet className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{data.company.name}</p>
                      <p className="text-sm font-bold text-white">Live Dashboard Preview</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 ring-1 ring-emerald-400/30">
                    Online
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Roles', value: roles.length },
                    { label: 'Modules', value: systemModules.length },
                    { label: 'Users', value: activeCount },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                      <p className="text-xl font-bold text-white">{s.value}</p>
                      <p className="text-[10px] font-medium text-slate-400">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 space-y-2">
                  {roles.slice(0, 4).map((role) => (
                    <div
                      key={role.id}
                      className={`flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 ${activeRole === role.id ? 'ring-1 ring-primary-400/50' : ''}`}
                    >
                      <div className={`h-2 w-2 shrink-0 rounded-full ${roleDotClass[role.id]}`} />
                      <span className="flex-1 text-xs font-semibold text-slate-200">{role.title}</span>
                      <LayoutDashboard className="h-3.5 w-3.5 text-slate-500" />
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
                  </div>
                  <span className="text-[10px] font-bold text-primary-300">Payroll cycle</span>
                </div>
              </div>
              <div className="home-float-delay absolute -bottom-4 -left-4 rounded-2xl border border-white/15 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur-md">
                <p className="text-[10px] font-bold uppercase tracking-wider text-primary-300">Quick access</p>
                <p className="text-sm font-bold text-white">5 roles · 1-click login</p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-3 min-[400px]:grid-cols-3 sm:mt-16 sm:gap-4">
            <HeroStat value={roles.length} label="System Roles" icon={Users} delay={0} />
            <HeroStat value={systemModules.length} label="Core Modules" icon={Layers} delay={80} />
            <HeroStat value={activeCount} label="Active Accounts" icon={BadgeCheck} delay={160} />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl scroll-mt-24 px-3 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <HomeSectionHeader
          badge="Workflow"
          title="How the system works"
          description="A cinematic flow from HR onboarding to employee self-service — every step connected."
          icon={Zap}
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {systemFlow.map((item, i) => (
            <div key={item.step} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
            <Card
              interactive
              shine
              padding="md"
              className="group relative h-full overflow-hidden"
            >
              {i < systemFlow.length - 1 && (
                <span className="home-flow-connector hidden lg:block" aria-hidden />
              )}
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-600 text-base font-black text-white shadow-lg shadow-primary-600/30 transition group-hover:scale-110">
                  {item.step}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-300 opacity-0 transition group-hover:opacity-100 lg:hidden" />
              </div>
              <h3 className="mt-4 text-base font-extrabold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Role explorer */}
      <section
        id="role-explorer"
        className="scroll-mt-24 border-y border-primary-200/60 bg-gradient-to-b from-[#e8f4fc] via-[#e0f2ef] to-[#e8f4fc] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <HomeSectionHeader
            badge="Role Explorer"
            title="Explore every portal"
            description="Tap a role to preview responsibilities, modules, and the exact dashboard experience."
            icon={Users}
          />

          <div className="mt-10 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible">
            {roles.map((role) => {
              const isActive = activeRole === role.id
              const RoleIcon = role.navItems[0]?.icon ?? LayoutDashboard
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setActiveRole(role.id)}
                  className={`home-role-pill flex shrink-0 items-center gap-2.5 rounded-2xl border px-4 py-3 text-left transition ${
                    isActive
                      ? `home-role-pill-active border-white/30 bg-white shadow-lg ${roleAccentRing[role.id]} ring-2`
                      : 'border-slate-300/80 bg-white/70 hover:border-slate-400 hover:bg-white'
                  }`}
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md ${role.headerClass}`}>
                    <RoleIcon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-extrabold text-slate-900">{role.title}</span>
                    <span className="block text-[11px] text-slate-500">{role.navItems.length} modules</span>
                  </span>
                </button>
              )
            })}
          </div>

          {guide && activeRoleConfig && (
            <div className="mt-12 animate-fade-in-up grid gap-8 lg:grid-cols-3">
              <div className="space-y-4">
                <div className={`relative overflow-hidden rounded-2xl p-6 shadow-2xl ${activeRoleConfig.headerClass}`}>
                  <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/15 blur-2xl" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Selected role</p>
                  <h3 className="mt-1 text-2xl font-black text-white">{activeRoleConfig.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/85">{guide.summary}</p>
                  <Link to="/login" className="mt-5 inline-flex">
                    <Button variant="inverse" size="sm" className="gap-1.5">
                      Open portal
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
                <Card padding="md" gradientTop className="shadow-[var(--shadow-card)]">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary-600">Responsibilities</h4>
                  <ul className="mt-4 space-y-3">
                    {guide.responsibilities.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>

              <div className="lg:col-span-2">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-slate-800">Module preview</h4>
                  <span className="rounded-full bg-primary-100 px-2.5 py-0.5 text-[10px] font-bold text-primary-700">
                    {guide.features.length} features
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {guide.features.map((feature) => {
                    const navItem = activeRoleConfig.navItems.find((n) => n.label === feature.label)
                    const Icon = navItem?.icon
                    return (
                      <Card key={feature.label} padding="sm" interactive shine className="overflow-hidden">
                        <div className="flex gap-3">
                          {Icon && (
                            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm ${activeRoleConfig.accentClass}`}>
                              <Icon className="h-4 w-4" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <h5 className="font-extrabold text-slate-900">{feature.label}</h5>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">{feature.description}</p>
                          </div>
                        </div>
                      </Card>
                    )
                  })}
                </div>
                <div className="mt-8 text-center sm:text-left">
                  <Link to="/login" className="inline-block w-full sm:w-auto">
                    <Button variant="primary" size="lg" className="w-full gap-2 sm:w-auto">
                      Sign in as {activeRoleConfig.title}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Modules bento */}
      <section id="modules" className="mx-auto max-w-7xl scroll-mt-24 px-3 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <HomeSectionHeader
          badge="Platform"
          title="Powerful system modules"
          description="Everything you need to run payroll — beautifully packaged and ready to explore."
          icon={Building2}
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {systemModules.map((mod, i) => (
            <Card
              key={mod.title}
              padding="md"
              interactive
              shine
              gradientTop={i === 0}
              className={i === 0 ? 'sm:col-span-2 lg:col-span-1 lg:row-span-1' : ''}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-extrabold text-slate-900">{mod.title}</h3>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600 ring-1 ring-primary-100">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{mod.description}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-1">
                {mod.items.map((item) => (
                  <li key={item} className="flex gap-2 rounded-lg bg-slate-50/80 px-2.5 py-1.5 text-sm text-slate-700 ring-1 ring-slate-100">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      {/* Demo strip */}
      <section className="border-y border-primary-100/80 bg-gradient-to-r from-primary-50 via-white to-accent-50 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-3 text-center sm:flex-row sm:justify-between sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary-600">Try it now</p>
            <p className="mt-1 text-lg font-extrabold text-slate-900">Jump in with a demo account — no setup required</p>
            <p className="mt-1 text-sm text-slate-600">Use quick access on the login page for instant role switching.</p>
          </div>
          <Link to="/login" className="w-full shrink-0 sm:w-auto">
            <Button variant="primary" size="lg" className="w-full gap-2 sm:w-auto">
              <Zap className="h-4 w-4" />
              Open Quick Access
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0c1929] via-[#0f2744] to-[#064e3b] py-16 text-white sm:py-24">
        <div className="page-decor">
          <div className="absolute inset-0 bg-auth-mesh opacity-50" />
          <div className="mesh-orb mesh-orb-3 absolute left-1/4 top-1/2 h-80 w-80 rounded-full bg-primary-500/20" />
          <div className="mesh-orb mesh-orb-1 absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-accent-500/25" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <HomeSectionHeader
              badge="Get started"
              title="Your dashboard is one click away"
              description={`Join ${data.company.name} on the payroll platform — sign in, register, or explore every role in seconds.`}
              light
            />
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
              <Link to="/login" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full gap-2 sm:w-auto">
                  Sign In
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/register" className="w-full sm:w-auto">
                <Button variant="inverse" size="lg" className="w-full sm:w-auto">
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AppFooter />
    </div>
  )
}
