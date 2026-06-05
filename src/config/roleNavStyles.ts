import type { RoleId } from '../types'

export const roleNavActiveClass: Record<RoleId, string> = {
  'super-admin': 'bg-primary-50 text-primary-800 ring-1 ring-primary-200/80',
  'hr-manager': 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200/80',
  'payroll-officer': 'bg-blue-50 text-blue-800 ring-1 ring-blue-200/80',
  'department-manager': 'bg-amber-50 text-amber-800 ring-1 ring-amber-200/80',
  employee: 'bg-slate-100 text-slate-800 ring-1 ring-slate-200/80',
}

export const roleNavIconActiveClass: Record<RoleId, string> = {
  'super-admin': 'bg-primary-600 text-white',
  'hr-manager': 'bg-emerald-600 text-white',
  'payroll-officer': 'bg-blue-600 text-white',
  'department-manager': 'bg-amber-600 text-white',
  employee: 'bg-slate-600 text-white',
}
