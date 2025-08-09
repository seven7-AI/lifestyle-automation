import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Library, Cog, Bell, CalendarDays, Gamepad2, PlugZap2, User2, Bot, ListChecks, Shield } from 'lucide-react'
import { appName } from '../../lib/theme'

const link = 'flex items-center gap-3 px-4 py-2.5 rounded-xl text-ink-300 hover:text-white hover:bg-white/10 transition'

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-72 flex-col gap-4 p-4 min-h-screen glass">
      <div className="px-2 py-3">
        <div className="text-xs uppercase tracking-widest text-ink-400">Welcome to</div>
        <div className="text-2xl font-semibold gradient-text">{appName}</div>
      </div>
      <nav className="flex-1 space-y-1">
        <NavLink to="/dashboard" className={link}><LayoutDashboard size={18}/> Dashboard</NavLink>
        <NavLink to="/automations" className={link}><ListChecks size={18}/> My Automations</NavLink>
        <NavLink to="/automations/library" className={link}><Library size={18}/> Templates</NavLink>
        <NavLink to="/automations/create" className={link}><Bot size={18}/> Create Automation</NavLink>
        <NavLink to="/scheduler" className={link}><CalendarDays size={18}/> Scheduler</NavLink>
        <NavLink to="/game" className={link}><Gamepad2 size={18}/> Problem Solver</NavLink>
        <NavLink to="/integrations" className={link}><PlugZap2 size={18}/> Integrations</NavLink>
        <NavLink to="/notifications" className={link}><Bell size={18}/> Notifications</NavLink>
        <NavLink to="/profile" className={link}><User2 size={18}/> Profile</NavLink>
      </nav>
      <div className="pt-2 border-t border-white/10">
        <NavLink to="/admin" className={link}><Shield size={18}/> Admin</NavLink>
      </div>
      <div className="text-xs text-ink-500 px-2">v1.0 · Crafted for modern automations</div>
    </aside>
  )
}
