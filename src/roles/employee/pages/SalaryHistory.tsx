import { useData, useSessionEmployee } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import InfoPanel from '../../../components/ui/InfoPanel'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import { formatCurrency } from '../../../lib/format'
import { downloadTextFile } from '../../../lib/format'
import { useState } from 'react'

export default function SalaryHistory() {
  const { data, calculateNetPay } = useData()
  const employee = useSessionEmployee()
  const [message, setMessage] = useState('')

  const myPayslips = data.payslips.filter((p) => p.employeeId === employee?.id)
  const current = employee ? calculateNetPay(employee.id) : null

  return (
    <FeaturePage
      title="Salary History"
      description="Track your salary history across all pay periods."
      message={message}
      actions={[{
        label: 'Export History',
        onClick: () => {
          downloadTextFile('salary-history.json', JSON.stringify(myPayslips, null, 2))
          setMessage('Salary history exported.')
        },
      }]}
    >
      {current && employee && (
        <InfoPanel title="Current Estimated Net Pay">
          <p className="text-2xl font-bold text-slate-900">{formatCurrency(current.net)}</p>
        </InfoPanel>
      )}
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Period</th>
              <th>Gross Pay</th>
              <th>Deductions</th>
              <th>Net Pay</th>
            </tr>
          </thead>
          <tbody>
            {myPayslips.map((ps) => (
              <tr key={ps.id}>
                <td>{ps.period}</td>
                <td>{formatCurrency(ps.grossPay)}</td>
                <td>{formatCurrency(ps.deductions)}</td>
                <td>{formatCurrency(ps.netPay)}</td>
              </tr>
            ))}
            {myPayslips.length === 0 && (
              <TableEmptyRow colSpan={4} message="No salary history yet. Payslips appear after payroll is processed." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
