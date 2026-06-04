import DashboardCard from '../../components/ui/DashboardCard'
import DashboardShell from '../../components/layout/DashboardShell'
import SectionHeading from '../../components/ui/SectionHeading'
import { useData, useSessionEmployee } from '../../context/DataContext'
import { getRoleById } from '../../config/roles'
import { formatCurrency } from '../../lib/format'

const role = getRoleById('employee')!

export default function EmployeeDashboard() {
  const { data, calculateNetPay } = useData()
  const employee = useSessionEmployee()
  const features = role.navItems.filter((item) => item.path !== role.basePath)

  const netPay = employee ? calculateNetPay(employee.id).net : 0

  return (
    <DashboardShell
      badge="Employee Portal"
      title={employee ? `Welcome, ${employee.name}` : 'Employee Dashboard'}
      description="View payslips, salary history, attendance, and manage leave requests."
      stats={[
        { label: 'Net Pay (Est.)', value: formatCurrency(netPay) },
        { label: 'Payslips', value: data.payslips.filter((p) => p.employeeId === employee?.id).length },
        { label: 'Pending Leave', value: data.leaveRequests.filter((l) => l.employeeId === employee?.id && l.status === 'pending').length },
        { label: 'Attendance', value: data.attendance.filter((a) => a.employeeId === employee?.id).length },
      ]}
    >
      <SectionHeading title="Modules" description="Your personal payroll and HR self-service tools" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <DashboardCard
              key={item.path}
              title={item.label}
              description={`View and manage ${item.label.toLowerCase()}`}
              icon={item.icon}
              to={item.path}
              accentClass="bg-slate-600 text-white ring-1 ring-slate-500/60"
            />
          ))}
      </div>
    </DashboardShell>
  )
}
