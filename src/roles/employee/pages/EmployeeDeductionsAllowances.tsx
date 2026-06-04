import { useData, useSessionEmployee } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import SectionHeading from '../../../components/ui/SectionHeading'
import Card from '../../../components/ui/Card'
import ListItem, { ListGroup } from '../../../components/ui/ListItem'
import { formatCurrency } from '../../../lib/format'

export default function EmployeeDeductionsAllowances() {
  const { data, calculateNetPay } = useData()
  const employee = useSessionEmployee()

  const { gross, deductions: totalDeductions } = employee
    ? calculateNetPay(employee.id)
    : { gross: 0, deductions: 0 }

  const allowanceTotal = data.allowances.reduce((s, a) => s + a.amount, 0)

  return (
    <FeaturePage title="My Deductions & Allowances" description="View your current deductions and allowances breakdown.">
      <div className="grid gap-6 sm:grid-cols-2">
        <Card padding="md" variant="muted">
          <SectionHeading title="Deductions" />
          <ListGroup>
            {data.deductions.map((d) => {
              const amount = d.type === 'percentage' ? gross * (d.value / 100) : d.value
              return (
                <ListItem key={d.id}>
                  <span className="flex w-full justify-between gap-4">
                    <span>{d.name}</span>
                    <span className="font-medium text-slate-900">{formatCurrency(amount)}</span>
                  </span>
                </ListItem>
              )
            })}
            <ListItem className="border-slate-300/80 bg-white font-semibold">
              <span className="flex w-full justify-between gap-4">
                <span>Total Deductions</span>
                <span className="text-slate-900">{formatCurrency(totalDeductions)}</span>
              </span>
            </ListItem>
          </ListGroup>
        </Card>
        <Card padding="md" variant="muted">
          <SectionHeading title="Allowances" />
          <ListGroup>
            {data.allowances.map((a) => (
              <ListItem key={a.id}>
                <span className="flex w-full justify-between gap-4">
                  <span>{a.name}</span>
                  <span className="font-medium text-slate-900">{formatCurrency(a.amount)}</span>
                </span>
              </ListItem>
            ))}
            <ListItem className="border-slate-300/80 bg-white font-semibold">
              <span className="flex w-full justify-between gap-4">
                <span>Total Allowances</span>
                <span className="text-slate-900">{formatCurrency(allowanceTotal)}</span>
              </span>
            </ListItem>
          </ListGroup>
        </Card>
      </div>
    </FeaturePage>
  )
}
