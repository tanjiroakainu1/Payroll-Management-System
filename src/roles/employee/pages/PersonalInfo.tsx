import { useEffect, useState } from 'react'
import { useData, useSessionEmployee } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import { FormField, FormGrid, TextInput } from '../../../components/ui/FormField'
import EmptyState from '../../../components/ui/EmptyState'

export default function PersonalInfo() {
  const { updateEmployee } = useData()
  const employee = useSessionEmployee()
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    name: employee?.name ?? '',
    email: employee?.email ?? '',
    phone: employee?.phone ?? '',
    address: employee?.address ?? '',
  })

  useEffect(() => {
    if (employee) {
      setForm({
        name: employee.name,
        email: employee.email,
        phone: employee.phone,
        address: employee.address,
      })
    }
  }, [employee])

  if (!employee) {
    return (
      <FeaturePage title="Personal Information" description="Update your personal contact and profile information.">
        <EmptyState message="No employee profile linked to this account." />
      </FeaturePage>
    )
  }

  const save = () => {
    updateEmployee(employee.id, form)
    setMessage('Personal information saved.')
  }

  return (
    <FeaturePage
      title="Personal Information"
      description="Update your personal contact and profile information."
      message={message}
      actions={[{ label: 'Save Changes', onClick: save, variant: 'primary' }]}
    >
      <FormGrid>
        <FormField label="Employee Code">
          <TextInput readOnly value={employee.employeeCode} className="bg-slate-50" />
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
        <FormField label="Address" className="sm:col-span-2">
          <TextInput value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </FormField>
      </FormGrid>
    </FeaturePage>
  )
}
