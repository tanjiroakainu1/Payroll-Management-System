import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

interface RoleSidebarContextValue {
  mobileOpen: boolean
  setMobileOpen: (open: boolean) => void
  toggleMobile: () => void
  collapsed: boolean
  toggleCollapsed: () => void
}

const RoleSidebarContext = createContext<RoleSidebarContextValue | null>(null)

export function RoleSidebarProvider({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <RoleSidebarContext.Provider
      value={{
        mobileOpen,
        setMobileOpen,
        toggleMobile: () => setMobileOpen((v) => !v),
        collapsed,
        toggleCollapsed: () => setCollapsed((v) => !v),
      }}
    >
      {children}
    </RoleSidebarContext.Provider>
  )
}

export function useRoleSidebar() {
  const ctx = useContext(RoleSidebarContext)
  if (!ctx) throw new Error('useRoleSidebar must be used within RoleSidebarProvider')
  return ctx
}
