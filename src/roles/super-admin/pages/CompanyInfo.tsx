import { useEffect, useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import { FormField, FormGrid, TextArea, TextInput } from '../../../components/ui/FormField'

export default function CompanyInfo() {
  const { data, updateCompany } = useData()
  const [form, setForm] = useState(data.company)
  const [message, setMessage] = useState('')

  useEffect(() => {
    setForm(data.company)
  }, [data.company])

  const save = () => {
    updateCompany(form)
    setMessage('Company information saved.')
  }

  return (
    <FeaturePage
      title="Company Information"
      description="Manage company profile, address, and registration details."
      message={message}
      actions={[{ label: 'Update Info', onClick: save, variant: 'primary' }]}
    >
      <FormGrid>
        <FormField label="Company Name">
          <TextInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </FormField>
        <FormField label="Registration No.">
          <TextInput value={form.registrationNo} onChange={(e) => setForm({ ...form, registrationNo: e.target.value })} />
        </FormField>
        <FormField label="Address" className="sm:col-span-2">
          <TextArea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </FormField>
      </FormGrid>
    </FeaturePage>
  )
}
