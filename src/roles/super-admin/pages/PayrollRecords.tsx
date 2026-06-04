import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import Button from '../../../components/ui/Button'
import { formatCurrency } from '../../../lib/format'
import { downloadTextFile } from '../../../lib/format'

export default function PayrollRecords() {
  const { data, deletePayrollRun } = useData()
  const [message, setMessage] = useState('')

  return (
    <FeaturePage
      title="Payroll Records"
      description="View all payroll records across the organization."
      message={message}
      actions={[
        {
          label: 'Export CSV',
          onClick: () => {
            const csv = ['Period,Employees,Total,Status', ...data.payrollRuns.map((r) =>
              `${r.period},${r.employeeCount},${r.totalAmount},${r.status}`)].join('\n')
            downloadTextFile('payroll-records.csv', csv)
            setMessage('Payroll records exported.')
          },
        },
      ]}
    >
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Period</th>
              <th>Employees</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.payrollRuns.map((run) => (
              <tr key={run.id}>
                <td>{run.period}</td>
                <td>{run.employeeCount}</td>
                <td>{formatCurrency(run.totalAmount)}</td>
                <td><StatusBadge status={run.status} /></td>
                <td>
                  <Button variant="danger" onClick={() => { deletePayrollRun(run.id); setMessage(`Deleted payroll run ${run.period}.`) }}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
            {data.payrollRuns.length === 0 && (
              <TableEmptyRow colSpan={5} message="No payroll records yet." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
