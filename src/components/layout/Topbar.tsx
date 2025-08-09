import { Link, useLocation } from 'react-router-dom'
import { Bell, LogIn, LogOut, Search } from 'lucide-react'
import Switch from '../ui/Switch'
import { useState } from 'react'
import Button from '../ui/Button'

export default function Topbar() {
  const [dark, setDark] = useState(true)
  const loc = useLocation()

  const title = (() => {
    const p = loc.pathname
    if (p.startsWith('/automations/library')) return 'Templates Library'
    if (p.startsWith('/automations/create')) return 'Create Automation'
    if (p.startsWith('/automations')) return 'My Automations'
    if (p.startsWith('/scheduler')) return 'Scheduler'
    if (p.startsWith('/game')) return 'Problem Solver'
    if (p.startsWith('/integrations')) return 'Integrations'
    if (p.startsWith('/notifications')) return 'Notifications'
    if (p.startsWith('/profile')) return 'Profile & Preferences'
    if (p.startsWith('/admin')) return 'Admin'
    if (p.startsWith('/dashboard')) return 'Dashboard'
    return 'Welcome'
  })()

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-ink-950/60 border-b border-white/10">
      <div className="flex items-center justify-between px-5 py-3">
        <h1 className="text-xl font-semibold">{title}</h1>
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 rounded-xl bg-ink-900/60 border border-white/10 px-3 py-2">
            <Search size={16} className="text-ink-400" />
            <input placeholder="Search" className="bg-transparent outline-none text-sm w-56" />
          </div>
          <Link to="/notifications" className="relative p-2 rounded-xl hover:bg-white/10 transition">
            <Bell size={18} />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-brand-400" />
          </Link>
          <Switch checked={dark} onChange={setDark} />
          <Button variant="secondary">
            <LogOut size={16} className="mr-2" /> Logout
          </Button>
        </div>
      </div>
    </header>
  )
}
