import { Card } from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'

export default function Profile() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="text-lg font-semibold mb-3">Profile</h3>
        <div className="space-y-4">
          <Input label="Name" placeholder="Alex Doe" />
          <Input label="Email" type="email" placeholder="you@example.com" />
          <Button>Save changes</Button>
        </div>
      </Card>
      <Card>
        <h3 className="text-lg font-semibold mb-3">Preferences</h3>
        <div className="space-y-4">
          <Input label="Theme" placeholder="Calm Pastels" />
          <Input label="Timezone" placeholder="Auto" />
        </div>
      </Card>
    </div>
  )
}
