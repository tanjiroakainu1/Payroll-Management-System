import DashboardCard from '../../components/ui/DashboardCard'
import DashboardShell from '../../components/layout/DashboardShell'
import SectionHeading from '../../components/ui/SectionHeading'
import { useData } from '../../context/DataContext'
import { getRoleById } from '../../config/roles'
import { formatCurrency } from '../../lib/format'

const role = getRoleById('payroll-officer')!

export default function PayrollOfficerDashboard() {
  const { data } = useData()
  const features = role.navItems.filter((item) => item.path !== role.basePath)

  return (
    <DashboardShell
      badge="Payroll Officer"
      title="Payroll Center"
      description="Process payroll, calculate salaries, manage deductions, and generate payslips."
      stats={[
        { label: 'Pending Approval', value: data.payrollRuns.filter((r) => r.status === 'pending_approval').length },
        { label: 'Payslips', value: data.payslips.length },
        { label: 'Overtime Records', value: data.overtime.length },
        { label: 'Last Run Total', value: formatCurrency(data.payrollRuns.at(-1)?.totalAmount ?? 0) },
      ]}
    >
      <SectionHeading title="Modules" description="Run payroll operations and generate reports" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <DashboardCard
              key={item.path}
              title={item.label}
              description={`Run ${item.label.toLowerCase()} operations`}
              icon={item.icon}
              to={item.path}
              accentClass="bg-blue-100 text-blue-700 ring-1 ring-blue-200/60"
            />
          ))}
      </div>
    </DashboardShell>
  )
}
