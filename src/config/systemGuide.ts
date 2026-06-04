import type { RoleId } from '../types'

export interface RoleFeature {
  label: string
  description: string
}

export interface RoleGuide {
  roleId: RoleId
  summary: string
  responsibilities: string[]
  features: RoleFeature[]
  workflow: string[]
}

export interface SystemModule {
  title: string
  description: string
  items: string[]
}

export const systemFlow = [
  {
    step: 1,
    title: 'HR Manager sets up the organization',
    description: 'Register employees, define departments, positions, and benefits.',
  },
  {
    step: 2,
    title: 'Employees record daily activity',
    description: 'Attendance is tracked and leave requests are submitted for approval.',
  },
  {
    step: 3,
    title: 'Department Manager reviews requests',
    description: 'Overtime and leave requests are approved or rejected at the department level.',
  },
  {
    step: 4,
    title: 'Payroll Officer processes payroll',
    description: 'Salaries are calculated, deductions applied, payslips generated, and payroll approved.',
  },
  {
    step: 5,
    title: 'Employees access payroll results',
    description: 'Payslips, salary history, and documents are available in the employee portal.',
  },
  {
    step: 6,
    title: 'Super Admin oversees the entire system',
    description: 'Users, roles, settings, reports, and backups are managed centrally.',
  },
]

export const systemModules: SystemModule[] = [
  {
    title: 'User Management',
    description: 'Authentication, registration, and role-based access control.',
    items: ['User registration', 'Login and authentication', 'Role-based access control', 'Profile management'],
  },
  {
    title: 'Employee Management',
    description: 'Complete employee lifecycle and organizational structure.',
    items: ['Employee records', 'Department management', 'Position management', 'Employment status tracking'],
  },
  {
    title: 'Attendance Management',
    description: 'Track time, overtime, and leave across the organization.',
    items: ['Attendance tracking', 'Time-in and time-out records', 'Overtime tracking', 'Leave management'],
  },
  {
    title: 'Payroll Management',
    description: 'End-to-end payroll processing from calculation to approval.',
    items: ['Salary computation', 'Overtime calculation', 'Deduction management', 'Allowance management', 'Payroll processing', 'Payroll approval'],
  },
  {
    title: 'Payslip Management',
    description: 'Generate, view, and download employee payslips.',
    items: ['Payslip generation', 'Payslip viewing', 'Payslip download', 'Salary history tracking'],
  },
  {
    title: 'Reports & Analytics',
    description: 'Insights across payroll, HR, attendance, and departments.',
    items: ['Payroll reports', 'Employee reports', 'Attendance reports', 'Overtime reports', 'Deduction reports'],
  },
  {
    title: 'System Administration',
    description: 'Central configuration, audit, and data protection.',
    items: ['System settings', 'Audit logs', 'Notifications', 'Data backup and recovery'],
  },
]

