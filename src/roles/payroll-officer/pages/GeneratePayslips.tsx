import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { FormField, SelectInput } from '../../../components/ui/FormField'
import { formatCurrency } from '../../../lib/format'

export default function GeneratePayslips() {
  const { data, generatePayslips, getEmployeeName } = useData()
  const [selectedRun, setSelectedRun] = useState(data.payrollRuns[0]?.id ?? '')
  const [message, setMessage] = useState('')

  const payslips = data.payslips.filter((p) => p.payrollRunId === selectedRun)

  return (
    <FeaturePage
      title="Generate Payslips"
      description="Create and distribute payslips for processed payroll."
      message={message}
      actions={[
        {
          label: 'Generate All',
          variant: 'primary',
          onClick: () => {
            if (!selectedRun) { setMessage('Select a payroll run first.'); return }
            const created = generatePayslips(selectedRun)
            setMessage(`Generated ${created.length} payslips.`)
          },
        },
      ]}
    >
      <FormField label="Payroll Run">
        <SelectInput value={selectedRun} onChange={(e) => setSelectedRun(e.target.value)}>
          {data.payrollRuns.map((r) => <option key={r.id} value={r.id}>{r.period}</option>)}
        </SelectInput>
      </FormField>
      <div className="mt-4 data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Period</th>
              <th>Net Pay</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {payslips.map((ps) => (
              <tr key={ps.id}>
                <td>{getEmployeeName(ps.employeeId)}</td>
                <td>{ps.period}</td>
                <td>{formatCurrency(ps.netPay)}</td>
                <td><StatusBadge status={ps.status} /></td>
              </tr>
            ))}
            {payslips.length === 0 && (
              <TableEmptyRow colSpan={4} message="No payslips generated yet." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
