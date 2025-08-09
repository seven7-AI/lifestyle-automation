export type Stat = {
  label: string
  value: string
  delta?: { value: string; direction: 'up' | 'down' }
}

export type Automation = {
  id: string
  name: string
  status: 'active' | 'paused' | 'error'
  lastRun?: string
  nextRun?: string
  category?: string
  description?: string
}

export type Template = {
  id: string
  name: string
  category: string
  description: string
  complexity: 'basic' | 'standard' | 'advanced'
}

export type Execution = {
  id: string
  startedAt: string
  finishedAt?: string
  status: 'success' | 'failed' | 'running'
  output?: any
  error?: string
}
