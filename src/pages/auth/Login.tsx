import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'

export default function Login() {
  return (
    <div className="max-w-lg mx-auto">
      <Card className="p-8 space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">Welcome back</h2>
          <p className="text-ink-400 text-sm">Log in to continue automating</p>
        </div>
        <form className="space-y-4">
          <Input label="Email" type="email" placeholder="you@example.com" required />
          <Input label="Password" type="password" placeholder="••••••••" required />
          <Button className="w-full">Login</Button>
        </form>
        <p className="text-sm text-ink-400">
          New here? <Link to="/register" className="text-white">Create an account</Link>
        </p>
      </Card>
    </div>
  )
}
