import { useData, useSessionEmployee } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { TableEmptyRow } from '../../../components/ui/EmptyState'

export default function AttendanceRecords() {
  const { data } = useData()
  const employee = useSessionEmployee()

  const myAttendance = data.attendance
    .filter((a) => a.employeeId === employee?.id)
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <FeaturePage title="My Attendance Records" description="View your time-in, time-out, and attendance history.">
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time In</th>
              <th>Time Out</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {myAttendance.map((att) => (
              <tr key={att.id}>
                <td>{att.date}</td>
                <td>{att.timeIn}</td>
                <td>{att.timeOut}</td>
                <td><StatusBadge status={att.status} /></td>
              </tr>
            ))}
            {myAttendance.length === 0 && (
              <TableEmptyRow colSpan={4} message="No attendance records found." />
            )}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  )
}
