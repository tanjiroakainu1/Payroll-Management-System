import DashboardCard from '../../components/ui/DashboardCard'
import DashboardShell from '../../components/layout/DashboardShell'
import SectionHeading from '../../components/ui/SectionHeading'
import { useData } from '../../context/DataContext'
import { getRoleById } from '../../config/roles'
import { formatCurrency } from '../../lib/format'

const role = getRoleById('super-admin')!

export default function SuperAdminDashboard() {
  const { data } = useData()
  const features = role.navItems.filter((item) => item.path !== role.basePath)

  return (
    <DashboardShell
      badge="Super Admin"
      title="System Overview"
      description="Full system access — manage users, roles, payroll settings, and organization-wide reports."
      stats={[
        { label: 'Users', value: data.users.length, hint: `${data.users.filter((u) => u.status === 'active').length} active` },
        { label: 'Employees', value: data.employees.length },
        { label: 'Payroll Runs', value: data.payrollRuns.length },
        { label: 'Total Payroll', value: formatCurrency(data.payrollRuns.reduce((s, r) => s + r.totalAmount, 0)) },
      ]}
    >
      <SectionHeading title="Modules" description="Manage every area of the system" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <DashboardCard
              key={item.path}
              title={item.label}
              description={`Manage ${item.label.toLowerCase()} across the organization`}
              icon={item.icon}
              to={item.path}
              accentClass="bg-primary-100 text-primary-700 ring-1 ring-primary-200/60"
            />
        ))}
      </div>
    </DashboardShell>
  )
}
