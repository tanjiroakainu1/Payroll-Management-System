import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'inverse'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
}

const variants: Record<Variant, string> = {
  primary:
    'relative overflow-hidden bg-gradient-to-r from-primary-600 via-primary-500 to-accent-600 text-white hover:from-primary-700 hover:via-primary-600 hover:to-accent-700 border-transparent shadow-md shadow-primary-600/30 hover:shadow-lg hover:shadow-accent-500/30 hover:-translate-y-0.5 active:translate-y-0 active:shadow-md',
  secondary:
    'bg-[var(--color-header-chip)] text-slate-700 hover:bg-accent-50 border-[var(--color-header-chip-border)] hover:border-accent-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0',
  danger:
    'bg-gradient-to-r from-red-600 to-rose-600 text-white hover:from-red-700 hover:to-rose-700 border-transparent shadow-md shadow-red-600/25 hover:shadow-lg hover:shadow-red-600/30 hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-transparent text-slate-600 hover:bg-primary-50/80 hover:text-primary-800 border-transparent',
  inverse:
    'border-emerald-400/30 bg-emerald-500/10 text-white ring-1 ring-emerald-400/25 hover:bg-emerald-500/20 hover:border-emerald-400/45 hover:shadow-lg hover:shadow-emerald-500/10 border-transparent backdrop-blur-sm',
}

const sizes: Record<Size, string> = {
  sm: 'min-h-[2.25rem] px-3 py-1.5 text-xs rounded-lg',
  md: 'min-h-[2.75rem] px-4 py-2.5 text-sm rounded-xl',
  lg: 'min-h-[3rem] px-6 py-3 text-base rounded-xl',
}

export default function Button({
  variant = 'secondary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex touch-manipulation items-center justify-center gap-2 border font-semibold transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    />
  )
}
