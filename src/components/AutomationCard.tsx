import { Automation } from '../lib/types'
import { Card } from './ui/Card'
import { Badge } from './Badge'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export function AutomationCard({ item }: { item: Automation }) {
  return (
    <Link to={`/automations/${item.id}`}>
      <Card className="hover:shadow-soft transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold">{item.name}</div>
            <div className="text-sm text-ink-400">{item.description}</div>
          </div>
          <ChevronRight className="text-ink-400" />
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-ink-400">
          <Badge variant={item.status === 'active' ? 'success' : item.status === 'paused' ? 'warning' : 'danger'}>
            {item.status}
          </Badge>
          {item.lastRun && <span>Last: {new Date(item.lastRun).toLocaleString()}</span>}
          {item.nextRun && <span>Next: {new Date(item.nextRun).toLocaleString()}</span>}
        </div>
      </Card>
    </Link>
  )
}
