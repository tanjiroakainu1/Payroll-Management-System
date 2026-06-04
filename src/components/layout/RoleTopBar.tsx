import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LogOut, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { getRoleByPath } from '../../config/roles'
import { useData } from '../../context/DataContext'
import Button from '../ui/Button'
import { useRoleSidebar } from './RoleSidebarContext'

function getPageTitle(pathname: string, role: ReturnType<typeof getRoleByPath>) {
  if (!role) return ''
  const match = role.navItems.find(
    (item) =>
      pathname === item.path ||
      (item.path !== role.basePath && pathname.startsWith(item.path)),
  )
  return match?.label ?? 'Dashboard'
}

export default function RoleTopBar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { toggleMobile, collapsed, toggleCollapsed } = useRoleSidebar()
  const { session, data, logout } = useData()
  const role = getRoleByPath(location.pathname)

  if (!role) return null

  const currentUser = session ? data.users.find((u) => u.id === session.userId) : null
  const pageTitle = getPageTitle(location.pathname, role)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="glass-header safe-top sticky top-0 z-30">
      <div className="flex min-h-[3.5rem] items-center justify-between gap-2 px-3 py-2 sm:min-h-16 sm:gap-3 sm:px-6 sm:py-0 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Open menu"
            className="header-control touch-target inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl lg:hidden"
            onClick={toggleMobile}
          >
            <Menu className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="header-control touch-target hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl lg:inline-flex"
            onClick={toggleCollapsed}
          >
            {collapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
          </button>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] font-bold uppercase tracking-widest text-primary-500/80 sm:text-xs">
              {role.title}
            </p>
            <h1 className="truncate text-sm font-extrabold text-slate-900 sm:text-base lg:text-lg">{pageTitle}</h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {currentUser && (
            <div className="header-chip hidden max-w-[8rem] rounded-xl px-2.5 py-1.5 sm:block lg:max-w-[10rem] lg:px-3 lg:py-2">
              <p className="truncate text-sm font-bold text-slate-800">{currentUser.name}</p>
              <p className="truncate text-xs text-slate-600">{currentUser.email}</p>
            </div>
          )}
          <Link to={role.basePath} className="hidden sm:block">
            <Button variant="secondary" size="sm">Dashboard</Button>
          </Link>
          <Button variant="danger" size="sm" onClick={handleLogout} aria-label="Logout">
            <LogOut className="h-4 w-4 shrink-0" />
            <span className="hidden min-[400px]:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
