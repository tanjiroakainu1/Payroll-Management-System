import { useData, useSessionDepartmentId } from '../../../context/DataContext'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'

export default function DepartmentEmployeeRecords() {
  const { data, getPositionTitle } = useData()
  const deptId = useSessionDepartmentId()

  const deptEmployees = data.employees.filter((e) => !deptId || e.departmentId === deptId)

  return (
    <FeaturePage title="Department Employee Records" description="Review employee records within your department.">
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Position</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {deptEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.employeeCode}</td>
                <td>{emp.name}</td>
                <td>{getPositionTitle(emp.positionId)}</td>
                <td><StatusBadge status={emp.status} /></td>
              </tr>
            ))}
            {deptEmployees.length === 0 && (
              <TableEmptyRow colSpan={4} message="No employees in this department." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
