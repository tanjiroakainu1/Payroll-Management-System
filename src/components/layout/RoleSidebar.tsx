import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, X } from 'lucide-react'
import { developer } from '../../config/developer'
import { getRoleByPath, roles } from '../../config/roles'
import { roleNavActiveClass, roleNavIconActiveClass } from '../../config/roleNavStyles'
import { useData } from '../../context/DataContext'
import { getActiveUserForRole } from '../../lib/auth'
import DeveloperCredit from '../ui/DeveloperCredit'
import AppLogo from '../ui/AppLogo'
import Button from '../ui/Button'
import { useRoleSidebar } from './RoleSidebarContext'

export default function RoleSidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { mobileOpen, setMobileOpen, collapsed } = useRoleSidebar()
  const { session, data, loginByRole } = useData()
  const role = getRoleByPath(location.pathname)

  if (!role) return null

  const currentUser = session ? data.users.find((u) => u.id === session.userId) : null
  const activeNavClass = roleNavActiveClass[role.id]
  const activeIconClass = roleNavIconActiveClass[role.id]

  const handleQuickSwitch = (targetRoleId: typeof role.id) => {
    const result = loginByRole(targetRoleId)
    if (result.success) {
      const target = roles.find((r) => r.id === targetRoleId)
      if (target) navigate(target.basePath)
    }
    setMobileOpen(false)
  }

  const isActive = (path: string) =>
    location.pathname === path ||
    (path !== role.basePath && location.pathname.startsWith(path))

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`sidebar-panel glass-sidebar safe-bottom fixed inset-y-0 left-0 z-50 flex w-[min(18rem,100vw)] flex-col border-r border-slate-300/60 shadow-2xl shadow-slate-900/10 transition-all duration-300 ease-out lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-72 lg:shadow-none ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${collapsed ? 'lg:w-[4.75rem]' : ''}`}
      >
        <div className={`relative shrink-0 overflow-hidden text-white ${role.headerClass} ${collapsed ? 'px-3 py-4' : 'px-5 py-5'}`}>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_55%)]" />
          <div className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex items-start justify-between gap-2">
            {collapsed ? (
              <Link
                to={role.basePath}
                className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20"
                title={role.title}
              >
                <LayoutDashboard className="h-5 w-5" />
              </Link>
            ) : (
              <AppLogo companyName={data.company.name} subtitle={role.title} light to="/" />
            )}
            <button
              type="button"
              aria-label="Close sidebar"
              className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/10 lg:hidden"
              onClick={() => setMobileOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <nav className="sidebar-scroll flex-1 overflow-y-auto px-2 py-4 lg:px-3">
          {!collapsed && (
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Navigation
            </p>
          )}
          <ul className="space-y-1">
            {role.navItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.path)
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    title={collapsed ? item.label : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center rounded-xl text-sm font-semibold transition duration-200 ${
                      collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5'
                    } ${
                      active
                        ? `${activeNavClass} nav-link-active-glow`
                        : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${
                        active ? activeIconClass : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                </li>
              )
            })}
          </ul>

          {!collapsed && (
            <div className="mt-6 border-t border-slate-300/50 pt-4">
              <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Quick Access
              </p>
              <div className="flex flex-wrap gap-1 px-1">
                {roles.map((r) => {
                  const account = getActiveUserForRole(data.users, r.id)
                  const isCurrent = r.id === role.id
                  return (
                    <Button
                      key={r.id}
                      size="sm"
                      variant={isCurrent ? 'primary' : 'secondary'}
                      disabled={!account}
                      title={account ? `${account.name} (${account.email})` : 'No active account'}
                      className={`text-[10px] sm:text-xs ${isCurrent ? r.accentClass : ''}`}
                      onClick={() => handleQuickSwitch(r.id)}
                    >
                      <span className="truncate max-w-[5.5rem] sm:max-w-none">{r.title}</span>
                    </Button>
                  )
                })}
              </div>
            </div>
          )}
        </nav>

        {!collapsed && (
          <div className="shrink-0 px-2 pb-2">
            <DeveloperCredit variant="sidebar" />
          </div>
        )}

        {!collapsed ? (
          <div className="shrink-0 border-t border-slate-300/50 p-4">
            {currentUser && (
              <div className="header-chip rounded-xl px-3 py-2.5">
                <p className="truncate text-sm font-bold text-slate-800">{currentUser.name}</p>
                <p className="truncate text-xs text-slate-600">{currentUser.email}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="shrink-0 border-t border-slate-300/50 p-2">
            <div
              className="dev-avatar mx-auto flex h-9 w-9 items-center justify-center rounded-lg text-[10px] font-black text-white"
              title={`Developer: ${developer.name}`}
            >
              {developer.initials}
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
