import { useEffect, useMemo, useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import InfoPanel from '../../../components/ui/InfoPanel'
import { FormField, SelectInput } from '../../../components/ui/FormField'
import { formatCurrency } from '../../../lib/format'

function buildPayPeriodOptions(existingPeriods: string[]): string[] {
  const now = new Date()
  const generated: string[] = []
  for (let i = 0; i < 12; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    generated.push(d.toLocaleString('en-US', { month: 'long', year: 'numeric' }))
  }
  return [...new Set([...generated, ...existingPeriods])]
}

export default function ProcessPayroll() {
  const { data, processPayroll } = useData()
  const periods = useMemo(
    () => buildPayPeriodOptions(data.payrollRuns.map((r) => r.period)),
    [data.payrollRuns],
  )
  const [period, setPeriod] = useState(periods[0] ?? '')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!period && periods[0]) setPeriod(periods[0])
  }, [period, periods])

  const activeCount = data.employees.filter((e) => e.status === 'active').length
  const alreadyProcessed = data.payrollRuns.some((r) => r.period === period)

  return (
    <FeaturePage
      title="Process Payroll"
      description="Run payroll processing for the selected pay period."
      message={message}
      actions={[
        {
          label: 'Start Processing',
          variant: 'primary',
          onClick: () => {
            const run = processPayroll(period)
            setMessage(`Payroll processed for ${period}. Total: ${formatCurrency(run.totalAmount)}. ${run.employeeCount} payslips generated.`)
          },
          disabled: !period || alreadyProcessed,
        },
      ]}
    >
      <FormField label="Pay Period">
        <SelectInput value={period} onChange={(e) => setPeriod(e.target.value)}>
          {periods.map((p) => (
            <option key={p} value={p}>{p}{data.payrollRuns.some((r) => r.period === p) ? ' (processed)' : ''}</option>
          ))}
        </SelectInput>
      </FormField>
      <p className="mt-4 text-sm text-slate-600">{activeCount} active employees will be included.</p>
      {alreadyProcessed && (
        <p className="mt-2 text-sm text-amber-600">This period already has a payroll run. Select a different period.</p>
      )}
      {data.payrollRuns.length > 0 && (
        <InfoPanel title="Recent Payroll Runs">
          <ul className="space-y-1">
            {data.payrollRuns.slice(-5).reverse().map((run) => (
              <li key={run.id}>{run.period} — {formatCurrency(run.totalAmount)} — {run.status.replace(/_/g, ' ')}</li>
            ))}
          </ul>
        </InfoPanel>
      )}
    </FeaturePage>
  )
}
