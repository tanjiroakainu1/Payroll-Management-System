import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useData } from '../../context/DataContext'
import { getRoleById } from '../../config/roles'
import type { RoleId } from '../../types'

interface ProtectedRouteProps {
  roleId: RoleId
  children: ReactNode
}

export default function ProtectedRoute({ roleId, children }: ProtectedRouteProps) {
  const { session } = useData()
  const location = useLocation()
  const role = getRoleById(roleId)

  if (!session) {
    return <Navigate to="/" state={{ from: location.pathname }} replace />
  }

  if (session.roleId !== roleId) {
    const userRole = getRoleById(session.roleId)
    return <Navigate to={userRole?.basePath ?? '/'} replace />
  }

  if (!role) {
    return <Navigate to="/" replace />
  }

  return children
}
