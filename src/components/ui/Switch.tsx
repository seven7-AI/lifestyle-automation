import { motion } from 'framer-motion'

export default function Switch({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={'w-12 h-7 rounded-full p-1 transition ' + (checked ? 'bg-brand-500' : 'bg-ink-700')}
      aria-checked={checked}
      role="switch"
    >
      <motion.div
        layout
        className="w-5 h-5 bg-white rounded-full"
        transition={{ type: 'spring', stiffness: 700, damping: 30 }}
      />
    </button>
  )
}
