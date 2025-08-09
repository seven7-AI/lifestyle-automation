import { Stat } from '../lib/types'
import { Card } from './ui/Card'
import { TrendingDown, TrendingUp } from 'lucide-react'

export default function StatWidget({ stat }: { stat: Stat }) {
  return (
    <Card className="space-y-2">
      <div className="text-sm text-ink-400">{stat.label}</div>
      <div className="text-2xl font-semibold">{stat.value}</div>
      {stat.delta && (
        <div className={'inline-flex items-center gap-1 text-xs ' + (stat.delta.direction === 'up' ? 'text-emerald-400' : 'text-red-400')}>
          {stat.delta.direction === 'up' ? <TrendingUp size={14}/> : <TrendingDown size={14}/>}
          {stat.delta.value}
        </div>
      )}
    </Card>
  )
}
