import { useParams } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'

const executions = Array.from({ length: 6 }).map((_, i) => ({
  id: String(i + 1),
  startedAt: new Date(Date.now() - i * 36e5).toLocaleString(),
  status: i % 3 === 0 ? 'failed' : 'success'
}))

export default function AutomationDetail() {
  const { id } = useParams()
  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold">Automation #{id}</h3>
            <p className="text-sm text-ink-400">Morning planner · Schedule · Daily 07:00</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="success">active</Badge>
            <Button variant="secondary">Run now</Button>
            <Button variant="ghost">Pause</Button>
          </div>
        </div>
      </Card>

      <Card>
        <h4 className="text-lg font-semibold mb-3">Recent executions</h4>
        <div className="divide-y divide-white/10">
          {executions.map((e) => (
            <div key={e.id} className="py-3 flex items-center justify-between">
              <div className="text-sm text-ink-300">#{e.id} • {e.startedAt}</div>
              <Badge variant={e.status === 'success' ? 'success' : 'danger'}>{e.status}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
