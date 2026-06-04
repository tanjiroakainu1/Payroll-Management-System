import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import Button from '../../../components/ui/Button'
import { FormField, FormGrid, SelectInput, TextInput } from '../../../components/ui/FormField'

export default function Positions() {
  const { data, addPosition, updatePosition, deletePosition, getDepartmentName } = useData()
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({ title: '', departmentId: data.departments[0]?.id ?? '', grade: 'Level 3' })

  const add = () => {
    if (!form.title.trim()) return
    addPosition(form)
    setForm({ title: '', departmentId: data.departments[0]?.id ?? '', grade: 'Level 3' })
    setMessage('Position added.')
  }

  return (
    <FeaturePage title="Position Management" description="Define and manage job positions across departments." message={message} actions={[{ label: 'Add Position', onClick: add, variant: 'primary' }]}>
      <FormGrid>
        <FormField label="Position Title">
          <TextInput value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </FormField>
        <FormField label="Department">
          <SelectInput value={form.departmentId} onChange={(e) => setForm({ ...form, departmentId: e.target.value })}>
            {data.departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </SelectInput>
        </FormField>
        <FormField label="Grade">
          <TextInput value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} />
        </FormField>
      </FormGrid>
      <div className="mt-6 data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Position</th>
              <th>Department</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.positions.map((pos) => (
              <tr key={pos.id}>
                <td>{pos.title}</td>
                <td>{getDepartmentName(pos.departmentId)}</td>
                <td>{pos.grade}</td>
                <td>
                  <div className="table-actions">
                    <Button variant="ghost" onClick={() => { updatePosition(pos.id, { grade: prompt('New grade:', pos.grade) ?? pos.grade }); setMessage('Position updated.') }}>Edit</Button>
                    <Button variant="danger" onClick={() => { deletePosition(pos.id); setMessage('Position deleted.') }}>Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
            {data.positions.length === 0 && (
              <TableEmptyRow colSpan={4} message="No positions defined yet." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
