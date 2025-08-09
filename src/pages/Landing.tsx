import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-ink-900 via-ink-950 to-ink-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <header className="flex items-center justify-between">
          <div className="text-xl font-semibold">Lifestyle Automation</div>
          <div className="space-x-3">
            <Link to="/login" className="text-ink-300 hover:text-white">Login</Link>
            <Link to="/register"><Button>Get Started</Button></Link>
          </div>
        </header>

        <section className="mt-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Automate your day with a <span className="gradient-text">calm, modern</span> assistant
            </h1>
            <p className="mt-6 text-ink-300 text-lg">
              Build and schedule personal workflows, connect your favorite apps, and track
              progress with a playful problem solver—crafted with care.
            </p>
            <div className="mt-8 flex gap-3">
              <Link to="/register"><Button>Start Free</Button></Link>
              <Link to="/dashboard"><Button variant="ghost">Live Preview</Button></Link>
            </div>
          </div>
          <div className="glass rounded-2xl p-6 shadow-glass">
            <div className="aspect-video rounded-xl bg-gradient-to-br from-brand-300/30 via-violet-500/10 to-sky-400/20" />
            <p className="mt-4 text-sm text-ink-300">A glimpse of your upcoming dashboard.</p>
          </div>
        </section>
      </div>
    </div>
  )
}
