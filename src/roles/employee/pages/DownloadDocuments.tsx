import { useState } from 'react'
import { useData, useSessionEmployee } from '../../../context/DataContext'
import FeaturePage from '../../../components/ui/FeaturePage'
import Button from '../../../components/ui/Button'
import EmptyState from '../../../components/ui/EmptyState'
import ListItem, { ListGroup } from '../../../components/ui/ListItem'
import { downloadTextFile } from '../../../lib/format'

export default function DownloadDocuments() {
  const { data } = useData()
  const employee = useSessionEmployee()
  const [message, setMessage] = useState('')

  const myDocs = data.documents.filter((d) => d.employeeId === employee?.id)

  const downloadAll = () => {
    downloadTextFile('my-documents.json', JSON.stringify(myDocs, null, 2))
    setMessage('All documents exported as JSON.')
  }

  return (
    <FeaturePage
      title="Download Payroll Documents"
      description="Download payslips, tax forms, and other payroll documents."
      message={message}
      actions={[{ label: 'Download All', onClick: downloadAll }]}
    >
      {myDocs.length === 0 ? (
        <EmptyState message="No documents available." />
      ) : (
        <ListGroup>
          {myDocs.map((doc) => (
            <ListItem
              key={doc.id}
              actions={
                <>
                  <span className="text-xs text-slate-400">{doc.size}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      downloadTextFile(doc.name.replace(/\s/g, '-') + '.json', JSON.stringify(doc, null, 2))
                      setMessage(`Downloaded ${doc.name}.`)
                    }}
                  >
                    Download
                  </Button>
                </>
              }
            >
              <span className="font-medium text-slate-800">{doc.name}</span>
            </ListItem>
          ))}
        </ListGroup>
      )}
    </FeaturePage>
  )
}
