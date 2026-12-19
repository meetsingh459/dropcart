import type { ReactNode } from 'react'

/** Small uppercase label used above headings and values. */
export function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-label font-semibold uppercase text-muted ${className}`}>{children}</p>
}
