import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { SearchInput } from '../../../components/ui/FormField'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import Button from '../../../components/ui/Button'
import { downloadTextFile } from '../../../lib/format'

export default function EmployeeRecords() {
  const { data, getDepartmentName, getPositionTitle, deleteEmployee } = useData()
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')

  const filtered = data.employees.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.employeeCode.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <FeaturePage
      title="Employee Records"
      description="View and manage all employee records in the organization."
      message={message}
      actions={[
        {
          label: 'Export',
          onClick: () => {
            downloadTextFile('employees.json', JSON.stringify(filtered, null, 2))
            setMessage('Employee records exported.')
          },
        },
      ]}
    >
      <SearchInput
        type="search"
        placeholder="Search by name or ID..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Position</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.employeeCode}</td>
                <td>{emp.name}</td>
                <td>{getDepartmentName(emp.departmentId)}</td>
                <td>{getPositionTitle(emp.positionId)}</td>
                <td><StatusBadge status={emp.status} /></td>
                <td>
                  <Button variant="danger" onClick={() => { deleteEmployee(emp.id); setMessage(`Deleted ${emp.name}.`) }}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <TableEmptyRow colSpan={6} message="No employees found." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
