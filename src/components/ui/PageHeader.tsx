interface PageHeaderProps {
  title: string
  description: string
  badge?: string
}

export default function PageHeader({ title, description, badge }: PageHeaderProps) {
  return (
    <div className="page-header-accent min-w-0 animate-fade-in-up">
      {badge && (
        <span className="mb-2 inline-flex rounded-full bg-gradient-to-r from-primary-50 to-accent-50 px-3 py-1 text-xs font-bold text-primary-700 ring-1 ring-primary-200/60 shadow-sm">
          {badge}
        </span>
      )}
      <h1 className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-xl font-extrabold tracking-tight text-transparent sm:text-2xl lg:text-3xl">
        {title}
      </h1>
      <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:mt-2 sm:text-base">{description}</p>
    </div>
  )
}
