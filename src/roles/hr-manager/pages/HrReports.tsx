import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import ReportTile from '../../../components/ui/ReportTile'
import { downloadTextFile } from '../../../lib/format'

export default function HrReports() {
  const { data } = useData()
  const [message, setMessage] = useState('')

  const reports = [
    {
      name: 'Headcount Report',
      description: 'Employees by department',
      data: {
        total: data.employees.length,
        byDepartment: data.departments.map((d) => ({
          department: d.name,
          count: data.employees.filter((e) => e.departmentId === d.id).length,
        })),
      },
    },
    {
      name: 'Leave Summary',
      description: 'Pending, approved, and rejected counts',
      data: {
        pending: data.leaveRequests.filter((l) => l.status === 'pending').length,
        approved: data.leaveRequests.filter((l) => l.status === 'approved').length,
        rejected: data.leaveRequests.filter((l) => l.status === 'rejected').length,
      },
    },
    {
      name: 'Benefits Enrollment',
      description: 'Enrollment count per benefit',
      data: data.benefits.map((b) => ({
        benefit: b.name,
        enrolled: data.benefitEnrollments.filter((e) => e.benefitId === b.id).length,
      })),
    },
  ]

  return (
    <FeaturePage title="HR Reports" description="Generate HR analytics and employee reports." message={message}>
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
    </FeaturePage>
  )
}
