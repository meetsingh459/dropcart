import { isApiError } from '../../lib/api'
import { useHealth } from './api'

type Tone = 'ok' | 'bad' | 'unknown'

function useHealthSummary(): { tone: Tone; text: string } {
  const health = useHealth()
  if (health.isPending) return { tone: 'unknown', text: 'Checking backend' }
  if (health.isError) {
    const offline = isApiError(health.error) && health.error.kind === 'unreachable'
    return { tone: 'bad', text: offline ? 'Backend offline' : 'Backend health check failed' }
  }
  return health.data.status === 'UP'
    ? { tone: 'ok', text: 'Backend online' }
    : { tone: 'bad', text: `Backend ${health.data.status.toLowerCase().replaceAll('_', ' ')}` }
}

const toneClass: Record<Tone, string> = {
  ok: 'bg-lime text-lime animate-pulse-dot',
  bad: 'bg-danger text-danger',
  unknown: 'bg-muted text-muted',
}

/** Tiny live health indicator for the header. Text is visible from sm up, and always to screen readers. */
export function HealthDot() {
  const { tone, text } = useHealthSummary()
  return (
    <span role="status" title={text} className="flex items-center gap-2 text-xs text-muted">
      <span aria-hidden="true" className={`inline-block size-2.5 shrink-0 rounded-full ${toneClass[tone]}`} />
      <span className="sr-only sm:not-sr-only">{text}</span>
    </span>
  )
}
