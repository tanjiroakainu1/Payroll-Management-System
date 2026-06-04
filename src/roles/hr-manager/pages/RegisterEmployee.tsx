import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import { FormField, FormGrid, SelectInput, TextInput } from '../../../components/ui/FormField'

export default function RegisterEmployee() {
  const { data, addEmployee } = useData()
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    employeeCode: '',
    name: '',
    email: '',
    phone: '',
    departmentId: data.departments[0]?.id ?? '',
    positionId: data.positions[0]?.id ?? '',
    status: 'active' as const,
    baseSalary: 3500,
    address: '',
  })

  const positionsForDept = data.positions.filter((p) => p.departmentId === form.departmentId)

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.employeeCode) {
      setMessage('Name, email, and employee code are required.')
      return
    }
    addEmployee(form)
    setMessage(`Employee ${form.name} registered successfully.`)
    setForm({
      employeeCode: '',
      name: '',
      email: '',
      phone: '',
      departmentId: data.departments[0]?.id ?? '',
      positionId: data.positions[0]?.id ?? '',
      status: 'active',
      baseSalary: 3500,
      address: '',
    })
  }

  return (
    <FeaturePage
      title="Register New Employee"
      description="Add a new employee to the payroll system."
      message={message}
      actions={[{ label: 'Register Employee', onClick: handleSubmit, variant: 'primary' }]}
    >
      <FormGrid>
        <FormField label="Employee Code">
          <TextInput value={form.employeeCode} onChange={(e) => setForm({ ...form, employeeCode: e.target.value })} placeholder="EMP-005" />
        </FormField>
        <FormField label="Full Name">
          <TextInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </FormField>
        <FormField label="Email">
          <TextInput type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </FormField>
        <FormField label="Phone">
          <TextInput value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </FormField>
        <FormField label="Department">
          <SelectInput
            value={form.departmentId}
            onChange={(e) => {
              const deptId = e.target.value
              const firstPos = data.positions.find((p) => p.departmentId === deptId)
              setForm({ ...form, departmentId: deptId, positionId: firstPos?.id ?? '' })
            }}
          >
            {data.departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </SelectInput>
        </FormField>
        <FormField label="Position">
          <SelectInput value={form.positionId} onChange={(e) => setForm({ ...form, positionId: e.target.value })}>
            {positionsForDept.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
          </SelectInput>
        </FormField>
        <FormField label="Base Salary">
          <TextInput type="number" value={form.baseSalary} onChange={(e) => setForm({ ...form, baseSalary: Number(e.target.value) })} />
        </FormField>
        <FormField label="Address">
          <TextInput value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </FormField>
      </FormGrid>
    </FeaturePage>
  )
}
