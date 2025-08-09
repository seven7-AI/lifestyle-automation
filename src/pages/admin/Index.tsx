import { Card } from '../../components/ui/Card'

export default function Admin() {
  return (
    <div className="grid lg:grid-cols-3 gap-4">
      <Card>
        <h3 className="text-lg font-semibold mb-1">Users</h3>
        <p className="text-sm text-ink-400">Manage accounts and roles</p>
      </Card>
      <Card>
        <h3 className="text-lg font-semibold mb-1">System health</h3>
        <p className="text-sm text-ink-400">Service status and queues</p>
      </Card>
      <Card>
        <h3 className="text-lg font-semibold mb-1">Usage analytics</h3>
        <p className="text-sm text-ink-400">Engagement and retention</p>
      </Card>
    </div>
  )
}
