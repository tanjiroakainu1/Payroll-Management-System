import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import SectionHeading from '../../../components/ui/SectionHeading'
import Button from '../../../components/ui/Button'
import ListItem, { ListGroup } from '../../../components/ui/ListItem'
import { FormField, FormGrid, SelectInput, TextInput } from '../../../components/ui/FormField'
import { formatCurrency } from '../../../lib/format'
import type { Deduction } from '../../../types/entities'

export default function DeductionsAllowances() {
  const { data, addDeduction, deleteDeduction, addAllowance, deleteAllowance } = useData()
  const [message, setMessage] = useState('')
  const [dedForm, setDedForm] = useState<Omit<Deduction, 'id'>>({ name: '', type: 'fixed', value: 0 })
  const [allForm, setAllForm] = useState({ name: '', amount: 0 })

  return (
    <FeaturePage title="Deductions & Allowances" description="Manage payroll deductions and employee allowances." message={message}>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <SectionHeading title="Deductions" />
          <FormGrid>
            <FormField label="Name"><TextInput value={dedForm.name} onChange={(e) => setDedForm({ ...dedForm, name: e.target.value })} /></FormField>
            <FormField label="Type">
              <SelectInput value={dedForm.type} onChange={(e) => setDedForm({ ...dedForm, type: e.target.value as 'fixed' | 'percentage' })}>
                <option value="fixed">Fixed</option>
                <option value="percentage">Percentage</option>
              </SelectInput>
            </FormField>
            <FormField label="Value"><TextInput type="number" value={dedForm.value} onChange={(e) => setDedForm({ ...dedForm, value: Number(e.target.value) })} /></FormField>
            <div><Button variant="primary" onClick={() => { addDeduction(dedForm); setMessage('Deduction added.') }}>Add Deduction</Button></div>
          </FormGrid>
          <ListGroup className="mt-4">
            {data.deductions.map((d) => (
              <ListItem
                key={d.id}
                actions={<Button variant="danger" size="sm" onClick={() => { deleteDeduction(d.id); setMessage('Deduction deleted.') }}>Delete</Button>}
              >
                {d.name} — {d.type === 'percentage' ? `${d.value}%` : formatCurrency(d.value)}
              </ListItem>
            ))}
          </ListGroup>
        </div>
        <div>
          <SectionHeading title="Allowances" />
          <FormGrid>
            <FormField label="Name"><TextInput value={allForm.name} onChange={(e) => setAllForm({ ...allForm, name: e.target.value })} /></FormField>
            <FormField label="Amount"><TextInput type="number" value={allForm.amount} onChange={(e) => setAllForm({ ...allForm, amount: Number(e.target.value) })} /></FormField>
            <div className="sm:col-span-2"><Button variant="primary" onClick={() => { addAllowance(allForm); setMessage('Allowance added.') }}>Add Allowance</Button></div>
          </FormGrid>
          <ListGroup className="mt-4">
            {data.allowances.map((a) => (
              <ListItem
                key={a.id}
                actions={<Button variant="danger" size="sm" onClick={() => { deleteAllowance(a.id); setMessage('Allowance deleted.') }}>Delete</Button>}
              >
                {a.name} — {formatCurrency(a.amount)}
              </ListItem>
            ))}
          </ListGroup>
        </div>
      </div>
    </FeaturePage>
  )
}
