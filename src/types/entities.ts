import type { RoleId } from './index'

export type EntityStatus = 'active' | 'inactive' | 'on-leave' | 'terminated'
export type ApprovalStatus = 'pending' | 'approved' | 'rejected'
export type PayrollRunStatus = 'draft' | 'pending_approval' | 'approved' | 'processed'
export type LeaveType = 'annual' | 'sick' | 'emergency'
export type AttendanceStatus = 'present' | 'absent' | 'late'

export interface User {
  id: string
  name: string
  email: string
  password: string
  roleId: RoleId
  status: 'active' | 'inactive'
  employeeId?: string
}

export interface Employee {
  id: string
  employeeCode: string
  name: string
  email: string
  phone: string
  departmentId: string
  positionId: string
  status: EntityStatus
  baseSalary: number
  address: string
}

export interface Department {
  id: string
  name: string
}

export interface Position {
  id: string
  title: string
  departmentId: string
  grade: string
}

export interface Benefit {
  id: string
  name: string
  description: string
}

export interface BenefitEnrollment {
  id: string
  employeeId: string
  benefitId: string
}

export interface LeaveRequest {
  id: string
  employeeId: string
  leaveType: LeaveType
  startDate: string
  endDate: string
  reason: string
  status: ApprovalStatus
}

export interface AttendanceRecord {
  id: string
  employeeId: string
  date: string
  timeIn: string
  timeOut: string
  status: AttendanceStatus
}

export interface OvertimeRecord {
  id: string
  employeeId: string
  date: string
  hours: number
  rate: number
  status: ApprovalStatus
}

export interface Deduction {
  id: string
  name: string
  type: 'percentage' | 'fixed'
  value: number
}

export interface Allowance {
  id: string
  name: string
  amount: number
}

export interface PayrollRun {
  id: string
  period: string
  employeeCount: number
  totalAmount: number
  status: PayrollRunStatus
  createdAt: string
}

export interface Payslip {
  id: string
  employeeId: string
  payrollRunId: string
  period: string
  grossPay: number
  deductions: number
  netPay: number
  status: 'generated' | 'sent'
}

export interface Document {
  id: string
  employeeId: string
  name: string
  size: string
  type: string
}

export interface Company {
  name: string
  registrationNo: string
  address: string
}

export interface PayrollSettings {
  cycle: 'monthly' | 'bi-weekly' | 'weekly'
  taxRate: number
}

export interface Session {
  roleId: RoleId
  userId: string
  employeeId?: string
  departmentId?: string
}

export interface AppData {
  users: User[]
  employees: Employee[]
  departments: Department[]
  positions: Position[]
  benefits: Benefit[]
  benefitEnrollments: BenefitEnrollment[]
  leaveRequests: LeaveRequest[]
  attendance: AttendanceRecord[]
  overtime: OvertimeRecord[]
  deductions: Deduction[]
  allowances: Allowance[]
  payrollRuns: PayrollRun[]
  payslips: Payslip[]
  documents: Document[]
  company: Company
  payrollSettings: PayrollSettings
}
