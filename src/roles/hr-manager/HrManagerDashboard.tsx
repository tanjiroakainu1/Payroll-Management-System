import DashboardCard from '../../components/ui/DashboardCard'
import DashboardShell from '../../components/layout/DashboardShell'
import SectionHeading from '../../components/ui/SectionHeading'
import { useData } from '../../context/DataContext'
import { getRoleById } from '../../config/roles'

const role = getRoleById('hr-manager')!

export default function HrManagerDashboard() {
  const { data } = useData()
  const features = role.navItems.filter((item) => item.path !== role.basePath)

  return (
    <DashboardShell
      badge="HR Manager"
      title="HR Operations"
      description="Manage employee records, departments, benefits, leave, and HR reports."
      stats={[
        { label: 'Employees', value: data.employees.length },
        { label: 'Departments', value: data.departments.length },
        { label: 'Pending Leave', value: data.leaveRequests.filter((l) => l.status === 'pending').length },
        { label: 'Benefits', value: data.benefits.length },
      ]}
    >
      <SectionHeading title="Modules" description="Manage HR operations for your organization" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <DashboardCard
              key={item.path}
              title={item.label}
              description={`Manage ${item.label.toLowerCase()} for your organization`}
              icon={item.icon}
              to={item.path}
              accentClass="bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200/60"
            />
          ))}
      </div>
    </DashboardShell>
  )
}
