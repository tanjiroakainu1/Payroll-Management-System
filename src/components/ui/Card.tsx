import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
  variant?: 'default' | 'muted' | 'premium'
  interactive?: boolean
  shine?: boolean
  gradientTop?: boolean
}

const paddingMap = {
  none: '',
  sm: 'p-3 sm:p-4',
  md: 'p-4 sm:p-6',
  lg: 'p-5 sm:p-8',
}

const variantMap = {
  default: 'card-premium border-slate-200/80 shadow-[var(--shadow-card)]',
  muted: 'border-slate-200/60 bg-slate-50/90 shadow-none',
  premium: 'card-premium border-slate-200/70 shadow-[var(--shadow-card)]',
}

export default function Card({
  children,
  className = '',
  padding = 'md',
  variant = 'default',
  interactive = false,
  shine = false,
  gradientTop = false,
}: CardProps) {
  return (
    <div
      className={`relative rounded-xl border sm:rounded-2xl ${variantMap[variant]} ${paddingMap[padding]} ${interactive ? 'card-interactive' : ''} ${shine ? 'card-shine' : ''} ${gradientTop ? 'card-gradient-top' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
