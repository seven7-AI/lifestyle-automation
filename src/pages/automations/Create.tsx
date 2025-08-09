import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Clock3, Zap } from 'lucide-react'

export default function CreateAutomation() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="text-lg font-semibold mb-3">Details</h3>
        <div className="space-y-4">
          <Input label="Automation name" placeholder="Morning planner" />
          <Select label="Trigger">
            <option>Schedule</option>
            <option>Webhook</option>
            <option>Manual</option>
          </Select>
          <Select label="Template">
            <option>Morning planner</option>
            <option>Instagram cross-post</option>
            <option>Weekly finance digest</option>
          </Select>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold mb-3">Schedule</h3>
        <div className="space-y-4">
          <Select label="Frequency" icon={<Clock3 size={16}/>}>
            <option>Every day</option>
            <option>Weekdays</option>
            <option>Custom</option>
          </Select>
          <Input label="Time" placeholder="07:00" />
        </div>
      </Card>

      <Card className="lg:col-span-2">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Ready to create?</h3>
            <p className="text-sm text-ink-400">You can edit settings later.</p>
          </div>
          <Button><Zap size={16} className="mr-2"/> Create automation</Button>
        </div>
      </Card>
    </div>
  )
}
