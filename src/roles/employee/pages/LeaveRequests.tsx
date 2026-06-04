import { useState } from 'react'
import { useData, useSessionEmployee } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import Button from '../../../components/ui/Button'
import SectionHeading from '../../../components/ui/SectionHeading'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import { FormField, FormGrid, SelectInput, TextArea, TextInput } from '../../../components/ui/FormField'
import { formatDate } from '../../../lib/format'
import type { LeaveType } from '../../../types/entities'

export default function LeaveRequests() {
  const { data, addLeaveRequest, deleteLeaveRequest } = useData()
  const employee = useSessionEmployee()
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    leaveType: 'annual' as LeaveType,
    startDate: '',
    endDate: '',
    reason: '',
  })

  const myRequests = data.leaveRequests.filter((l) => l.employeeId === employee?.id)

  const submit = () => {
    if (!employee || !form.startDate || !form.endDate) {
      setMessage('Please fill in all required fields.')
      return
    }
    addLeaveRequest({ ...form, employeeId: employee.id })
    setForm({ leaveType: 'annual', startDate: '', endDate: '', reason: '' })
    setMessage('Leave request submitted successfully.')
  }

  return (
    <FeaturePage
      title="Leave Requests"
      description="Submit and track your leave requests."
      message={message}
      actions={[{ label: 'Submit Request', onClick: submit, variant: 'primary' }]}
    >
      <FormGrid>
        <FormField label="Leave Type">
          <SelectInput value={form.leaveType} onChange={(e) => setForm({ ...form, leaveType: e.target.value as LeaveType })}>
            <option value="annual">Annual Leave</option>
            <option value="sick">Sick Leave</option>
            <option value="emergency">Emergency Leave</option>
          </SelectInput>
        </FormField>
        <FormField label="Start Date">
          <TextInput type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
        </FormField>
        <FormField label="End Date">
          <TextInput type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
        </FormField>
        <FormField label="Reason" className="sm:col-span-2">
          <TextArea value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
        </FormField>
      </FormGrid>

      <SectionHeading title="My Requests" />
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Dates</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {myRequests.map((leave) => (
              <tr key={leave.id}>
                <td className="capitalize">{leave.leaveType}</td>
                <td>{formatDate(leave.startDate)} – {formatDate(leave.endDate)}</td>
                <td><StatusBadge status={leave.status} /></td>
                <td>
                  {leave.status === 'pending' && (
                    <Button variant="danger" onClick={() => { deleteLeaveRequest(leave.id); setMessage('Request cancelled.') }}>Cancel</Button>
                  )}
                </td>
              </tr>
            ))}
            {myRequests.length === 0 && (
              <TableEmptyRow colSpan={4} message="No leave requests yet. Submit one above." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
