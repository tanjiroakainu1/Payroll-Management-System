import { Navigate, Route, Routes } from 'react-router-dom'
import GuestRoute from '../components/auth/GuestRoute'
import ProtectedRoute from '../components/auth/ProtectedRoute'
import RoleLayout from '../components/layout/RoleLayout'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'

// Super Admin
import SuperAdminDashboard from '../roles/super-admin/SuperAdminDashboard'
import UserManagement from '../roles/super-admin/pages/UserManagement'
import RoleManagement from '../roles/super-admin/pages/RoleManagement'
import PayrollSettings from '../roles/super-admin/pages/PayrollSettings'
import CompanyInfo from '../roles/super-admin/pages/CompanyInfo'
import PayrollRecords from '../roles/super-admin/pages/PayrollRecords'
import SystemReports from '../roles/super-admin/pages/SystemReports'
import BackupRestore from '../roles/super-admin/pages/BackupRestore'

// HR Manager
import HrManagerDashboard from '../roles/hr-manager/HrManagerDashboard'
import EmployeeRecords from '../roles/hr-manager/pages/EmployeeRecords'
import RegisterEmployee from '../roles/hr-manager/pages/RegisterEmployee'
import UpdateEmployee from '../roles/hr-manager/pages/UpdateEmployee'
import Departments from '../roles/hr-manager/pages/Departments'
import Positions from '../roles/hr-manager/pages/Positions'
import Benefits from '../roles/hr-manager/pages/Benefits'
import LeaveRecords from '../roles/hr-manager/pages/LeaveRecords'
import HrReports from '../roles/hr-manager/pages/HrReports'

// Payroll Officer
import PayrollOfficerDashboard from '../roles/payroll-officer/PayrollOfficerDashboard'
import ProcessPayroll from '../roles/payroll-officer/pages/ProcessPayroll'
import SalaryCalculation from '../roles/payroll-officer/pages/SalaryCalculation'
import OvertimeRecords from '../roles/payroll-officer/pages/OvertimeRecords'
import DeductionsAllowances from '../roles/payroll-officer/pages/DeductionsAllowances'
import GeneratePayslips from '../roles/payroll-officer/pages/GeneratePayslips'
import ApprovePayroll from '../roles/payroll-officer/pages/ApprovePayroll'
import PayrollReports from '../roles/payroll-officer/pages/PayrollReports'

// Department Manager
import DepartmentManagerDashboard from '../roles/department-manager/DepartmentManagerDashboard'
import AttendanceMonitor from '../roles/department-manager/pages/AttendanceMonitor'
import ApproveOvertime from '../roles/department-manager/pages/ApproveOvertime'
import ApproveLeave from '../roles/department-manager/pages/ApproveLeave'
import DepartmentPayroll from '../roles/department-manager/pages/DepartmentPayroll'
import DepartmentEmployeeRecords from '../roles/department-manager/pages/DepartmentEmployeeRecords'
import DepartmentReports from '../roles/department-manager/pages/DepartmentReports'

// Employee
import EmployeeDashboard from '../roles/employee/EmployeeDashboard'
import Payslips from '../roles/employee/pages/Payslips'
import SalaryHistory from '../roles/employee/pages/SalaryHistory'
import AttendanceRecords from '../roles/employee/pages/AttendanceRecords'
import LeaveRequests from '../roles/employee/pages/LeaveRequests'
import EmployeeDeductionsAllowances from '../roles/employee/pages/EmployeeDeductionsAllowances'
import PersonalInfo from '../roles/employee/pages/PersonalInfo'
import DownloadDocuments from '../roles/employee/pages/DownloadDocuments'

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <GuestRoute>
            <HomePage />
          </GuestRoute>
        }
      />

      <Route
        path="/login"
        element={
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        }
      />
      <Route
        path="/register"
        element={
          <GuestRoute>
            <RegisterPage />
          </GuestRoute>
        }
      />

      <Route
        path="/super-admin"
        element={
          <ProtectedRoute roleId="super-admin">
            <RoleLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<SuperAdminDashboard />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="roles" element={<RoleManagement />} />
        <Route path="payroll-settings" element={<PayrollSettings />} />
        <Route path="company-info" element={<CompanyInfo />} />
        <Route path="payroll-records" element={<PayrollRecords />} />
        <Route path="reports" element={<SystemReports />} />
        <Route path="backup-restore" element={<BackupRestore />} />
      </Route>

      <Route
        path="/hr-manager"
        element={
          <ProtectedRoute roleId="hr-manager">
            <RoleLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<HrManagerDashboard />} />
        <Route path="employees" element={<EmployeeRecords />} />
        <Route path="register-employee" element={<RegisterEmployee />} />
        <Route path="update-employee" element={<UpdateEmployee />} />
        <Route path="departments" element={<Departments />} />
        <Route path="positions" element={<Positions />} />
        <Route path="benefits" element={<Benefits />} />
        <Route path="leave-records" element={<LeaveRecords />} />
        <Route path="reports" element={<HrReports />} />
      </Route>

      <Route
        path="/payroll-officer"
        element={
          <ProtectedRoute roleId="payroll-officer">
            <RoleLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<PayrollOfficerDashboard />} />
        <Route path="process-payroll" element={<ProcessPayroll />} />
        <Route path="salary-calculation" element={<SalaryCalculation />} />
        <Route path="overtime" element={<OvertimeRecords />} />
        <Route path="deductions-allowances" element={<DeductionsAllowances />} />
        <Route path="generate-payslips" element={<GeneratePayslips />} />
        <Route path="approve-payroll" element={<ApprovePayroll />} />
        <Route path="reports" element={<PayrollReports />} />
      </Route>

      <Route
        path="/department-manager"
        element={
          <ProtectedRoute roleId="department-manager">
            <RoleLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DepartmentManagerDashboard />} />
        <Route path="attendance" element={<AttendanceMonitor />} />
        <Route path="approve-overtime" element={<ApproveOvertime />} />
        <Route path="approve-leave" element={<ApproveLeave />} />
        <Route path="department-payroll" element={<DepartmentPayroll />} />
        <Route path="employees" element={<DepartmentEmployeeRecords />} />
        <Route path="reports" element={<DepartmentReports />} />
      </Route>

      <Route
        path="/employee"
        element={
          <ProtectedRoute roleId="employee">
            <RoleLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<EmployeeDashboard />} />
        <Route path="payslips" element={<Payslips />} />
        <Route path="salary-history" element={<SalaryHistory />} />
        <Route path="attendance" element={<AttendanceRecords />} />
        <Route path="leave-requests" element={<LeaveRequests />} />
        <Route path="deductions-allowances" element={<EmployeeDeductionsAllowances />} />
        <Route path="personal-info" element={<PersonalInfo />} />
        <Route path="documents" element={<DownloadDocuments />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
