import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import SectionHeading from '../../../components/ui/SectionHeading'
import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'
import ListItem, { ListGroup } from '../../../components/ui/ListItem'
import { FormField, FormGrid, SelectInput, TextArea, TextInput } from '../../../components/ui/FormField'

export default function Benefits() {
  const { data, addBenefit, deleteBenefit, enrollBenefit, unenrollBenefit, getEmployeeName } = useData()
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({ name: '', description: '' })
  const [assignForm, setAssignForm] = useState({ employeeId: data.employees[0]?.id ?? '', benefitId: data.benefits[0]?.id ?? '' })

  return (
    <FeaturePage title="Employee Benefits" description="Manage employee benefit packages and enrollments." message={message}>
      <FormGrid>
        <FormField label="Benefit Name">
          <TextInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </FormField>
        <FormField label="Description">
          <TextArea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </FormField>
        <div className="sm:col-span-2">
          <Button variant="primary" onClick={() => { if (form.name) { addBenefit(form); setForm({ name: '', description: '' }); setMessage('Benefit added.') } }}>
            Add Benefit
          </Button>
        </div>
      </FormGrid>

      <div className="grid gap-3 sm:grid-cols-2">
        {data.benefits.map((benefit) => {
          const enrolled = data.benefitEnrollments.filter((e) => e.benefitId === benefit.id).length
          return (
            <Card key={benefit.id} padding="sm" variant="muted">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-800">{benefit.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{benefit.description}</p>
                  <p className="mt-2 text-xs text-slate-400">{enrolled} employees enrolled</p>
                </div>
                <Button variant="danger" size="sm" onClick={() => { deleteBenefit(benefit.id); setMessage('Benefit deleted.') }}>Delete</Button>
              </div>
            </Card>
          )
        })}
      </div>

      <Card padding="md" variant="muted">
        <SectionHeading title="Assign Benefit to Employee" />
        <FormGrid>
          <FormField label="Employee">
            <SelectInput value={assignForm.employeeId} onChange={(e) => setAssignForm({ ...assignForm, employeeId: e.target.value })}>
              {data.employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
            </SelectInput>
          </FormField>
          <FormField label="Benefit">
            <SelectInput value={assignForm.benefitId} onChange={(e) => setAssignForm({ ...assignForm, benefitId: e.target.value })}>
              {data.benefits.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </SelectInput>
          </FormField>
          <div className="sm:col-span-2">
            <Button variant="primary" onClick={() => { enrollBenefit(assignForm.employeeId, assignForm.benefitId); setMessage(`Enrolled ${getEmployeeName(assignForm.employeeId)}.`) }}>
              Assign to Employee
            </Button>
          </div>
        </FormGrid>
        <ListGroup className="mt-4">
          {data.benefitEnrollments.map((e) => (
            <ListItem
              key={e.id}
              actions={
                <Button variant="ghost" size="sm" onClick={() => { unenrollBenefit(e.id); setMessage('Enrollment removed.') }}>Remove</Button>
              }
            >
              {getEmployeeName(e.employeeId)} — {data.benefits.find((b) => b.id === e.benefitId)?.name}
            </ListItem>
          ))}
        </ListGroup>
      </Card>
    </FeaturePage>
  )
}
