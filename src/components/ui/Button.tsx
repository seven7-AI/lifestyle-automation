import { ButtonHTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import { cn } from './cn'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  loading?: boolean
}

export default function Button({ className, variant = 'primary', loading, ...props }: Props) {
  const base =
    'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-300 disabled:opacity-60 disabled:cursor-not-allowed'
  const styles = {
    primary: 'text-ink-900 bg-white hover:bg-ink-100',
    secondary: 'text-white bg-ink-800 hover:bg-ink-700',
    ghost: 'text-white hover:bg-white/10'
  }[variant]

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(base, styles, className)}
      {...props}
    >
      {loading ? 'Please wait…' : props.children}
    </motion.button>
  )
}
