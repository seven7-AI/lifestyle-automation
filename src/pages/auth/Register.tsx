import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'

export default function Register() {
  return (
    <div className="max-w-lg mx-auto">
      <Card className="p-8 space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">Create your account</h2>
          <p className="text-ink-400 text-sm">Takes less than a minute</p>
        </div>
        <form className="space-y-4">
          <Input label="Name" placeholder="Alex Doe" required />
          <Input label="Email" type="email" placeholder="you@example.com" required />
          <Input label="Password" type="password" placeholder="••••••••" required />
          <Button className="w-full">Create account</Button>
        </form>
        <p className="text-sm text-ink-400">
          Already have an account? <Link to="/login" className="text-white">Log in</Link>
        </p>
      </Card>
    </div>
  )
}
