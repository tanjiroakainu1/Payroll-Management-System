import type { ReactNode } from 'react'

interface ListItemProps {
  children: ReactNode
  actions?: ReactNode
  className?: string
}

export default function ListItem({ children, actions, className = '' }: ListItemProps) {
  return (
    <li
      className={`flex flex-col gap-3 rounded-xl border border-slate-200/70 bg-white px-4 py-3.5 shadow-sm transition duration-200 hover:border-primary-200/50 hover:shadow-md sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <div className="min-w-0 flex-1 text-sm text-slate-700">{children}</div>
      {actions && <div className="table-actions shrink-0">{actions}</div>}
    </li>
  )
}

export function ListGroup({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <ul className={`space-y-2.5 ${className}`}>{children}</ul>
}
