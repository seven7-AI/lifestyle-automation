import { Card } from '../../components/ui/Card'
import Button from '../../components/ui/Button'

const providers = ['Instagram', 'X (Twitter)', 'Threads', 'Gmail', 'Notion']

export default function Integrations() {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {providers.map(p => (
        <Card key={p} className="space-y-3">
          <div className="text-lg font-semibold">{p}</div>
          <p className="text-sm text-ink-400">Connect your account to use with automations.</p>
          <Button>Connect</Button>
        </Card>
      ))}
    </div>
  )
}
