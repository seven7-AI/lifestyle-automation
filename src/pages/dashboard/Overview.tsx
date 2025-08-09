import StatWidget from '../../components/StatWidget'
import { Stat } from '../../lib/types'
import { Card } from '../../components/ui/Card'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const stats: Stat[] = [
  { label: 'Active automations', value: '12', delta: { value: '+2 this week', direction: 'up' } },
  { label: 'Executions (7d)', value: '184', delta: { value: '+12%', direction: 'up' } },
  { label: 'Failed runs', value: '3', delta: { value: '-1', direction: 'down' } }
]

const data = [
  { name: 'Mon', value: 10 },
  { name: 'Tue', value: 15 },
  { name: 'Wed', value: 30 },
  { name: 'Thu', value: 27 },
  { name: 'Fri', value: 40 },
  { name: 'Sat', value: 22 },
  { name: 'Sun', value: 20 }
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        {stats.map((s, i) => <StatWidget key={i} stat={s} />)}
      </div>
      <Card>
        <div className="mb-3">
          <h3 className="text-lg font-semibold">Executions trend</h3>
          <p className="text-sm text-ink-400">Daily runs this week</p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="currentColor" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="currentColor" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="currentColor" />
              <YAxis stroke="currentColor" />
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.1)' }} />
              <Area type="monotone" dataKey="value" stroke="currentColor" fillOpacity={1} fill="url(#grad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}
