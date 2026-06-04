interface SectionHeadingProps {
  title: string
  description?: string
  className?: string
}

export default function SectionHeading({ title, description, className = '' }: SectionHeadingProps) {
  return (
    <div className={`mb-3 min-w-0 sm:mb-5 ${className}`}>
      <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">{title}</h2>
      {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
      <div className="mt-2 h-0.5 w-12 rounded-full bg-gradient-to-r from-primary-500 to-violet-500" />
    </div>
  )
}
