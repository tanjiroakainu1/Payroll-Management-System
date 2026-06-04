import { useData, useSessionDepartmentId } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatCard from '../../../components/ui/StatCard'
import { formatCurrency } from '../../../lib/format'

export default function DepartmentPayroll() {
  const { data, calculateNetPay } = useData()
  const deptId = useSessionDepartmentId()

  const deptEmployees = data.employees.filter(
    (e) => e.status === 'active' && (!deptId || e.departmentId === deptId),
  )
  const monthlyPayroll = deptEmployees.reduce((sum, e) => sum + calculateNetPay(e.id).net, 0)
  const overtimeCost = data.overtime
    .filter((o) => o.status === 'approved' && deptEmployees.some((e) => e.id === o.employeeId))
    .reduce((sum, o) => {
      const emp = data.employees.find((e) => e.id === o.employeeId)
      return sum + (emp ? (emp.baseSalary / 160) * o.hours * o.rate : 0)
    }, 0)

  return (
    <FeaturePage title="Department Payroll Summary" description="View payroll summaries and costs for your department.">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Employees" value={deptEmployees.length} />
        <StatCard label="Monthly Payroll (Net)" value={formatCurrency(monthlyPayroll)} />
        <StatCard label="Overtime Cost" value={formatCurrency(overtimeCost)} />
      </div>
    </FeaturePage>
  )
}
