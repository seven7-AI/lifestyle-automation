import { InputHTMLAttributes } from 'react'
import { cn } from './cn'

type Props = InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string; error?: string }

export default function Input({ className, label, hint, error, ...props }: Props) {
  return (
    <label className="block space-y-1.5">
      {label && <span className="text-sm text-ink-300">{label}</span>}
      <input
        className={cn(
          'w-full rounded-xl bg-ink-900/60 border border-white/10 px-4 py-2.5 outline-none text-ink-100 placeholder:text-ink-400 focus:ring-2 focus:ring-brand-300',
          className
        )}
        {...props}
      />
      {hint && !error && <p className="text-xs text-ink-400">{hint}</p>}
      {error && <p className="text-xs text-brand-300">{error}</p>}
    </label>
  )
}
