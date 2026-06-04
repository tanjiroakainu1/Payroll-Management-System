import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import FeaturePage from '../../../components/ui/FeaturePage'
import { formatCurrency } from '../../../lib/format'

export default function SalaryCalculation() {
  const { data, calculateNetPay, getEmployeeName } = useData()
  const [message, setMessage] = useState('')

  return (
    <FeaturePage
      title="Salary & Wage Calculation"
      description="Calculate salaries, wages, and gross pay for employees."
      message={message}
      actions={[{ label: 'Recalculate All', onClick: () => setMessage('Calculations refreshed from current data.'), variant: 'primary' }]}
    >
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Base Salary</th>
              <th>Gross Pay</th>
              <th>Deductions</th>
              <th>Net Pay</th>
            </tr>
          </thead>
          <tbody>
            {data.employees.filter((e) => e.status === 'active').map((emp) => {
              const { gross, deductions, net } = calculateNetPay(emp.id)
              return (
                <tr key={emp.id}>
                  <td>{getEmployeeName(emp.id)}</td>
                  <td>{formatCurrency(emp.baseSalary)}</td>
                  <td>{formatCurrency(gross)}</td>
                  <td>{formatCurrency(deductions)}</td>
                  <td className="font-medium">{formatCurrency(net)}</td>
                </tr>
              )
            })}
            {data.employees.filter((e) => e.status === 'active').length === 0 && (
              <TableEmptyRow colSpan={5} message="No active employees to calculate." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
