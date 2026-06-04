import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import Button from '../../../components/ui/Button'
import { FormField, FormGrid, SelectInput, TextInput } from '../../../components/ui/FormField'
import { formatDate } from '../../../lib/format'

export default function OvertimeRecords() {
  const { data, addOvertime, updateOvertime, deleteOvertime, getEmployeeName } = useData()
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    employeeId: data.employees[0]?.id ?? '',
    date: new Date().toISOString().slice(0, 10),
    hours: 2,
    rate: 1.5,
  })

  return (
    <FeaturePage
      title="Overtime Records"
      description="Manage and review employee overtime hours and rates."
      message={message}
      actions={[{ label: 'Add Record', onClick: () => { addOvertime(form); setMessage('Overtime record added.') }, variant: 'primary' }]}
    >
      <FormGrid>
        <FormField label="Employee">
          <SelectInput value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })}>
            {data.employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </SelectInput>
        </FormField>
        <FormField label="Date">
          <TextInput type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        </FormField>
        <FormField label="Hours">
          <TextInput type="number" value={form.hours} onChange={(e) => setForm({ ...form, hours: Number(e.target.value) })} />
        </FormField>
        <FormField label="Rate Multiplier">
          <TextInput type="number" step="0.5" value={form.rate} onChange={(e) => setForm({ ...form, rate: Number(e.target.value) })} />
        </FormField>
      </FormGrid>
      <div className="mt-6 data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Date</th>
              <th>Hours</th>
              <th>Rate</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.overtime.map((ot) => (
              <tr key={ot.id}>
                <td>{getEmployeeName(ot.employeeId)}</td>
                <td>{formatDate(ot.date)}</td>
                <td>{ot.hours} hrs</td>
                <td>{ot.rate}x</td>
                <td><StatusBadge status={ot.status} /></td>
                <td>
                  <div className="table-actions">
                    <Button variant="ghost" onClick={() => { updateOvertime(ot.id, { status: 'approved' }); setMessage('Approved.') }}>Approve</Button>
                    <Button variant="danger" onClick={() => { deleteOvertime(ot.id); setMessage('Deleted.') }}>Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
            {data.overtime.length === 0 && (
              <TableEmptyRow colSpan={6} message="No overtime records yet." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
