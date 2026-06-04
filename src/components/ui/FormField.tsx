import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

interface FieldProps {
  label: string
  children: ReactNode
  className?: string
  hideLabel?: boolean
}

export function FormField({ label, children, className = '', hideLabel = false }: FieldProps) {
  return (
    <label className={`block text-sm ${className}`}>
      <span className={`mb-1.5 block font-bold text-slate-700 ${hideLabel ? 'sr-only' : ''}`}>{label}</span>
      {children}
    </label>
  )
}

const inputClass =
  'input-glow w-full min-h-[2.75rem] rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20'

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={inputClass} {...props} />
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={inputClass} {...props} />
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={inputClass} rows={3} {...props} />
}

export function FormGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">{children}</div>
}

export function SearchInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`${inputClass} mb-4 bg-slate-50/80`}
      {...props}
    />
  )
}
