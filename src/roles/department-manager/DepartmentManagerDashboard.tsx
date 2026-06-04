import DashboardCard from '../../components/ui/DashboardCard'
import DashboardShell from '../../components/layout/DashboardShell'
import SectionHeading from '../../components/ui/SectionHeading'
import { useData, useSessionDepartmentId } from '../../context/DataContext'
import { getRoleById } from '../../config/roles'

const role = getRoleById('department-manager')!

export default function DepartmentManagerDashboard() {
  const { data } = useData()
  const deptId = useSessionDepartmentId()
  const features = role.navItems.filter((item) => item.path !== role.basePath)

  const deptEmployees = data.employees.filter((e) => !deptId || e.departmentId === deptId)
  const deptEmployeeIds = new Set(deptEmployees.map((e) => e.id))

  return (
    <DashboardShell
      badge="Department Manager"
      title="Department Overview"
      description="Monitor attendance, approve requests, and review department payroll summaries."
      stats={[
        { label: 'Team Members', value: deptEmployees.length },
        { label: 'Pending Leave', value: data.leaveRequests.filter((l) => l.status === 'pending' && deptEmployeeIds.has(l.employeeId)).length },
        { label: 'Pending Overtime', value: data.overtime.filter((o) => o.status === 'pending' && deptEmployeeIds.has(o.employeeId)).length },
        { label: 'Attendance Today', value: data.attendance.filter((a) => deptEmployeeIds.has(a.employeeId)).length },
      ]}
    >
      <SectionHeading title="Modules" description="Manage your department team and approvals" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <DashboardCard
              key={item.path}
              title={item.label}
              description={`Manage ${item.label.toLowerCase()} for your team`}
              icon={item.icon}
              to={item.path}
              accentClass="bg-amber-100 text-amber-700 ring-1 ring-amber-200/60"
            />
          ))}
      </div>
    </DashboardShell>
  )
}
