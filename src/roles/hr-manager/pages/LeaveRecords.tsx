import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import Button from '../../../components/ui/Button'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import { formatDate, downloadTextFile } from '../../../lib/format'

export default function LeaveRecords() {
  const { data, getEmployeeName, updateLeaveRequest, deleteLeaveRequest } = useData()
  const [message, setMessage] = useState('')

  return (
    <FeaturePage
      title="Leave Records"
      description="Track and manage employee leave records across the organization."
      message={message}
      actions={[{ label: 'Export', onClick: () => { downloadTextFile('leave-records.json', JSON.stringify(data.leaveRequests, null, 2)); setMessage('Exported.') } }]}
    >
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
            {data.leaveRequests.map((leave) => (
              <tr key={leave.id}>
                <td>{getEmployeeName(leave.employeeId)}</td>
                <td className="capitalize">{leave.leaveType}</td>
                <td>{formatDate(leave.startDate)} – {formatDate(leave.endDate)}</td>
                <td><StatusBadge status={leave.status} /></td>
                <td>
                  <div className="table-actions">
                    {leave.status === 'pending' && (
                      <>
                        <Button variant="primary" onClick={() => { updateLeaveRequest(leave.id, { status: 'approved' }); setMessage('Leave approved.') }}>Approve</Button>
                        <Button variant="danger" onClick={() => { updateLeaveRequest(leave.id, { status: 'rejected' }); setMessage('Leave rejected.') }}>Reject</Button>
                      </>
                    )}
                    <Button variant="ghost" onClick={() => { deleteLeaveRequest(leave.id); setMessage('Leave deleted.') }}>Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
            {data.leaveRequests.length === 0 && (
              <TableEmptyRow colSpan={5} message="No leave records found." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
