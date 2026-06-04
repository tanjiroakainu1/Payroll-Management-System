import type { AppData } from '../types/entities'
import { DEMO_PASSWORD } from './auth'

const deptHr = 'dept-hr'
const deptFinance = 'dept-finance'
const deptOps = 'dept-ops'

const posHrManager = 'pos-hr-manager'
const posHrSpecialist = 'pos-hr-specialist'
const posOpsLead = 'pos-ops-lead'
const posAccountant = 'pos-accountant'

const empJane = 'emp-jane'
const empJohn = 'emp-john'
const empMaria = 'emp-maria'
const empCarlos = 'emp-carlos'

const userSuperAdmin = 'user-super-admin'
const userHrManager = 'user-hr-manager'
const userPayrollOfficer = 'user-payroll-officer'
const userDeptManager = 'user-dept-manager'
const userEmployee = 'user-employee'

export const seedData: AppData = {
  company: {
    name: 'Acme Corporation',
    registrationNo: 'REG-2024-001',
    address: '123 Business Ave, Metro City',
  },
  payrollSettings: {
    cycle: 'monthly',
    taxRate: 15,
  },
  departments: [
    { id: deptHr, name: 'Human Resources' },
    { id: deptFinance, name: 'Finance' },
    { id: deptOps, name: 'Operations' },
  ],
  positions: [
    { id: posHrManager, title: 'HR Manager', departmentId: deptHr, grade: 'Level 5' },
    { id: posHrSpecialist, title: 'HR Specialist', departmentId: deptHr, grade: 'Level 3' },
    { id: posOpsLead, title: 'Operations Lead', departmentId: deptOps, grade: 'Level 4' },
    { id: posAccountant, title: 'Accountant', departmentId: deptFinance, grade: 'Level 3' },
  ],
  employees: [
    {
      id: empJane,
      employeeCode: 'EMP-001',
      name: 'Jane Smith',
      email: 'jane.smith@company.com',
      phone: '555-0101',
      departmentId: deptHr,
      positionId: posHrManager,
      status: 'active',
      baseSalary: 4500,
      address: '45 Oak Street',
    },
    {
      id: empJohn,
      employeeCode: 'EMP-012',
      name: 'John Doe',
      email: 'john.doe@company.com',
      phone: '555-0102',
      departmentId: deptOps,
      positionId: posOpsLead,
      status: 'active',
      baseSalary: 4200,
      address: '78 Pine Road',
    },
    {
      id: empMaria,
      employeeCode: 'EMP-003',
      name: 'Maria Garcia',
      email: 'maria.garcia@company.com',
      phone: '555-0103',
      departmentId: deptFinance,
      positionId: posAccountant,
      status: 'active',
      baseSalary: 4000,
      address: '12 Elm Avenue',
    },
    {
      id: empCarlos,
      employeeCode: 'EMP-004',
      name: 'Carlos Reyes',
      email: 'carlos.reyes@company.com',
      phone: '555-0104',
      departmentId: deptHr,
      positionId: posHrSpecialist,
      status: 'active',
      baseSalary: 3500,
      address: '90 Maple Lane',
    },
  ],
  users: [
    {
      id: userSuperAdmin,
      name: 'Admin User',
      email: 'admin@company.com',
      password: DEMO_PASSWORD,
      roleId: 'super-admin',
      status: 'active',
    },
    {
      id: userHrManager,
      name: 'Jane Smith',
      email: 'jane.smith@company.com',
      password: DEMO_PASSWORD,
      roleId: 'hr-manager',
      status: 'active',
      employeeId: empJane,
    },
    {
      id: userPayrollOfficer,
      name: 'Maria Garcia',
      email: 'maria.garcia@company.com',
      password: DEMO_PASSWORD,
      roleId: 'payroll-officer',
      status: 'active',
      employeeId: empMaria,
    },
    {
      id: userDeptManager,
      name: 'John Doe',
      email: 'john.doe@company.com',
      password: DEMO_PASSWORD,
      roleId: 'department-manager',
      status: 'active',
      employeeId: empJohn,
    },
    {
      id: userEmployee,
      name: 'Carlos Reyes',
      email: 'carlos.reyes@company.com',
      password: DEMO_PASSWORD,
      roleId: 'employee',
      status: 'active',
      employeeId: empCarlos,
    },
  ],
  benefits: [
    { id: 'ben-health', name: 'Health Insurance', description: 'Medical coverage for employees' },
    { id: 'ben-retire', name: 'Retirement Plan', description: '401k employer match' },
    { id: 'ben-transport', name: 'Transport Allowance', description: 'Monthly commute subsidy' },
    { id: 'ben-meal', name: 'Meal Subsidy', description: 'Daily meal allowance' },
  ],
  benefitEnrollments: [
    { id: 'be-1', employeeId: empJane, benefitId: 'ben-health' },
    { id: 'be-2', employeeId: empJane, benefitId: 'ben-retire' },
    { id: 'be-3', employeeId: empJohn, benefitId: 'ben-health' },
    { id: 'be-4', employeeId: empCarlos, benefitId: 'ben-transport' },
  ],
  leaveRequests: [
    {
      id: 'leave-1',
      employeeId: empJane,
      leaveType: 'annual',
      startDate: '2026-06-10',
      endDate: '2026-06-14',
      reason: 'Family vacation',
      status: 'pending',
    },
    {
      id: 'leave-2',
      employeeId: empCarlos,
      leaveType: 'sick',
      startDate: '2026-05-20',
      endDate: '2026-05-21',
      reason: 'Medical appointment',
      status: 'approved',
    },
  ],
  attendance: [
    {
      id: 'att-1',
      employeeId: empJohn,
      date: '2026-06-04',
      timeIn: '08:02',
      timeOut: '17:15',
      status: 'present',
    },
    {
      id: 'att-2',
      employeeId: empCarlos,
      date: '2026-06-04',
      timeIn: '08:05',
      timeOut: '17:10',
      status: 'present',
    },
    {
      id: 'att-3',
      employeeId: empJane,
      date: '2026-06-04',
      timeIn: '08:00',
      timeOut: '17:00',
      status: 'present',
    },
  ],
  overtime: [
    {
      id: 'ot-1',
      employeeId: empJohn,
      date: '2026-05-28',
      hours: 4,
      rate: 1.5,
      status: 'pending',
    },
    {
      id: 'ot-2',
      employeeId: empCarlos,
      date: '2026-05-25',
      hours: 2,
      rate: 1.5,
      status: 'approved',
    },
  ],
  deductions: [
    { id: 'ded-tax', name: 'Tax', type: 'percentage', value: 15 },
    { id: 'ded-sss', name: 'SSS Contribution', type: 'fixed', value: 180 },
    { id: 'ded-health', name: 'Health Insurance', type: 'fixed', value: 75 },
  ],
  allowances: [
    { id: 'all-transport', name: 'Transport', amount: 150 },
    { id: 'all-meal', name: 'Meal', amount: 100 },
    { id: 'all-housing', name: 'Housing', amount: 300 },
  ],
  payrollRuns: [
    {
      id: 'pr-may-2026',
      period: 'May 2026',
      employeeCount: 4,
      totalAmount: 16800,
      status: 'pending_approval',
      createdAt: '2026-05-31T10:00:00.000Z',
    },
  ],
  payslips: [
    {
      id: 'ps-1',
      employeeId: empJane,
      payrollRunId: 'pr-may-2026',
      period: 'May 2026',
      grossPay: 4820,
      deductions: 930,
      netPay: 3890,
      status: 'generated',
    },
  ],
  documents: [
    {
      id: 'doc-1',
      employeeId: empCarlos,
      name: 'Payslip — May 2026',
      size: '245 KB',
      type: 'payslip',
    },
    {
      id: 'doc-2',
      employeeId: empCarlos,
      name: 'Tax Certificate 2025',
      size: '180 KB',
      type: 'tax',
    },
    {
      id: 'doc-3',
      employeeId: empCarlos,
      name: 'Employment Contract',
      size: '520 KB',
      type: 'contract',
    },
  ],
}

export const defaultSessions = {
  'super-admin': { roleId: 'super-admin' as const, userId: userSuperAdmin },
  'hr-manager': { roleId: 'hr-manager' as const, userId: userHrManager, employeeId: empJane },
  'payroll-officer': { roleId: 'payroll-officer' as const, userId: userPayrollOfficer, employeeId: empMaria },
  'department-manager': {
    roleId: 'department-manager' as const,
    userId: userDeptManager,
    employeeId: empJohn,
    departmentId: deptOps,
  },
  employee: { roleId: 'employee' as const, userId: userEmployee, employeeId: empCarlos },
}
