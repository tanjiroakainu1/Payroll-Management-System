import type { Employee, User } from '../types/entities'
import type { Session } from '../types/entities'
import type { RoleId } from '../types'

export const DEMO_PASSWORD = 'password123'

export interface DemoAccount {
  roleId: RoleId
  email: string
  name: string
  password: string
}

export const demoAccounts: DemoAccount[] = [
  { roleId: 'super-admin', email: 'admin@company.com', name: 'Admin User', password: DEMO_PASSWORD },
  { roleId: 'hr-manager', email: 'jane.smith@company.com', name: 'Jane Smith', password: DEMO_PASSWORD },
  { roleId: 'payroll-officer', email: 'maria.garcia@company.com', name: 'Maria Garcia', password: DEMO_PASSWORD },
  { roleId: 'department-manager', email: 'john.doe@company.com', name: 'John Doe', password: DEMO_PASSWORD },
  { roleId: 'employee', email: 'carlos.reyes@company.com', name: 'Carlos Reyes', password: DEMO_PASSWORD },
]

export function buildSessionFromUser(user: User, employees: Employee[]): Session {
  const session: Session = {
    roleId: user.roleId,
    userId: user.id,
  }

  if (user.employeeId) {
    session.employeeId = user.employeeId
    const employee = employees.find((e) => e.id === user.employeeId)
    if (employee && user.roleId === 'department-manager') {
      session.departmentId = employee.departmentId
    }
  }

  return session
}

export function getSeedPasswordForEmail(email: string): string | undefined {
  return demoAccounts.find((a) => a.email.toLowerCase() === email.toLowerCase())?.password
}

export function getActiveUserForRole(users: User[], roleId: RoleId): User | undefined {
  return users.find((u) => u.roleId === roleId && u.status === 'active')
}

export interface LoginResult {
  success: boolean
  error?: string
  roleId?: RoleId
}

export interface RegisterInput {
  name: string
  email: string
  password: string
  roleId: RoleId
}

export interface RegisterResult {
  success: boolean
  error?: string
  roleId?: RoleId
}
