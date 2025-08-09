import { Card } from '../../components/ui/Card'
import Button from '../../components/ui/Button'

export default function GameSolver() {
  return (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold mb-2">Daily Challenge</h3>
        <p className="text-sm text-ink-400">Choose a focus and get a guided plan.</p>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        {['Wellness', 'Productivity', 'Finance'].map((label) => (
          <Card key={label} className="space-y-3">
            <div className="text-lg font-semibold">{label}</div>
            <p className="text-sm text-ink-400">Short 3-step path to small wins.</p>
            <Button>Start</Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
