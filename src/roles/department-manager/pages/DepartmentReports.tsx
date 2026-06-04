import { useState } from 'react'
import { useData, useSessionDepartmentId } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import ReportTile from '../../../components/ui/ReportTile'
import { downloadTextFile } from '../../../lib/format'

export default function DepartmentReports() {
  const { data } = useData()
  const deptId = useSessionDepartmentId()
  const [message, setMessage] = useState('')

  const deptEmployees = data.employees.filter((e) => !deptId || e.departmentId === deptId)
  const deptEmployeeIds = new Set(deptEmployees.map((e) => e.id))

  const reports = [
    { name: 'Attendance Summary', description: 'Department attendance records', data: data.attendance.filter((a) => deptEmployeeIds.has(a.employeeId)) },
    { name: 'Overtime Report', description: 'Department overtime entries', data: data.overtime.filter((o) => deptEmployeeIds.has(o.employeeId)) },
    { name: 'Leave Report', description: 'Department leave requests', data: data.leaveRequests.filter((l) => deptEmployeeIds.has(l.employeeId)) },
    { name: 'Payroll Summary', description: 'Employee salary overview', data: deptEmployees.map((e) => ({ name: e.name, code: e.employeeCode, salary: e.baseSalary })) },
  ]

  return (
    <FeaturePage title="Department Reports" description="Generate attendance, overtime, and payroll reports for your department." message={message}>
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
