import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'

const items = [
  { id: 1, text: 'Morning planner ran successfully', type: 'success' },
  { id: 2, text: 'Cross-post automation is paused', type: 'warning' },
  { id: 3, text: 'Finance digest failed: missing credentials', type: 'danger' }
]

export default function NotificationsPage() {
  return (
    <Card>
      <h3 className="text-lg font-semibold mb-3">Activity</h3>
      <div className="divide-y divide-white/10">
        {items.map(i => (
          <div key={i.id} className="py-3 flex items-center justify-between">
            <div className="text-sm text-ink-300">{i.text}</div>
            <Badge variant={i.type as any}>{i.type}</Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}
