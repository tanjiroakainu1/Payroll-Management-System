import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import ReportTile from '../../../components/ui/ReportTile'
import InfoPanel from '../../../components/ui/InfoPanel'
import { downloadTextFile, formatCurrency } from '../../../lib/format'

export default function PayrollReports() {
  const { data } = useData()
  const [message, setMessage] = useState('')

  const reports = [
    {
      name: 'Payroll Summary',
      description: 'All payroll runs with totals and status',
      data: data.payrollRuns.map((r) => ({ period: r.period, total: r.totalAmount, status: r.status })),
    },
    {
      name: 'Tax Withholding',
      description: 'Estimated tax per employee',
      data: data.employees.map((e) => {
        const tax = data.deductions.find((d) => d.name === 'Tax')
        const gross = e.baseSalary + data.allowances.reduce((s, a) => s + a.amount, 0)
        return { employee: e.name, tax: tax?.type === 'percentage' ? gross * (tax.value / 100) : 0 }
      }),
    },
    {
      name: 'Overtime Report',
      description: 'All overtime records',
      data: data.overtime,
    },
    {
      name: 'Deduction Analysis',
      description: 'Configured deductions breakdown',
      data: data.deductions,
    },
  ]

  const totalProcessed = data.payrollRuns.reduce((s, r) => s + r.totalAmount, 0)

  return (
    <FeaturePage title="Payroll Reports" description="Generate payroll summaries, tax reports, and payment analytics." message={message}>
      <div className="grid gap-3 sm:grid-cols-2">
        {reports.map((report) => (
          <ReportTile
            key={report.name}
            label={report.name}
            description={report.description}
            onClick={() => {
              downloadTextFile(`${report.name.toLowerCase().replace(/\s/g, '-')}.json`, JSON.stringify(report.data, null, 2))
              setMessage(`${report.name} downloaded.`)
            }}
          />
        ))}
      </div>
      <InfoPanel title="Summary">
        Total payroll processed: <strong>{formatCurrency(totalProcessed)}</strong>
      </InfoPanel>
    </FeaturePage>
  )
}
