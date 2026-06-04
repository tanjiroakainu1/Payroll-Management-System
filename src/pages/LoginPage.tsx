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
import { LogIn, Zap } from 'lucide-react'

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
      <div className="grid items-start gap-4 sm:gap-6 lg:grid-cols-2 lg:gap-8 animate-fade-in-up">
        <Card padding="lg" variant="premium" shine gradientTop className="min-w-0 shadow-[var(--shadow-glow-strong)]">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 text-white shadow-lg shadow-primary-500/30">
              <LogIn className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Sign in</h2>
              <p className="text-sm text-slate-500">{activeCount} active accounts</p>
            </div>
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
            <Button type="submit" variant="primary" className="w-full" size="lg">
              Sign In
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            No account?{' '}
            <Link to="/register" className="font-bold text-primary-600 hover:text-primary-700">
              Register
            </Link>
          </p>
        </Card>

        <GlassCard className="min-w-0">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-primary-300 ring-1 ring-white/15">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Quick access</h2>
              <p className="text-sm text-slate-400">One-click sign in with demo accounts</p>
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

          <p className="mt-5 text-center text-xs text-slate-500">
            Demo password for all accounts: <span className="font-semibold text-slate-400">password123</span>
          </p>
        </GlassCard>
      </div>
    </AuthShell>
  )
}
