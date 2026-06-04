import type { ReactNode } from 'react'
import PageHeader from '../ui/PageHeader'
import StatCard from '../ui/StatCard'

interface DashboardShellProps {
  title: string
  description: string
  badge?: string
  stats: { label: string; value: string | number; hint?: string }[]
  children: ReactNode
}

export default function DashboardShell({ title, description, badge, stats, children }: DashboardShellProps) {
  return (
    <div className="space-y-6 animate-fade-in-up sm:space-y-8">
      <PageHeader title={title} description={description} badge={badge} />

      <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div key={stat.label} className="min-w-0 animate-fade-in-up" style={{ animationDelay: `${i * 75}ms` }}>
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div className="min-w-0 animate-fade-in-up" style={{ animationDelay: `${stats.length * 75}ms` }}>{children}</div>
    </div>
  )
}
