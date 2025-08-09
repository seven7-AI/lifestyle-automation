import { ReactNode } from 'react'
import { glassPanel } from '../../lib/theme'
import { cn } from './cn'

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(glassPanel, 'p-5', className)}>{children}</div>
}

export function CardHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-3">
      <h3 className="text-lg font-semibold">{title}</h3>
      {subtitle && <p className="text-sm text-ink-400">{subtitle}</p>}
    </div>
  )
}

export function CardFooter({ children }: { children: ReactNode }) {
  return <div className="mt-4">{children}</div>
}
