import { Outlet } from 'react-router-dom'
import RoleFooter from './RoleFooter'
import RoleSidebar from './RoleSidebar'
import { RoleSidebarProvider } from './RoleSidebarContext'
import RoleTopBar from './RoleTopBar'

export default function RoleLayout() {
  return (
    <RoleSidebarProvider>
      <div className="flex min-h-dvh overflow-x-hidden bg-app-mesh">
        <RoleSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <RoleTopBar />
          <main className="safe-bottom flex-1 px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
            <div className="mx-auto w-full max-w-7xl min-w-0">
              <Outlet />
              <RoleFooter />
            </div>
          </main>
        </div>
      </div>
    </RoleSidebarProvider>
  )
}
