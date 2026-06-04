import { useState } from 'react'
import { useData, useSessionEmployee } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import Button from '../../../components/ui/Button'
import { formatCurrency } from '../../../lib/format'
import { downloadTextFile } from '../../../lib/format'

export default function Payslips() {
  const { data } = useData()
  const employee = useSessionEmployee()
  const [message, setMessage] = useState('')

  const myPayslips = data.payslips.filter((p) => p.employeeId === employee?.id)

  return (
    <FeaturePage
      title="My Payslips"
      description="View and download your payslips for each pay period."
      message={message}
    >
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Period</th>
              <th>Gross Pay</th>
              <th>Net Pay</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {myPayslips.map((ps) => (
              <tr key={ps.id}>
                <td>{ps.period}</td>
                <td>{formatCurrency(ps.grossPay)}</td>
                <td>{formatCurrency(ps.netPay)}</td>
                <td><StatusBadge status={ps.status} /></td>
                <td>
                  <Button variant="ghost" onClick={() => {
                    downloadTextFile(`payslip-${ps.period.replace(/\s/g, '-')}.json`, JSON.stringify(ps, null, 2))
                    setMessage('Payslip downloaded.')
                  }}>Download</Button>
                </td>
              </tr>
            ))}
            {myPayslips.length === 0 && (
              <TableEmptyRow colSpan={5} message="No payslips yet. Ask Payroll Officer to process payroll." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
