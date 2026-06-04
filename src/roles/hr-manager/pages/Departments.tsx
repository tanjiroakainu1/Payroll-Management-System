import { useState } from 'react'
import { useData } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import Button from '../../../components/ui/Button'
import EmptyState from '../../../components/ui/EmptyState'
import ListItem, { ListGroup } from '../../../components/ui/ListItem'
import { FormField, TextInput } from '../../../components/ui/FormField'

export default function Departments() {
  const { data, addDepartment, updateDepartment, deleteDepartment } = useData()
  const [message, setMessage] = useState('')
  const [newName, setNewName] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')

  const add = () => {
    if (!newName.trim()) return
    addDepartment({ name: newName.trim() })
    setNewName('')
    setMessage('Department added.')
  }

  return (
    <FeaturePage
      title="Department Management"
      description="Manage organizational departments and structure."
      message={message}
      actions={[{ label: 'Add Department', onClick: add, variant: 'primary' }]}
    >
      <FormField label="New Department">
        <TextInput
          placeholder="Enter department name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
        />
      </FormField>

      {data.departments.length === 0 ? (
        <EmptyState message="No departments yet. Add one above." />
      ) : (
        <ListGroup>
          {data.departments.map((dept) => (
            <ListItem
              key={dept.id}
              actions={
                editingId === dept.id ? (
                  <>
                    <Button variant="primary" onClick={() => { updateDepartment(dept.id, { name: editName }); setEditingId(null); setMessage('Department updated.') }}>Save</Button>
                    <Button onClick={() => setEditingId(null)}>Cancel</Button>
                  </>
                ) : (
                  <>
                    <Button variant="ghost" onClick={() => { setEditingId(dept.id); setEditName(dept.name) }}>Edit</Button>
                    <Button variant="danger" onClick={() => { deleteDepartment(dept.id); setMessage('Department deleted.') }}>Delete</Button>
                  </>
                )
              }
            >
              {editingId === dept.id ? (
                <TextInput value={editName} onChange={(e) => setEditName(e.target.value)} />
              ) : (
                <span className="font-medium text-slate-800">{dept.name}</span>
              )}
            </ListItem>
          ))}
        </ListGroup>
      )}
    </FeaturePage>
  )
}
