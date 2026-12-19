import type { ReactNode } from 'react'
import { Label } from '../../components/Label'
import { ErrorPanel, Skeleton } from '../../components/StatusPanel'
import { SYSTEM_REFRESH_MS, useHealth, useSystemInfo } from './api'
import { type ConnectionState, connectionLabel, connectionState } from './connectionState'

const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone
const dateTimeFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'medium' })
const timeFormat = new Intl.DateTimeFormat(undefined, { timeStyle: 'medium' })

function Card({ label, children, wide = false }: { label: string; children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`group rounded-card border border-line bg-ink-raised p-5 transition duration-quick ease-snap hover:border-muted sm:p-6 ${wide ? 'sm:col-span-2' : ''}`}
    >
      <dt className="text-label font-semibold uppercase text-muted">{label}</dt>
      <dd className="mt-3 min-h-9 break-words">{children}</dd>
    </div>
  )
}

const connectionDot: Record<ConnectionState, string> = {
  connecting: 'bg-muted',
  live: 'bg-lime text-lime animate-pulse-dot',
  offline: 'bg-danger',
  unhealthy: 'bg-danger',
  error: 'bg-danger',
}

const valueClass = 'numeric text-2xl font-semibold text-paper sm:text-3xl'

export function SystemPage() {
  const info = useSystemInfo()
  const health = useHealth()

  // Show one plain-words banner. If both requests fail, the info error explains it.
  const bannerError = info.error ?? health.error
  // After a failed refresh, TanStack Query keeps the last good data; mark it as stale.
  const infoIsStale = info.isError && info.data !== undefined
  const connection = connectionState(info, health)

  return (
    <section aria-labelledby="page-title" className="py-section">
      <Label className="flex items-center gap-2">
        <span aria-hidden="true" className={`inline-block size-2 rounded-full ${connectionDot[connection]}`} />
        <span>
          Backend · <span data-testid="connection-state">{connectionLabel[connection]}</span>
        </span>
      </Label>
      <h1 id="page-title" className="mt-3 font-display text-headline font-extrabold uppercase">
        System
      </h1>
      <p className="mt-4 max-w-prose text-muted">
        What's running behind DropCart right now. Checks again every {SYSTEM_REFRESH_MS / 1000} seconds.
      </p>

      <div className="mt-10 space-y-6">
        {bannerError ? (
          <ErrorPanel
            error={bannerError}
            hint={
              <>
                This page keeps checking every {SYSTEM_REFRESH_MS / 1000} seconds and will update by itself as soon as
                the backend is back. To start it locally, run{' '}
                <code className="numeric rounded bg-ink px-1.5 py-0.5 text-lime">cd backend && ./mvnw spring-boot:run</code>.
              </>
            }
          />
        ) : null}

        <dl
          aria-busy={info.isPending || health.isPending}
          className={`grid gap-3 transition-opacity duration-quick sm:grid-cols-2 lg:grid-cols-3 ${infoIsStale ? 'opacity-60' : ''}`}
        >
          <Card label="Health">
            {health.isPending ? (
              <Skeleton className="h-8 w-24" />
            ) : health.isError ? (
              <span className="flex items-center gap-2 text-2xl font-semibold text-danger sm:text-3xl">
                <span aria-hidden="true" className="inline-block size-3 rounded-full bg-danger" />
                Unknown
              </span>
            ) : (
              <span
                className={`flex items-center gap-2 text-2xl font-semibold sm:text-3xl ${health.data.status === 'UP' ? 'text-lime' : 'text-danger'}`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block size-3 rounded-full ${health.data.status === 'UP' ? 'animate-pulse-dot bg-lime' : 'bg-danger'}`}
                />
                <span className="numeric">{health.data.status}</span>
              </span>
            )}
          </Card>

          {info.isPending ? (
            <>
              {['Name', 'Version', 'Environment'].map((label) => (
                <Card key={label} label={label}>
                  <Skeleton className="h-8 w-32" />
                </Card>
              ))}
              <Card label="Server time" wide>
                <Skeleton className="h-8 w-56" />
              </Card>
              <p className="sr-only">Loading system information…</p>
            </>
          ) : info.data ? (
            <>
              <Card label="Name">
                <span className={valueClass}>{info.data.name}</span>
              </Card>
              <Card label="Version">
                <span className={valueClass}>{info.data.version}</span>
              </Card>
              <Card label="Environment">
                <span className="inline-flex items-center rounded-chip border border-lime/60 px-3 py-1 text-sm font-semibold tracking-wider text-lime uppercase">
                  {info.data.environment}
                </span>
              </Card>
              <Card label="Server time" wide>
                <time dateTime={info.data.serverTime.toISOString()} className={valueClass}>
                  {dateTimeFormat.format(info.data.serverTime)}
                </time>
                <p className="mt-2 text-sm text-muted">
                  Shown in your time zone, <span className="numeric text-paper">{localZone}</span>
                </p>
              </Card>
            </>
          ) : (
            <Card label="System info" wide>
              <span className="text-2xl font-semibold text-danger">Unavailable</span>
            </Card>
          )}
        </dl>

        <p className="text-sm text-muted" aria-live="off">
          {info.dataUpdatedAt > 0 ? (
            <>
              {infoIsStale ? 'Last good answer at ' : 'Updated at '}
              <span className="numeric text-paper">{timeFormat.format(info.dataUpdatedAt)}</span>
            </>
          ) : (
            'Waiting for the first answer…'
          )}
          {info.isFetching ? <span className="ml-2 text-lime">· refreshing</span> : null}
        </p>
      </div>
    </section>
  )
}
