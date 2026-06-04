import { useRef, useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import InfoPanel from '../../../components/ui/InfoPanel'
import { downloadTextFile } from '../../../lib/format'

export default function BackupRestore() {
  const { exportBackup, importBackup, data } = useData()
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error'>('success')
  const fileRef = useRef<HTMLInputElement>(null)

  const handleBackup = () => {
    const json = exportBackup()
    downloadTextFile(`pms-backup-${new Date().toISOString().slice(0, 10)}.json`, json)
    setMessageType('success')
    setMessage('Backup created and downloaded.')
  }

  const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const ok = importBackup(reader.result as string)
      setMessageType(ok ? 'success' : 'error')
      setMessage(ok ? 'Backup restored successfully.' : 'Invalid backup file.')
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <FeaturePage
      title="Backup & Restore"
      description="Backup system data and restore from previous snapshots."
      message={message}
      messageType={messageType}
      actions={[
        { label: 'Create Backup', onClick: handleBackup, variant: 'primary' },
        { label: 'Restore Backup', onClick: () => fileRef.current?.click() },
      ]}
    >
      <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleRestore} />
      <InfoPanel title="Current Data Summary">
        <ul className="space-y-1">
          <li>{data.users.length} users ({data.users.filter((u) => u.status === 'active').length} active)</li>
          <li>{data.employees.length} employees ({data.employees.filter((e) => e.status === 'active').length} active)</li>
          <li>{data.departments.length} departments</li>
          <li>{data.payrollRuns.length} payroll runs</li>
          <li>{data.payslips.length} payslips</li>
          <li>{data.leaveRequests.length} leave requests</li>
          <li>{data.attendance.length} attendance records</li>
          <li>{data.overtime.length} overtime records</li>
        </ul>
      </InfoPanel>
      <p className="text-xs text-slate-500">Backup files contain all system records including users, employees, and payroll data.</p>
    </FeaturePage>
  )
}
