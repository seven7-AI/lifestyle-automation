import { Automation } from '../../lib/types'
import { AutomationCard } from '../../components/AutomationCard'

const items: Automation[] = [
  { id: '1', name: 'Morning routine', status: 'active', description: 'Curate tasks and reminders at 7AM', lastRun: new Date().toISOString(), nextRun: new Date(Date.now()+3600e3).toISOString() },
  { id: '2', name: 'Cross-post to socials', status: 'paused', description: 'Share new blog posts across platforms' },
  { id: '3', name: 'Finance digest', status: 'error', description: 'Weekly summary every Friday 6PM' }
]

export default function AutomationsList() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(i => <AutomationCard key={i.id} item={i} />)}
    </div>
  )
}