export const roleGuides: RoleGuide[] = [
  {
    roleId: 'super-admin',
    summary: 'Full system access with authority over users, configuration, and organization-wide payroll data.',
    responsibilities: [
      'Manage all users and role assignments',
      'Configure payroll settings and company information',
      'View all payroll records and generate system-wide reports',
      'Backup and restore system data',
    ],
    features: [
      { label: 'User Management', description: 'Create, update, and deactivate user accounts across all roles.' },
      { label: 'Role Management', description: 'Assign and reassign roles to control access permissions.' },
      { label: 'Payroll Settings', description: 'Configure payroll cycle, tax rates, and computation rules.' },
      { label: 'Company Information', description: 'Maintain company profile, registration, and address details.' },
      { label: 'Payroll Records', description: 'View and export all payroll runs across the organization.' },
      { label: 'Reports', description: 'Generate payroll, headcount, attendance, and leave summaries.' },
      { label: 'Backup & Restore', description: 'Export and import full system data snapshots.' },
    ],
    workflow: [
      'Configure company info and payroll settings',
      'Create user accounts and assign roles',
      'Monitor payroll records and system reports',
      'Perform backup and recovery when needed',
    ],
  },
  {
    roleId: 'hr-manager',
    summary: 'Manages the employee lifecycle, organizational structure, benefits, and HR reporting.',
    responsibilities: [
      'Maintain employee records and employment status',
      'Manage departments, positions, and benefits',
      'Track and approve leave records organization-wide',
      'Generate HR analytics and reports',
    ],
    features: [
      { label: 'Employee Records', description: 'Search, view, export, and manage all employee records.' },
      { label: 'Register Employee', description: 'Add new employees with department, position, and salary details.' },
      { label: 'Update Employee', description: 'Modify employment status, contact info, position, and salary.' },
      { label: 'Departments', description: 'Create and manage organizational departments.' },
      { label: 'Positions', description: 'Define job positions linked to departments and grades.' },
      { label: 'Benefits', description: 'Manage benefit packages and assign enrollments to employees.' },
      { label: 'Leave Records', description: 'Track, approve, reject, and export leave requests.' },
      { label: 'HR Reports', description: 'Download headcount, leave, and benefits enrollment reports.' },
    ],
    workflow: [
      'Set up departments and positions',
      'Register new employees and assign benefits',
      'Review and action leave requests',
      'Generate HR reports for management',
    ],
  },
  {
    roleId: 'payroll-officer',
    summary: 'Handles payroll computation, deductions, payslip generation, and payroll approval workflows.',
    responsibilities: [
      'Process payroll for each pay period',
      'Calculate salaries, overtime, deductions, and allowances',
      'Generate and distribute payslips',
      'Approve payroll transactions and produce reports',
    ],
    features: [
      { label: 'Process Payroll', description: 'Run payroll for a selected period across all active employees.' },
      { label: 'Salary Calculation', description: 'View gross pay, deductions, and net pay per employee.' },
      { label: 'Overtime Records', description: 'Add, approve, and manage overtime hours and rates.' },
      { label: 'Deductions & Allowances', description: 'Configure fixed and percentage-based pay components.' },
      { label: 'Generate Payslips', description: 'Create payslips for processed payroll runs.' },
      { label: 'Approve Payroll', description: 'Review, approve, reject, and mark payroll as processed.' },
      { label: 'Payroll Reports', description: 'Export payroll summaries, tax, overtime, and deduction reports.' },
    ],
    workflow: [
      'Review salary calculations and overtime records',
      'Configure deductions and allowances',
      'Process payroll for the pay period',
      'Generate payslips and approve payroll batch',
      'Export payroll reports',
    ],
  },
  {
    roleId: 'department-manager',
    summary: 'Oversees department employees, attendance, approvals, and department-level payroll summaries.',
    responsibilities: [
      'Monitor employee attendance within the department',
      'Approve or reject overtime and leave requests',
      'Review department payroll summaries and employee records',
      'Generate department-specific reports',
    ],
    features: [
      { label: 'Attendance Monitoring', description: 'View and add time-in/time-out records for department staff.' },
      { label: 'Approve Overtime', description: 'Review pending overtime requests from department employees.' },
      { label: 'Approve Leave', description: 'Action leave requests submitted by department employees.' },
      { label: 'Department Payroll', description: 'View team size, monthly payroll cost, and overtime expenses.' },
      { label: 'Employee Records', description: 'Review employee profiles within the department.' },
      { label: 'Department Reports', description: 'Export attendance, overtime, leave, and payroll summaries.' },
    ],
    workflow: [
      'Monitor daily attendance for the team',
      'Review and approve overtime requests',
      'Review and approve leave requests',
      'Check department payroll summary and reports',
    ],
  },
  {
    roleId: 'employee',
    summary: 'Self-service portal for payslips, attendance, leave, and personal information.',
    responsibilities: [
      'View payslips and salary history',
      'Track personal attendance records',
      'Submit and manage leave requests',
      'Update personal contact information',
    ],
    features: [
      { label: 'Payslips', description: 'View and download payslips for each processed pay period.' },
      { label: 'Salary History', description: 'Track gross pay, deductions, and net pay over time.' },
      { label: 'Attendance', description: 'View personal time-in, time-out, and attendance status.' },
      { label: 'Leave Requests', description: 'Submit, track, and cancel leave requests.' },
      { label: 'Deductions & Allowances', description: 'View current pay component breakdown.' },
      { label: 'Personal Info', description: 'Update name, email, phone, and address details.' },
      { label: 'Documents', description: 'Download payslips, tax certificates, and employment documents.' },
    ],
    workflow: [
      'Check attendance and submit leave requests',
      'Review deductions and update personal info',
      'View payslips after payroll is processed',
      'Download payroll documents',
    ],
  },
]

export function getRoleGuide(roleId: RoleId): RoleGuide | undefined {
  return roleGuides.find((g) => g.roleId === roleId)
}
