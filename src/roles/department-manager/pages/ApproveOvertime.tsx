import { useState } from 'react'
import { useData, useSessionDepartmentId } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import Button from '../../../components/ui/Button'
import { formatDate } from '../../../lib/format'

export default function ApproveOvertime() {
  const { data, updateOvertime, getEmployeeName } = useData()
  const deptId = useSessionDepartmentId()
  const [message, setMessage] = useState('')

  const deptEmployeeIds = new Set(
    data.employees.filter((e) => !deptId || e.departmentId === deptId).map((e) => e.id),
  )
  const deptOvertime = data.overtime.filter((o) => deptEmployeeIds.has(o.employeeId))

  return (
    <FeaturePage title="Approve Overtime Requests" description="Review and approve overtime requests from department employees." message={message}>
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Date</th>
              <th>Hours</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {deptOvertime.map((ot) => (
              <tr key={ot.id}>
                <td>{getEmployeeName(ot.employeeId)}</td>
                <td>{formatDate(ot.date)}</td>
                <td>{ot.hours} hrs</td>
                <td><StatusBadge status={ot.status} /></td>
                <td>
                  {ot.status === 'pending' && (
                    <div className="table-actions">
                      <Button variant="primary" onClick={() => { updateOvertime(ot.id, { status: 'approved' }); setMessage('Overtime approved.') }}>Approve</Button>
                      <Button variant="danger" onClick={() => { updateOvertime(ot.id, { status: 'rejected' }); setMessage('Overtime rejected.') }}>Reject</Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {deptOvertime.length === 0 && (
              <TableEmptyRow colSpan={5} message="No overtime requests to review." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
