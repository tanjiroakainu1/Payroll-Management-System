import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useData } from '../../context/DataContext'
import { getRoleById } from '../../config/roles'

interface GuestRouteProps {
  children: ReactNode
}

export default function GuestRoute({ children }: GuestRouteProps) {
  const { session } = useData()

  if (session) {
    const role = getRoleById(session.roleId)
    return <Navigate to={role?.basePath ?? '/'} replace />
  }

  return children
}
