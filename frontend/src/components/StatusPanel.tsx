import type { ReactNode } from 'react'
import { describeError } from '../lib/describeError'

interface ErrorPanelProps {
  error: unknown
  /** Extra sentence, e.g. how the page will recover. */
  hint?: ReactNode
}

export function ErrorPanel({ error, hint }: ErrorPanelProps) {
  const { title, detail } = describeError(error)
  return (
    <div role="alert" className="animate-enter rounded-card border border-danger/60 bg-danger/10 p-5 sm:p-6">
      <p className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight text-paper">
        <span aria-hidden="true" className="inline-block size-2.5 rounded-full bg-danger" />
        {title}
      </p>
      <p className="mt-2 max-w-prose text-muted">{detail}</p>
      {hint ? <p className="mt-3 max-w-prose text-sm text-paper/90">{hint}</p> : null}
    </div>
  )
}

export function Skeleton({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`block animate-pulse rounded bg-line ${className}`} />
}
