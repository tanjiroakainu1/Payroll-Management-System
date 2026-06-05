import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { roles, getRoleById } from '../config/roles'
import { useData } from '../context/DataContext'
import { getActiveUserForRole } from '../lib/auth'
import AuthShell from '../components/layout/AuthShell'
import Alert from '../components/ui/Alert'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import GlassCard from '../components/ui/GlassCard'
import QuickAccessTile from '../components/ui/QuickAccessTile'
import { FormField, TextInput } from '../components/ui/FormField'
import type { RoleId } from '../types'
import { KeyRound, LogIn, ShieldCheck, Zap } from 'lucide-react'

export default function LoginPage() {
  const { data, login, loginByRole } = useData()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const activeCount = data.users.filter((u) => u.status === 'active').length

  const goToDashboard = (roleId: RoleId) => {
    const role = getRoleById(roleId)
    if (role) navigate(role.basePath)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const result = login(email, password)
    if (!result.success) {
      setError(result.error ?? 'Login failed.')
      return
    }
    if (result.roleId) goToDashboard(result.roleId)
  }

  const handleQuickAccess = (roleId: RoleId) => {
    setError('')
    const account = getActiveUserForRole(data.users, roleId)
    if (account) {
      setEmail(account.email)
      setPassword(account.password)
    }
    const result = loginByRole(roleId)
    if (!result.success) {
      setError(result.error ?? 'Quick access failed.')
      return
    }
    goToDashboard(roleId)
  }

  return (
    <AuthShell
      companyName={data.company.name}
      tagline="Sign in to your role dashboard"
    >
      <div className="grid animate-fade-in-up items-start gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-8">
        <Card padding="lg" variant="premium" shine gradientTop className="auth-card-glow min-w-0">
          <div className="mb-6 flex items-center gap-4">
            <div className="auth-icon-box h-14 w-14 shrink-0">
              <LogIn className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">Welcome back</h2>
              <p className="mt-0.5 text-sm text-slate-500">
                <span className="font-semibold text-primary-600">{activeCount}</span> active accounts ready
              </p>
            </div>
          </div>

          <div className="mb-5 flex items-center gap-2 rounded-xl border border-primary-100 bg-gradient-to-r from-primary-50 to-accent-50 px-3 py-2.5 text-xs font-medium text-slate-600">
            <ShieldCheck className="h-4 w-4 shrink-0 text-accent-600" />
            Secure role-based access to your payroll portal
          </div>

          {error && <Alert type="error">{error}</Alert>}

          <form className={`space-y-5 ${error ? 'mt-5' : ''}`} onSubmit={handleLogin}>
            <FormField label="Email">
              <TextInput
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                autoComplete="email"
                required
              />
            </FormField>
            <FormField label="Password">
              <TextInput
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
            </FormField>
            <Button type="submit" variant="primary" className="w-full gap-2" size="lg">
              <KeyRound className="h-4 w-4" />
              Sign In
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            No account?{' '}
            <Link to="/register" className="font-bold text-primary-600 hover:text-accent-600">
              Create one free
            </Link>
          </p>
        </Card>

        <GlassCard className="min-w-0">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20 text-accent-300 ring-1 ring-emerald-400/30">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">Quick access</h2>
              <p className="text-sm text-emerald-100/70">One-click demo sign in</p>
            </div>
          </div>

          <div className="space-y-2.5">
            {roles.map((role) => {
              const account = getActiveUserForRole(data.users, role.id)
              return (
                <QuickAccessTile
                  key={role.id}
                  roleTitle={role.title}
                  badgeClass={role.accentClass}
                  name={account?.name ?? 'Unavailable'}
                  email={account?.email ?? 'No active account'}
                  disabled={!account}
                  onClick={() => handleQuickAccess(role.id)}
                />
              )
            })}
          </div>

          <p className="mt-5 rounded-xl border border-emerald-400/15 bg-emerald-500/10 px-3 py-2.5 text-center text-xs text-emerald-100/80">
            Demo password: <span className="font-bold text-white">password123</span>
          </p>
        </GlassCard>
      </div>
    </AuthShell>
  )
}
