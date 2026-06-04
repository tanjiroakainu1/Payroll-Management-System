import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import Card from '../../../components/ui/Card'
import EmptyState from '../../../components/ui/EmptyState'
import { FormField, SelectInput } from '../../../components/ui/FormField'
import StatusBadge from '../../../components/ui/StatusBadge'
import type { RoleId } from '../../../types'

const roleLabels: Record<RoleId, string> = {
  'super-admin': 'Super Admin',
  'hr-manager': 'HR Manager',
  'payroll-officer': 'Payroll Officer',
  'department-manager': 'Department Manager',
  employee: 'Employee',
}

export default function RoleManagement() {
  const { data, updateUser } = useData()
  const [message, setMessage] = useState('')

  const usersByRole = (roleId: RoleId) => data.users.filter((u) => u.roleId === roleId)

  return (
    <FeaturePage title="Role Management" description="Configure user role assignments across the system." message={message}>
      <div className="space-y-4">
        {(Object.keys(roleLabels) as RoleId[]).map((roleId) => {
          const roleUsers = usersByRole(roleId)
          return (
            <Card key={roleId} padding="md" variant="muted">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-900">{roleLabels[roleId]}</span>
                <span className="text-sm text-slate-500">{roleUsers.length} user{roleUsers.length !== 1 ? 's' : ''}</span>
              </div>
              {roleUsers.length === 0 ? (
                <EmptyState message="No users assigned to this role." className="py-6" />
              ) : (
                <ul className="mt-4 space-y-3">
                  {roleUsers.map((user) => (
                    <li key={user.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3">
                      <div className="min-w-0">
                        <span className="font-medium text-slate-800">{user.name}</span>
                        <span className="ml-2 text-slate-500">{user.email}</span>
                        <span className="ml-2"><StatusBadge status={user.status} /></span>
                      </div>
                      <FormField label="Change role" hideLabel className="w-48">
                        <SelectInput
                          value={user.roleId}
                          onChange={(e) => {
                            updateUser(user.id, { roleId: e.target.value as RoleId })
                            setMessage(`Updated ${user.name}'s role.`)
                          }}
                        >
                          {(Object.keys(roleLabels) as RoleId[]).map((r) => (
                            <option key={r} value={r}>{roleLabels[r]}</option>
                          ))}
                        </SelectInput>
                      </FormField>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          )
        })}
      </div>
    </FeaturePage>
  )
}
