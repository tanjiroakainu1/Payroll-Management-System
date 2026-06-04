import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { TableEmptyRow } from '../../../components/ui/EmptyState'
import Button from '../../../components/ui/Button'
import { FormField, FormGrid, SelectInput, TextInput } from '../../../components/ui/FormField'
import { downloadTextFile } from '../../../lib/format'
import type { RoleId } from '../../../types'

export default function UserManagement() {
  const { data, addUser, updateUser, deleteUser } = useData()
  const [message, setMessage] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<{ name: string; email: string; password: string; roleId: RoleId; status: 'active' | 'inactive' }>({
    name: '', email: '', password: 'password123', roleId: 'employee', status: 'active',
  })

  const resetForm = () => {
    setForm({ name: '', email: '', password: 'password123', roleId: 'employee', status: 'active' })
    setEditingId(null)
    setShowForm(false)
  }

  const handleSave = () => {
    if (!form.name.trim() || !form.email.trim()) {
      setMessage('Name and email are required.')
      return
    }
    if (editingId) {
      updateUser(editingId, {
        name: form.name,
        email: form.email,
        roleId: form.roleId,
        status: form.status,
      })
      setMessage('User updated successfully.')
    } else {
      addUser(form)
      setMessage('User added successfully.')
    }
    resetForm()
  }

  const startEdit = (id: string) => {
    const user = data.users.find((u) => u.id === id)
    if (!user) return
    setForm({ name: user.name, email: user.email, password: user.password, roleId: user.roleId, status: user.status })
    setEditingId(id)
    setShowForm(true)
  }

  return (
    <FeaturePage
      title="User Management"
      description="Manage all system users, assign roles, and control account access."
      message={message}
      actions={[
        { label: showForm ? 'Cancel' : 'Add User', onClick: () => (showForm ? resetForm() : setShowForm(true)), variant: 'primary' },
        {
          label: 'Export Users',
          onClick: () => {
            downloadTextFile('users.json', JSON.stringify(data.users, null, 2))
            setMessage('Users exported to JSON file.')
          },
        },
      ]}
    >
      {showForm && (
        <FormGrid>
          <FormField label="Full Name">
            <TextInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </FormField>
          <FormField label="Email">
            <TextInput type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </FormField>
          {!editingId && (
            <FormField label="Password">
              <TextInput type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </FormField>
          )}
          <FormField label="Role">
            <SelectInput value={form.roleId} onChange={(e) => setForm({ ...form, roleId: e.target.value as RoleId })}>
              <option value="super-admin">Super Admin</option>
              <option value="hr-manager">HR Manager</option>
              <option value="payroll-officer">Payroll Officer</option>
              <option value="department-manager">Department Manager</option>
              <option value="employee">Employee</option>
            </SelectInput>
          </FormField>
          <FormField label="Status">
            <SelectInput value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as 'active' | 'inactive' })}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </SelectInput>
          </FormField>
          <div className="sm:col-span-2">
            <Button variant="primary" onClick={handleSave}>{editingId ? 'Update User' : 'Save User'}</Button>
          </div>
        </FormGrid>
      )}

      {!showForm && (
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td className="capitalize">{user.roleId.replace(/-/g, ' ')}</td>
                  <td><StatusBadge status={user.status} /></td>
                  <td>
                    <div className="table-actions">
                      <Button variant="ghost" onClick={() => startEdit(user.id)}>Edit</Button>
                      <Button variant="danger" onClick={() => { deleteUser(user.id); setMessage('User deleted.') }}>Delete</Button>
                    </div>
                  </td>
                </tr>
              ))}
              {data.users.length === 0 && (
                <TableEmptyRow colSpan={5} message="No users found." />
              )}
            </tbody>
          </table>
        </div>
      )}
    </FeaturePage>
  )
}
