import { useState } from 'react'
import { useData, useSessionDepartmentId } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import Button from '../../../components/ui/Button'
import { formatDate } from '../../../lib/format'

export default function ApproveLeave() {
  const { data, updateLeaveRequest, getEmployeeName } = useData()
  const deptId = useSessionDepartmentId()
  const [message, setMessage] = useState('')

  const deptEmployeeIds = new Set(
    data.employees.filter((e) => !deptId || e.departmentId === deptId).map((e) => e.id),
  )
  const deptLeave = data.leaveRequests.filter((l) => deptEmployeeIds.has(l.employeeId))

  return (
    <FeaturePage title="Approve Leave Requests" description="Review and approve leave requests from department employees." message={message}>
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Leave Type</th>
              <th>Dates</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {deptLeave.map((leave) => (
              <tr key={leave.id}>
                <td>{getEmployeeName(leave.employeeId)}</td>
                <td className="capitalize">{leave.leaveType}</td>
                <td>{formatDate(leave.startDate)} – {formatDate(leave.endDate)}</td>
                <td><StatusBadge status={leave.status} /></td>
                <td>
                  {leave.status === 'pending' && (
                    <div className="table-actions">
                      <Button variant="primary" onClick={() => { updateLeaveRequest(leave.id, { status: 'approved' }); setMessage('Leave approved.') }}>Approve</Button>
                      <Button variant="danger" onClick={() => { updateLeaveRequest(leave.id, { status: 'rejected' }); setMessage('Leave rejected.') }}>Reject</Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {deptLeave.length === 0 && (
              <TableEmptyRow colSpan={5} message="No leave requests to review." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
