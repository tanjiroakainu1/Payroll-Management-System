import type { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg'
  emerald?: boolean
}

const paddingMap = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export default function GlassCard({ children, className = '', padding = 'lg', emerald = true }: GlassCardProps) {
  return (
    <div
      className={`card-shine rounded-2xl backdrop-blur-xl ${paddingMap[padding]} ${
        emerald ? 'auth-glass-emerald' : 'glass-panel'
      } ${className}`}
    >
      {children}
    </div>
  )
}
