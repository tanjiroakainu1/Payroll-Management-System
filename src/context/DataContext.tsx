import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { RoleId } from '../types'
import type {
  Allowance,
  AppData,
  AttendanceRecord,
  Benefit,
  Company,
  Deduction,
  Department,
  Document,
  Employee,
  LeaveRequest,
  OvertimeRecord,
  PayrollRun,
  PayrollSettings,
  Payslip,
  Position,
  Session,
  User,
} from '../types/entities'
import { createId } from '../lib/id'
import {
  buildSessionFromUser,
  DEMO_PASSWORD,
  getActiveUserForRole,
  getSeedPasswordForEmail,
  type LoginResult,
  type RegisterInput,
  type RegisterResult,
} from '../lib/auth'
import { seedData } from '../lib/seed'
import {
  exportAllData,
  importAllData,
  loadFromStorage,
  removeFromStorage,
  saveToStorage,
  STORAGE_KEYS,
} from '../lib/storage'

function loadData(): AppData {
  const stored = loadFromStorage(STORAGE_KEYS.data, seedData)
  return {
    ...stored,
    users: stored.users.map((user) => ({
      ...user,
      password: user.password ?? getSeedPasswordForEmail(user.email) ?? DEMO_PASSWORD,
    })),
  }
}

function loadSession(): Session | null {
  return loadFromStorage<Session | null>(STORAGE_KEYS.session, null)
}

interface DataContextValue {
  data: AppData
  session: Session | null
  setSession: (session: Session | null) => void
  login: (email: string, password: string) => LoginResult
  register: (input: RegisterInput) => RegisterResult
  logout: () => void
  loginByRole: (roleId: RoleId) => LoginResult
  exportBackup: () => string
  importBackup: (json: string) => boolean

  // Users
  addUser: (user: Omit<User, 'id'>) => User
  updateUser: (id: string, updates: Partial<User>) => void
  deleteUser: (id: string) => void

  // Employees
  addEmployee: (employee: Omit<Employee, 'id'>) => Employee
  updateEmployee: (id: string, updates: Partial<Employee>) => void
  deleteEmployee: (id: string) => void

  // Departments
  addDepartment: (department: Omit<Department, 'id'>) => Department
  updateDepartment: (id: string, updates: Partial<Department>) => void
  deleteDepartment: (id: string) => void

  // Positions
  addPosition: (position: Omit<Position, 'id'>) => Position
  updatePosition: (id: string, updates: Partial<Position>) => void
  deletePosition: (id: string) => void

  // Benefits
  addBenefit: (benefit: Omit<Benefit, 'id'>) => Benefit
  updateBenefit: (id: string, updates: Partial<Benefit>) => void
  deleteBenefit: (id: string) => void
  enrollBenefit: (employeeId: string, benefitId: string) => void
  unenrollBenefit: (enrollmentId: string) => void

  // Leave
  addLeaveRequest: (request: Omit<LeaveRequest, 'id' | 'status'>) => LeaveRequest
  updateLeaveRequest: (id: string, updates: Partial<LeaveRequest>) => void
  deleteLeaveRequest: (id: string) => void

  // Attendance
  addAttendance: (record: Omit<AttendanceRecord, 'id'>) => AttendanceRecord
  updateAttendance: (id: string, updates: Partial<AttendanceRecord>) => void
  deleteAttendance: (id: string) => void

  // Overtime
  addOvertime: (record: Omit<OvertimeRecord, 'id' | 'status'>) => OvertimeRecord
  updateOvertime: (id: string, updates: Partial<OvertimeRecord>) => void
  deleteOvertime: (id: string) => void

  // Deductions & Allowances
  addDeduction: (deduction: Omit<Deduction, 'id'>) => Deduction
  updateDeduction: (id: string, updates: Partial<Deduction>) => void
  deleteDeduction: (id: string) => void
  addAllowance: (allowance: Omit<Allowance, 'id'>) => Allowance
  updateAllowance: (id: string, updates: Partial<Allowance>) => void
  deleteAllowance: (id: string) => void

