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
    <div className="mx-auto max-w-2xl text-center animate-fade-in-up">
      <span className={light ? 'inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-200 sm:text-xs' : 'home-section-badge'}>
        {Icon && <Icon className="h-3.5 w-3.5" />}
        {badge}
      </span>
      <h2 className={`mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${light ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
      <p className={`mt-3 text-base leading-relaxed sm:text-lg ${light ? 'text-slate-300' : 'text-slate-600'}`}>
        {description}
      </p>
      <div className={`mx-auto mt-4 h-1 w-16 rounded-full ${light ? 'bg-gradient-to-r from-primary-400 to-violet-400' : 'bg-gradient-to-r from-primary-500 to-violet-500'}`} />
    </div>
  )
}
