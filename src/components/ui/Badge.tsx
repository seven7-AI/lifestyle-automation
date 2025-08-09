import { cn } from './cn'

export function Badge({ children, variant = 'neutral' }: { children: any; variant?: 'neutral' | 'success' | 'warning' | 'danger' }) {
  const base = 'inline-flex items-center px-2 py-0.5 rounded-full text-xs capitalize'
  const map = {
    neutral: 'bg-white/10 text-ink-100',
    success: 'bg-emerald-400/20 text-emerald-300',
    warning: 'bg-amber-400/20 text-amber-300',
    danger: 'bg-red-400/20 text-red-300'
  }
  return <span className={cn(base, map[variant])}>{children}</span>
}
