import type { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg'
}

const paddingMap = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export default function GlassCard({ children, className = '', padding = 'lg' }: GlassCardProps) {
  return (
    <div
      className={`glass-panel card-shine rounded-2xl ${paddingMap[padding]} ${className}`}
    >
      {children}
    </div>
  )
}
