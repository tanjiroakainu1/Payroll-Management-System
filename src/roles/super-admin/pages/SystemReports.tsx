import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import ReportTile from '../../../components/ui/ReportTile'
import { downloadTextFile } from '../../../lib/format'

export default function SystemReports() {
  const { data } = useData()
  const [message, setMessage] = useState('')

  const reports = [
    {
      name: 'Payroll Summary',
      description: 'All payroll runs and totals',
      generate: () => ({
        totalRuns: data.payrollRuns.length,
        totalPaid: data.payrollRuns.reduce((s, r) => s + r.totalAmount, 0),
        runs: data.payrollRuns,
      }),
    },
    {
      name: 'Employee Headcount',
      description: 'Active employees by department',
      generate: () => ({
        total: data.employees.length,
        active: data.employees.filter((e) => e.status === 'active').length,
        byDepartment: data.departments.map((d) => ({
          department: d.name,
          count: data.employees.filter((e) => e.departmentId === d.id).length,
        })),
      }),
    },
    {
      name: 'Attendance Overview',
      description: 'All attendance records',
      generate: () => ({ records: data.attendance.length, attendance: data.attendance }),
    },
    {
      name: 'Leave Summary',
      description: 'Leave request status breakdown',
      generate: () => ({
        pending: data.leaveRequests.filter((l) => l.status === 'pending').length,
        approved: data.leaveRequests.filter((l) => l.status === 'approved').length,
        requests: data.leaveRequests,
      }),
    },
  ]

  return (
    <FeaturePage title="System-Wide Reports" description="Generate comprehensive reports across all modules." message={message}>
      <div className="grid gap-3 sm:grid-cols-2">
        {reports.map((report) => (
          <ReportTile
            key={report.name}
            label={report.name}
            description={report.description}
            onClick={() => {
              const content = JSON.stringify(report.generate(), null, 2)
              downloadTextFile(`${report.name.toLowerCase().replace(/\s/g, '-')}.json`, content)
              setMessage(`${report.name} generated and downloaded.`)
            }}
          />
        ))}
      </div>
    </FeaturePage>
  )
}
