import { useEffect, useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import { FormField, FormGrid, SelectInput, TextInput } from '../../../components/ui/FormField'
import InfoPanel from '../../../components/ui/InfoPanel'

export default function PayrollSettings() {
  const { data, updatePayrollSettings } = useData()
  const [form, setForm] = useState(data.payrollSettings)
  const [message, setMessage] = useState('')

  useEffect(() => {
    setForm(data.payrollSettings)
  }, [data.payrollSettings])

  const save = () => {
    updatePayrollSettings(form)
    setMessage('Payroll settings saved.')
  }

  return (
    <FeaturePage
      title="Payroll Settings"
      description="Configure payroll cycles, tax rates, and computation rules."
      message={message}
      actions={[{ label: 'Save Settings', onClick: save, variant: 'primary' }]}
    >
      <FormGrid>
        <FormField label="Payroll Cycle">
          <SelectInput
            value={form.cycle}
            onChange={(e) => setForm({ ...form, cycle: e.target.value as typeof form.cycle })}
          >
            <option value="monthly">Monthly</option>
            <option value="bi-weekly">Bi-weekly</option>
            <option value="weekly">Weekly</option>
          </SelectInput>
        </FormField>
        <FormField label="Tax Rate (%)">
          <TextInput
            type="number"
            value={form.taxRate}
            onChange={(e) => setForm({ ...form, taxRate: Number(e.target.value) })}
          />
        </FormField>
        <InfoPanel title="Current Settings" className="sm:col-span-2">
          <strong>{data.payrollSettings.cycle}</strong> cycle at{' '}
          <strong>{data.payrollSettings.taxRate}%</strong> tax rate.
        </InfoPanel>
      </FormGrid>
    </FeaturePage>
  )
}
