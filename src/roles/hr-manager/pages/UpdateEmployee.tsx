import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import { FormField, FormGrid, SelectInput, TextInput } from '../../../components/ui/FormField'
import Button from '../../../components/ui/Button'
import type { EntityStatus, Employee } from '../../../types/entities'

export default function UpdateEmployee() {
  const { data, updateEmployee, getDepartmentName } = useData()
  const [selectedId, setSelectedId] = useState(data.employees[0]?.id ?? '')
  const employee = data.employees.find((e) => e.id === selectedId)
  const [message, setMessage] = useState('')

  const positionsForDept = employee
    ? data.positions.filter((p) => p.departmentId === employee.departmentId)
    : []

  const save = (updates: Partial<Employee>) => {
    if (!selectedId) return
    updateEmployee(selectedId, updates)
    setMessage('Employee updated successfully.')
  }

  return (
    <FeaturePage title="Update Employee Information" description="Modify existing employee details and employment status." message={message}>
      <FormGrid>
        <FormField label="Select Employee">
          <SelectInput value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
            {data.employees.map((e) => (
              <option key={e.id} value={e.id}>{e.employeeCode} — {e.name}</option>
            ))}
          </SelectInput>
        </FormField>
        {employee && (
          <>
            <FormField label="Employment Status">
              <SelectInput
                value={employee.status}
                onChange={(e) => save({ status: e.target.value as EntityStatus })}
              >
                <option value="active">Active</option>
                <option value="on-leave">On Leave</option>
                <option value="terminated">Terminated</option>
              </SelectInput>
            </FormField>
            <FormField label="Contact Number">
              <TextInput
                value={employee.phone}
                onChange={(e) => updateEmployee(selectedId, { phone: e.target.value })}
                onBlur={() => setMessage('Employee updated successfully.')}
              />
            </FormField>
            <FormField label="Department">
              <TextInput readOnly value={getDepartmentName(employee.departmentId)} className="bg-slate-50" />
            </FormField>
            <FormField label="Position">
              <SelectInput
                value={employee.positionId}
                onChange={(e) => save({ positionId: e.target.value })}
              >
                {positionsForDept.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
              </SelectInput>
            </FormField>
            <FormField label="Base Salary">
              <TextInput
                type="number"
                value={employee.baseSalary}
                onChange={(e) => updateEmployee(selectedId, { baseSalary: Number(e.target.value) })}
                onBlur={() => setMessage('Employee updated successfully.')}
              />
            </FormField>
            <div className="sm:col-span-2">
              <Button variant="primary" onClick={() => setMessage('All changes saved.')}>Save Changes</Button>
            </div>
          </>
        )}
      </FormGrid>
    </FeaturePage>
  )
}
