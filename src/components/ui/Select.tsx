import { SelectHTMLAttributes, ReactNode } from 'react'
import { cn } from './cn'

type Props = SelectHTMLAttributes<HTMLSelectElement> & { label?: string; hint?: string; error?: string; icon?: ReactNode }

export default function Select({ className, label, hint, error, icon, ...props }: Props) {
  return (
    <label className="block space-y-1.5">
      {label && <span className="text-sm text-ink-300">{label}</span>}
      <div className={cn('w-full rounded-xl bg-ink-900/60 border border-white/10 px-3 py-2.5 focus-within:ring-2 focus-within:ring-brand-300 flex items-center gap-2', className)}>
        {icon}
        <select className="bg-transparent outline-none flex-1" {...props} />
      </div>
      {hint && !error && <p className="text-xs text-ink-400">{hint}</p>}
      {error && <p className="text-xs text-brand-300">{error}</p>}
    </label>
  )
}
