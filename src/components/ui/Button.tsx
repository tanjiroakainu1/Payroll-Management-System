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
    'relative overflow-hidden bg-gradient-to-r from-primary-600 via-primary-500 to-violet-600 text-white hover:from-primary-700 hover:via-primary-600 hover:to-violet-700 border-transparent shadow-md shadow-primary-600/30 hover:shadow-lg hover:shadow-primary-600/35 hover:-translate-y-0.5 active:translate-y-0 active:shadow-md',
  secondary:
    'bg-[var(--color-header-chip)] text-slate-700 hover:bg-[#f4f6f9] border-[var(--color-header-chip-border)] hover:border-slate-400 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0',
  danger:
    'bg-gradient-to-r from-red-600 to-rose-600 text-white hover:from-red-700 hover:to-rose-700 border-transparent shadow-md shadow-red-600/25 hover:shadow-lg hover:shadow-red-600/30 hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-transparent text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 border-transparent',
  inverse:
    'border-white/25 bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20 hover:border-white/35 hover:shadow-lg hover:shadow-white/5 border-transparent backdrop-blur-sm',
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
