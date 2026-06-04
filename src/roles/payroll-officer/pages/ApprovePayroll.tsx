import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import Button from '../../../components/ui/Button'
import { formatCurrency } from '../../../lib/format'

export default function ApprovePayroll() {
  const { data, updatePayrollRun } = useData()
  const [message, setMessage] = useState('')

  return (
    <FeaturePage title="Approve Payroll Transactions" description="Review and approve pending payroll transactions before release." message={message}>
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Period</th>
              <th>Employees</th>
              <th>Total</th>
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
                  {run.status === 'pending_approval' && (
                    <div className="table-actions">
                      <Button variant="primary" onClick={() => { updatePayrollRun(run.id, { status: 'approved' }); setMessage(`${run.period} approved.`) }}>Approve</Button>
                      <Button variant="danger" onClick={() => { updatePayrollRun(run.id, { status: 'draft' }); setMessage(`${run.period} rejected.`) }}>Reject</Button>
                    </div>
                  )}
                  {run.status === 'approved' && (
                    <Button onClick={() => { updatePayrollRun(run.id, { status: 'processed' }); setMessage(`${run.period} marked as processed.`) }}>Mark Processed</Button>
                  )}
                </td>
              </tr>
            ))}
            {data.payrollRuns.length === 0 && (
              <TableEmptyRow colSpan={5} message="No payroll runs to review." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
