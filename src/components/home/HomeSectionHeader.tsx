import type { LucideIcon } from 'lucide-react'

interface HomeSectionHeaderProps {
  badge: string
  title: string
  description: string
  icon?: LucideIcon
  light?: boolean
}

export default function HomeSectionHeader({ badge, title, description, icon: Icon, light }: HomeSectionHeaderProps) {
  return (
    <div className="mx-auto max-w-2xl animate-fade-in-up text-center">
      <span
        className={
          light
            ? 'inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-200 sm:text-xs'
            : 'home-section-badge'
        }
      >
        {Icon && <Icon className="h-3.5 w-3.5" />}
        {badge}
      </span>
      <h2 className={`mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${light ? 'text-white' : 'text-slate-900'}`}>
        {light ? title : <span className="theme-gradient-text">{title}</span>}
      </h2>
      <p className={`mt-3 text-base leading-relaxed sm:text-lg ${light ? 'text-slate-300' : 'text-slate-600'}`}>
        {description}
      </p>
      <div className={`mx-auto mt-4 h-1 w-16 rounded-full ${light ? 'bg-gradient-to-r from-primary-400 to-accent-400' : 'bg-gradient-to-r from-primary-500 to-accent-500'}`} />
    </div>
  )
}
