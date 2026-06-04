import type { ReactNode } from 'react'
import Alert from './Alert'
import Button from './Button'
import Card from './Card'
import EmptyState from './EmptyState'
import PageHeader from './PageHeader'

export interface PageAction {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  disabled?: boolean
}

interface FeaturePageProps {
  title: string
  description: string
  children?: ReactNode
  actions?: PageAction[]
  message?: string
  messageType?: 'success' | 'error' | 'info'
}

export default function FeaturePage({
  title,
  description,
  children,
  actions = [],
  message,
  messageType = 'success',
}: FeaturePageProps) {
  return (
    <div className="space-y-4 animate-fade-in-up sm:space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <PageHeader title={title} description={description} />
        {actions.length > 0 && (
          <div className="flex w-full shrink-0 flex-col gap-2 sm:flex-row sm:flex-wrap lg:w-auto lg:justify-end">
            {actions.map((action) => (
              <Button
                key={action.label}
                variant={action.variant ?? 'secondary'}
                onClick={action.onClick}
                disabled={action.disabled}
                className="w-full sm:w-auto"
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}
      </div>

      {message && <Alert type={messageType}>{message}</Alert>}

      <Card padding="md" gradientTop shine className="feature-card-shell overflow-hidden">
        <div className="page-content min-w-0">
          {children ?? <EmptyState message="No data available." />}
        </div>
      </Card>
    </div>
  )
}
