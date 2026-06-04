import type { LucideIcon } from 'lucide-react'

export type RoleId =
  | 'super-admin'
  | 'hr-manager'
  | 'payroll-officer'
  | 'department-manager'
  | 'employee'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
}

export interface RoleConfig {
  id: RoleId
  title: string
  description: string
  basePath: string
  accentClass: string
  headerClass: string
  navItems: NavItem[]
}

export interface FeaturePageProps {
  title: string
  description: string
  actions?: string[]
}