  // Payroll
  addPayrollRun: (run: Omit<PayrollRun, 'id' | 'createdAt'>) => PayrollRun
  updatePayrollRun: (id: string, updates: Partial<PayrollRun>) => void
  deletePayrollRun: (id: string) => void
  processPayroll: (period: string) => PayrollRun
  generatePayslips: (payrollRunId: string) => Payslip[]
  addPayslip: (payslip: Omit<Payslip, 'id'>) => Payslip

  // Documents
  addDocument: (doc: Omit<Document, 'id'>) => Document
  deleteDocument: (id: string) => void

  // Settings
  updateCompany: (updates: Partial<Company>) => void
  updatePayrollSettings: (updates: Partial<PayrollSettings>) => void

  // Helpers
  getDepartmentName: (id: string) => string
  getPositionTitle: (id: string) => string
  getEmployeeName: (id: string) => string
  calculateGrossPay: (employeeId: string) => number
  calculateNetPay: (employeeId: string) => { gross: number; deductions: number; net: number }
}

const DataContext = createContext<DataContextValue | null>(null)

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(loadData)
  const [session, setSessionState] = useState<Session | null>(loadSession)

  const persistData = useCallback((next: AppData) => {
    setData(next)
    saveToStorage(STORAGE_KEYS.data, next)
  }, [])

  const patchData = useCallback(
    (updater: (prev: AppData) => AppData) => {
      setData((prev) => {
        const next = updater(prev)
        saveToStorage(STORAGE_KEYS.data, next)
        return next
      })
    },
    [],
  )

  const setSession = useCallback((next: Session | null) => {
    setSessionState(next)
    if (next) saveToStorage(STORAGE_KEYS.session, next)
    else removeFromStorage(STORAGE_KEYS.session)
  }, [])

  const loginWithUser = useCallback(
    (user: User): LoginResult => {
      if (user.status !== 'active') return { success: false, error: 'Account is inactive.' }
      setSession(buildSessionFromUser(user, data.employees))
      return { success: true, roleId: user.roleId }
    },
    [data.employees, setSession],
  )

  const login = useCallback(
    (email: string, password: string): LoginResult => {
      const normalized = email.trim().toLowerCase()
      const user = data.users.find((u) => u.email.toLowerCase() === normalized)
      if (!user) return { success: false, error: 'Invalid email or password.' }
      if (user.password !== password) return { success: false, error: 'Invalid email or password.' }
      return loginWithUser(user)
    },
    [data.users, loginWithUser],
  )

  const register = useCallback(
    (input: RegisterInput): RegisterResult => {
      const normalized = input.email.trim().toLowerCase()
      if (!input.name.trim()) return { success: false, error: 'Name is required.' }
      if (!normalized) return { success: false, error: 'Email is required.' }
      if (input.password.length < 6) return { success: false, error: 'Password must be at least 6 characters.' }
      if (data.users.some((u) => u.email.toLowerCase() === normalized)) {
        return { success: false, error: 'Email is already registered.' }
      }

      const created: User = {
        id: createId('user'),
        name: input.name.trim(),
        email: normalized,
        password: input.password,
        roleId: input.roleId,
        status: 'active',
      }

      patchData((prev) => ({ ...prev, users: [...prev.users, created] }))
      setSession(buildSessionFromUser(created, data.employees))
      return { success: true, roleId: created.roleId }
    },
    [data.employees, data.users, patchData, setSession],
  )

  const logout = useCallback(() => {
    setSession(null)
  }, [setSession])

  const loginByRole = useCallback(
    (roleId: RoleId): LoginResult => {
      const user = getActiveUserForRole(data.users, roleId)
      if (!user) return { success: false, error: 'No active account found for this role.' }
      return login(user.email, user.password)
    },
    [data.users, login],
  )

  const exportBackup = useCallback(() => exportAllData(data, session), [data, session])

  const importBackup = useCallback(
    (json: string) => {
      const result = importAllData(json)
      if (!result) return false
      persistData(result.data)
      setSession(result.session)
      return true
    },
    [persistData, setSession],
  )

  const getDepartmentName = useCallback(
    (id: string) => data.departments.find((d) => d.id === id)?.name ?? 'Unknown',
    [data.departments],
  )

  const getPositionTitle = useCallback(
    (id: string) => data.positions.find((p) => p.id === id)?.title ?? 'Unknown',
    [data.positions],
  )

  const getEmployeeName = useCallback(
    (id: string) => data.employees.find((e) => e.id === id)?.name ?? 'Unknown',
    [data.employees],
  )

  const calculateGrossPay = useCallback(
    (employeeId: string) => {
      const employee = data.employees.find((e) => e.id === employeeId)
      if (!employee) return 0
      const overtimePay = data.overtime
        .filter((o) => o.employeeId === employeeId && o.status === 'approved')
        .reduce((sum, o) => sum + (employee.baseSalary / 160) * o.hours * o.rate, 0)
      const allowanceTotal = data.allowances.reduce((sum, a) => sum + a.amount, 0)
      return employee.baseSalary + overtimePay + allowanceTotal
    },
    [data],
  )

  const calculateNetPay = useCallback(
    (employeeId: string) => {
      const gross = calculateGrossPay(employeeId)
      const employee = data.employees.find((e) => e.id === employeeId)
      if (!employee) return { gross: 0, deductions: 0, net: 0 }

      let deductions = 0
      for (const ded of data.deductions) {
        deductions += ded.type === 'percentage' ? gross * (ded.value / 100) : ded.value
      }
      const net = Math.max(0, gross - deductions)
      return { gross: Math.round(gross * 100) / 100, deductions: Math.round(deductions * 100) / 100, net: Math.round(net * 100) / 100 }
    },
    [calculateGrossPay, data],
  )

  const value = useMemo<DataContextValue>(
    () => ({
      data,
      session,
      setSession,
      login,
      register,
      logout,
      loginByRole,
      exportBackup,
      importBackup,
      getDepartmentName,
      getPositionTitle,
      getEmployeeName,
      calculateGrossPay,
      calculateNetPay,

      addUser: (user) => {
        const created = {
          ...user,
          id: createId('user'),
          password: user.password || DEMO_PASSWORD,
        }
        patchData((prev) => ({ ...prev, users: [...prev.users, created] }))
        return created
      },
      updateUser: (id, updates) => {
        patchData((prev) => ({
          ...prev,
          users: prev.users.map((u) => (u.id === id ? { ...u, ...updates } : u)),
        }))
      },
      deleteUser: (id) => {
        patchData((prev) => ({ ...prev, users: prev.users.filter((u) => u.id !== id) }))
      },

      addEmployee: (employee) => {
        const created = { ...employee, id: createId('emp') }
        patchData((prev) => ({ ...prev, employees: [...prev.employees, created] }))
        return created
      },
      updateEmployee: (id, updates) => {
        patchData((prev) => ({
          ...prev,
          employees: prev.employees.map((e) => (e.id === id ? { ...e, ...updates } : e)),
        }))
      },
      deleteEmployee: (id) => {
        patchData((prev) => ({
          ...prev,
          employees: prev.employees.filter((e) => e.id !== id),
          benefitEnrollments: prev.benefitEnrollments.filter((b) => b.employeeId !== id),
        }))
      },

      addDepartment: (department) => {
        const created = { ...department, id: createId('dept') }
        patchData((prev) => ({ ...prev, departments: [...prev.departments, created] }))
        return created
      },
      updateDepartment: (id, updates) => {
        patchData((prev) => ({
          ...prev,
          departments: prev.departments.map((d) => (d.id === id ? { ...d, ...updates } : d)),
        }))
      },
      deleteDepartment: (id) => {
        patchData((prev) => ({ ...prev, departments: prev.departments.filter((d) => d.id !== id) }))
      },

      addPosition: (position) => {
        const created = { ...position, id: createId('pos') }
        patchData((prev) => ({ ...prev, positions: [...prev.positions, created] }))
        return created
      },
      updatePosition: (id, updates) => {
        patchData((prev) => ({
          ...prev,
          positions: prev.positions.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        }))
      },
      deletePosition: (id) => {
        patchData((prev) => ({ ...prev, positions: prev.positions.filter((p) => p.id !== id) }))
      },

      addBenefit: (benefit) => {
        const created = { ...benefit, id: createId('ben') }
        patchData((prev) => ({ ...prev, benefits: [...prev.benefits, created] }))
        return created
      },
      updateBenefit: (id, updates) => {
        patchData((prev) => ({
          ...prev,
          benefits: prev.benefits.map((b) => (b.id === id ? { ...b, ...updates } : b)),
        }))
      },
      deleteBenefit: (id) => {
        patchData((prev) => ({
          ...prev,
          benefits: prev.benefits.filter((b) => b.id !== id),
          benefitEnrollments: prev.benefitEnrollments.filter((e) => e.benefitId !== id),
        }))
      },
      enrollBenefit: (employeeId, benefitId) => {
        const exists = data.benefitEnrollments.some(
          (e) => e.employeeId === employeeId && e.benefitId === benefitId,
        )
        if (exists) return
        patchData((prev) => ({
          ...prev,
          benefitEnrollments: [
            ...prev.benefitEnrollments,
            { id: createId('be'), employeeId, benefitId },
          ],
        }))
      },
      unenrollBenefit: (enrollmentId) => {
        patchData((prev) => ({
          ...prev,
          benefitEnrollments: prev.benefitEnrollments.filter((e) => e.id !== enrollmentId),
        }))
      },

      addLeaveRequest: (request) => {
        const created = { ...request, id: createId('leave'), status: 'pending' as const }
        patchData((prev) => ({ ...prev, leaveRequests: [...prev.leaveRequests, created] }))
        return created
      },
      updateLeaveRequest: (id, updates) => {
        patchData((prev) => ({
          ...prev,
          leaveRequests: prev.leaveRequests.map((l) => (l.id === id ? { ...l, ...updates } : l)),
        }))
      },
      deleteLeaveRequest: (id) => {
        patchData((prev) => ({
          ...prev,
          leaveRequests: prev.leaveRequests.filter((l) => l.id !== id),
        }))
      },

      addAttendance: (record) => {
        const created = { ...record, id: createId('att') }
        patchData((prev) => ({ ...prev, attendance: [...prev.attendance, created] }))
        return created
      },
      updateAttendance: (id, updates) => {
        patchData((prev) => ({
          ...prev,
          attendance: prev.attendance.map((a) => (a.id === id ? { ...a, ...updates } : a)),
        }))
      },
      deleteAttendance: (id) => {
        patchData((prev) => ({ ...prev, attendance: prev.attendance.filter((a) => a.id !== id) }))
      },

      addOvertime: (record) => {
        const created = { ...record, id: createId('ot'), status: 'pending' as const }
        patchData((prev) => ({ ...prev, overtime: [...prev.overtime, created] }))
        return created
      },
      updateOvertime: (id, updates) => {
        patchData((prev) => ({
          ...prev,
          overtime: prev.overtime.map((o) => (o.id === id ? { ...o, ...updates } : o)),
        }))
      },
      deleteOvertime: (id) => {
        patchData((prev) => ({ ...prev, overtime: prev.overtime.filter((o) => o.id !== id) }))
      },

      addDeduction: (deduction) => {
        const created = { ...deduction, id: createId('ded') }
        patchData((prev) => ({ ...prev, deductions: [...prev.deductions, created] }))
        return created
      },
      updateDeduction: (id, updates) => {
        patchData((prev) => ({
          ...prev,
          deductions: prev.deductions.map((d) => (d.id === id ? { ...d, ...updates } : d)),
        }))
      },
      deleteDeduction: (id) => {
        patchData((prev) => ({ ...prev, deductions: prev.deductions.filter((d) => d.id !== id) }))
      },
      addAllowance: (allowance) => {
        const created = { ...allowance, id: createId('all') }
        patchData((prev) => ({ ...prev, allowances: [...prev.allowances, created] }))
        return created
      },
      updateAllowance: (id, updates) => {
        patchData((prev) => ({
          ...prev,
          allowances: prev.allowances.map((a) => (a.id === id ? { ...a, ...updates } : a)),
        }))
      },
      deleteAllowance: (id) => {
        patchData((prev) => ({ ...prev, allowances: prev.allowances.filter((a) => a.id !== id) }))
      },

      addPayrollRun: (run) => {
        const created = { ...run, id: createId('pr'), createdAt: new Date().toISOString() }
        patchData((prev) => ({ ...prev, payrollRuns: [...prev.payrollRuns, created] }))
        return created
      },
      updatePayrollRun: (id, updates) => {
        patchData((prev) => ({
          ...prev,
          payrollRuns: prev.payrollRuns.map((r) => (r.id === id ? { ...r, ...updates } : r)),
        }))
      },
      deletePayrollRun: (id) => {
        patchData((prev) => ({
          ...prev,
          payrollRuns: prev.payrollRuns.filter((r) => r.id !== id),
          payslips: prev.payslips.filter((p) => p.payrollRunId !== id),
        }))
      },
      processPayroll: (period) => {
        const activeEmployees = data.employees.filter((e) => e.status === 'active')
        let totalAmount = 0
        const runId = createId('pr')
        const payslips: Payslip[] = activeEmployees.map((emp) => {
          const { gross, deductions, net } = calculateNetPay(emp.id)
          totalAmount += net
          return {
            id: createId('ps'),
            employeeId: emp.id,
            payrollRunId: runId,
            period,
            grossPay: gross,
            deductions,
            netPay: net,
            status: 'generated' as const,
          }
        })
        const run: PayrollRun = {
          id: runId,
          period,
          employeeCount: activeEmployees.length,
          totalAmount: Math.round(totalAmount * 100) / 100,
          status: 'pending_approval',
          createdAt: new Date().toISOString(),
        }
        patchData((prev) => ({
          ...prev,
          payrollRuns: [...prev.payrollRuns, run],
          payslips: [...prev.payslips, ...payslips],
        }))
        return run
      },
      generatePayslips: (payrollRunId) => {
        const run = data.payrollRuns.find((r) => r.id === payrollRunId)
        if (!run) return []
        const existing = data.payslips.filter((p) => p.payrollRunId === payrollRunId)
        if (existing.length > 0) return existing

        const activeEmployees = data.employees.filter((e) => e.status === 'active')
        const payslips: Payslip[] = activeEmployees.map((emp) => {
          const { gross, deductions, net } = calculateNetPay(emp.id)
          return {
            id: createId('ps'),
            employeeId: emp.id,
            payrollRunId,
            period: run.period,
            grossPay: gross,
            deductions,
            netPay: net,
            status: 'generated' as const,
          }
        })
        patchData((prev) => ({ ...prev, payslips: [...prev.payslips, ...payslips] }))
        return payslips
      },
      addPayslip: (payslip) => {
        const created = { ...payslip, id: createId('ps') }
        patchData((prev) => ({ ...prev, payslips: [...prev.payslips, created] }))
        return created
      },

      addDocument: (doc) => {
        const created = { ...doc, id: createId('doc') }
        patchData((prev) => ({ ...prev, documents: [...prev.documents, created] }))
        return created
      },
      deleteDocument: (id) => {
        patchData((prev) => ({ ...prev, documents: prev.documents.filter((d) => d.id !== id) }))
      },

      updateCompany: (updates) => {
        patchData((prev) => ({ ...prev, company: { ...prev.company, ...updates } }))
      },
      updatePayrollSettings: (updates) => {
        patchData((prev) => ({
          ...prev,
          payrollSettings: { ...prev.payrollSettings, ...updates },
        }))
      },
    }),
    [
      data,
      session,
      setSession,
      login,
      register,
      logout,
      loginByRole,
      exportBackup,
      importBackup,
      patchData,
      getDepartmentName,
      getPositionTitle,
      getEmployeeName,
      calculateGrossPay,
      calculateNetPay,
    ],
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}

export function useSessionEmployee() {
  const { data, session } = useData()
  if (!session?.employeeId) return null
  return data.employees.find((e) => e.id === session.employeeId) ?? null
}

export function useSessionDepartmentId() {
  const { session } = useData()
  return session?.departmentId ?? null
}
