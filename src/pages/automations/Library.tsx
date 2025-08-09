import { Template } from '../../lib/types'
import { Card } from '../../components/ui/Card'
import Button from '../../components/ui/Button'

const templates: Template[] = [
  { id: 't1', name: 'Instagram cross-post', category: 'Social', description: 'Post to IG + Threads + X', complexity: 'standard' },
  { id: 't2', name: 'Morning planner', category: 'Productivity', description: 'Plan day from calendar + tasks', complexity: 'basic' },
  { id: 't3', name: 'Weekly finance digest', category: 'Personal', description: 'Pull transactions & summarize', complexity: 'advanced' }
]

export default function Library() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {templates.map(t => (
        <Card key={t.id} className="space-y-3">
          <div className="text-lg font-semibold">{t.name}</div>
          <div className="text-sm text-ink-400">{t.description}</div>
          <div className="text-xs text-ink-400">Category: {t.category} · {t.complexity}</div>
          <div className="pt-2">
            <Button>Use template</Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
