import { useState } from 'react'
import { useData, useSessionDepartmentId } from '../../../context/DataContext'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { FormField, FormGrid, SelectInput, TextInput } from '../../../components/ui/FormField'

export default function AttendanceMonitor() {
  const { data, addAttendance, getEmployeeName } = useData()
  const deptId = useSessionDepartmentId()
  const [message, setMessage] = useState('')

  const deptEmployees = data.employees.filter((e) => !deptId || e.departmentId === deptId)
  const deptAttendance = data.attendance.filter((a) =>
    deptEmployees.some((e) => e.id === a.employeeId),
  )

  const [form, setForm] = useState({
    employeeId: deptEmployees[0]?.id ?? '',
    date: new Date().toISOString().slice(0, 10),
    timeIn: '08:00',
    timeOut: '17:00',
    status: 'present' as const,
  })

  return (
    <FeaturePage
      title="Attendance Monitoring"
      description="Monitor employee attendance, time-in, and time-out records."
      message={message}
      actions={[{ label: 'Add Record', variant: 'primary', onClick: () => { addAttendance(form); setMessage('Attendance record added.') } }]}
    >
      <FormGrid>
        <FormField label="Employee">
          <SelectInput value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })}>
            {deptEmployees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </SelectInput>
        </FormField>
        <FormField label="Date"><TextInput type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></FormField>
        <FormField label="Time In"><TextInput type="time" value={form.timeIn} onChange={(e) => setForm({ ...form, timeIn: e.target.value })} /></FormField>
        <FormField label="Time Out"><TextInput type="time" value={form.timeOut} onChange={(e) => setForm({ ...form, timeOut: e.target.value })} /></FormField>
      </FormGrid>
      <div className="mt-6 data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Date</th>
              <th>Time In</th>
              <th>Time Out</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {deptAttendance.map((att) => (
              <tr key={att.id}>
                <td>{getEmployeeName(att.employeeId)}</td>
                <td>{att.date}</td>
                <td>{att.timeIn}</td>
                <td>{att.timeOut}</td>
                <td><StatusBadge status={att.status} /></td>
              </tr>
            ))}
            {deptAttendance.length === 0 && (
              <TableEmptyRow colSpan={5} message="No attendance records yet." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
