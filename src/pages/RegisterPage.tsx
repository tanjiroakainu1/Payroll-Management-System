import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { developer } from '../config/developer'
import { getRoleById, roles } from '../config/roles'
import AuthShell from '../components/layout/AuthShell'
import Alert from '../components/ui/Alert'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import GlassCard from '../components/ui/GlassCard'
import { FormField, SelectInput, TextInput } from '../components/ui/FormField'
import type { RoleId } from '../types'
import { CheckCircle2, UserPlus } from 'lucide-react'

const registerBenefits = [
  'Access your role-specific dashboard',
  'Shared data across all system roles',
  'Secure session-based authentication',
]

export default function RegisterPage() {
  const { register, data } = useData()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    roleId: 'employee' as RoleId,
  })
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    const result = register({
      name: form.name,
      email: form.email,
      password: form.password,
      roleId: form.roleId,
    })
    if (!result.success) {
      setError(result.error ?? 'Registration failed.')
      return
    }
    const role = getRoleById(result.roleId ?? form.roleId)
    navigate(role?.basePath ?? '/')
  }

  return (
    <AuthShell
      companyName={data.company.name}
      tagline="Create your account and access your dashboard"
    >
      <div className="mx-auto grid max-w-4xl items-start gap-4 sm:gap-6 lg:grid-cols-5 lg:gap-8 animate-fade-in-up">
        <Card padding="lg" variant="premium" shine gradientTop className="min-w-0 lg:col-span-3 shadow-[var(--shadow-glow-strong)]">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 text-white shadow-lg shadow-primary-500/30">
              <UserPlus className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Create account</h1>
              <p className="text-sm text-slate-500">Join {data.company.name}</p>
            </div>
          </div>

          {error && <Alert type="error">{error}</Alert>}

          <form className={`space-y-5 ${error ? 'mt-5' : ''}`} onSubmit={handleSubmit}>
            <FormField label="Full Name">
              <TextInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </FormField>
            <FormField label="Email">
              <TextInput type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" required />
            </FormField>
            <FormField label="Role">
              <SelectInput value={form.roleId} onChange={(e) => setForm({ ...form, roleId: e.target.value as RoleId })}>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>{role.title}</option>
                ))}
              </SelectInput>
            </FormField>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Password">
                <TextInput type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} minLength={6} autoComplete="new-password" required />
              </FormField>
              <FormField label="Confirm Password">
                <TextInput type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} minLength={6} autoComplete="new-password" required />
              </FormField>
            </div>
            <Button type="submit" variant="primary" className="w-full" size="lg">
              Create Account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already registered?{' '}
            <Link to="/login" className="font-bold text-primary-600 hover:text-primary-700">Sign in</Link>
          </p>
        </Card>

        <GlassCard className="min-w-0 lg:col-span-2">
          <h2 className="text-lg font-bold text-white">What you get</h2>
          <p className="mt-1 text-sm text-slate-400">Everything included with your account</p>
          <ul className="mt-6 space-y-4">
            {registerBenefits.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Available roles</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {roles.map((role) => (
                <span key={role.id} className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${role.accentClass}`}>
                  {role.title}
                </span>
              ))}
            </div>
            <p className="mt-4 border-t border-white/10 pt-4 text-center text-xs text-slate-500">
              System by <span className="dev-name-gradient font-bold">{developer.name}</span>
            </p>
          </div>
        </GlassCard>
      </div>
    </AuthShell>
  )
}
