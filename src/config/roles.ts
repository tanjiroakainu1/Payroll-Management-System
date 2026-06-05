import {
  Activity,
  Archive,
  BadgeCheck,
  Building2,
  Calculator,
  Calendar,
  ClipboardList,
  Clock,
  Download,
  FileBarChart,
  FileText,
  History,
  LayoutDashboard,
  Receipt,
  Settings,
  Shield,
  UserCog,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react'
import type { RoleConfig } from '../types'

export const roles: RoleConfig[] = [
  {
    id: 'super-admin',
    title: 'Super Admin',
    description: 'Full system access and administration',
    basePath: '/super-admin',
    accentClass: 'bg-primary-600 hover:bg-primary-700 text-white',
    headerClass: 'bg-primary-700',
    navItems: [
      { label: 'Dashboard', path: '/super-admin', icon: LayoutDashboard },
      { label: 'Users', path: '/super-admin/users', icon: Users },
      { label: 'Roles', path: '/super-admin/roles', icon: Shield },
      { label: 'Payroll Settings', path: '/super-admin/payroll-settings', icon: Settings },
      { label: 'Company Info', path: '/super-admin/company-info', icon: Building2 },
      { label: 'Payroll Records', path: '/super-admin/payroll-records', icon: FileText },
      { label: 'Reports', path: '/super-admin/reports', icon: FileBarChart },
      { label: 'Backup & Restore', path: '/super-admin/backup-restore', icon: Archive },
    ],
  },
  {
    id: 'hr-manager',
    title: 'HR Manager',
    description: 'Employee records, departments, and HR operations',
    basePath: '/hr-manager',
    accentClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    headerClass: 'bg-emerald-700',
    navItems: [
      { label: 'Dashboard', path: '/hr-manager', icon: LayoutDashboard },
      { label: 'Employees', path: '/hr-manager/employees', icon: Users },
      { label: 'Register Employee', path: '/hr-manager/register-employee', icon: UserPlus },
      { label: 'Update Employee', path: '/hr-manager/update-employee', icon: UserCog },
      { label: 'Departments', path: '/hr-manager/departments', icon: Building2 },
      { label: 'Positions', path: '/hr-manager/positions', icon: BadgeCheck },
      { label: 'Benefits', path: '/hr-manager/benefits', icon: Wallet },
      { label: 'Leave Records', path: '/hr-manager/leave-records', icon: Calendar },
      { label: 'HR Reports', path: '/hr-manager/reports', icon: FileBarChart },
    ],
  },
  {
    id: 'payroll-officer',
    title: 'Payroll Officer',
    description: 'Payroll processing, calculations, and payslips',
    basePath: '/payroll-officer',
    accentClass: 'bg-blue-600 hover:bg-blue-700 text-white',
    headerClass: 'bg-blue-700',
    navItems: [
      { label: 'Dashboard', path: '/payroll-officer', icon: LayoutDashboard },
      { label: 'Process Payroll', path: '/payroll-officer/process-payroll', icon: Calculator },
      { label: 'Salary Calculation', path: '/payroll-officer/salary-calculation', icon: Wallet },
      { label: 'Overtime', path: '/payroll-officer/overtime', icon: Clock },
      { label: 'Deductions & Allowances', path: '/payroll-officer/deductions-allowances', icon: Receipt },
      { label: 'Generate Payslips', path: '/payroll-officer/generate-payslips', icon: FileText },
      { label: 'Approve Payroll', path: '/payroll-officer/approve-payroll', icon: BadgeCheck },
      { label: 'Payroll Reports', path: '/payroll-officer/reports', icon: FileBarChart },
    ],
  },
  {
    id: 'department-manager',
    title: 'Department Manager',
    description: 'Department oversight, approvals, and reports',
    basePath: '/department-manager',
    accentClass: 'bg-amber-600 hover:bg-amber-700 text-white',
    headerClass: 'bg-amber-700',
    navItems: [
      { label: 'Dashboard', path: '/department-manager', icon: LayoutDashboard },
      { label: 'Attendance', path: '/department-manager/attendance', icon: Activity },
      { label: 'Approve Overtime', path: '/department-manager/approve-overtime', icon: Clock },
      { label: 'Approve Leave', path: '/department-manager/approve-leave', icon: Calendar },
      { label: 'Dept Payroll', path: '/department-manager/department-payroll', icon: Wallet },
      { label: 'Employees', path: '/department-manager/employees', icon: Users },
      { label: 'Dept Reports', path: '/department-manager/reports', icon: FileBarChart },
    ],
  },
  {
    id: 'employee',
    title: 'Employee',
    description: 'Personal payroll, attendance, and leave access',
    basePath: '/employee',
    accentClass: 'bg-slate-600 hover:bg-slate-700 text-white',
    headerClass: 'bg-slate-700',
    navItems: [
      { label: 'Dashboard', path: '/employee', icon: LayoutDashboard },
      { label: 'Payslips', path: '/employee/payslips', icon: FileText },
      { label: 'Salary History', path: '/employee/salary-history', icon: History },
      { label: 'Attendance', path: '/employee/attendance', icon: ClipboardList },
      { label: 'Leave Requests', path: '/employee/leave-requests', icon: Calendar },
      { label: 'Deductions & Allowances', path: '/employee/deductions-allowances', icon: Receipt },
      { label: 'Personal Info', path: '/employee/personal-info', icon: UserCog },
      { label: 'Documents', path: '/employee/documents', icon: Download },
    ],
  },
]

export function getRoleById(id: string): RoleConfig | undefined {
  return roles.find((role) => role.id === id)
}

export function getRoleByPath(pathname: string): RoleConfig | undefined {
  return roles.find((role) => pathname.startsWith(role.basePath))
}
