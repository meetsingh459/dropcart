import { isApiError } from '../../lib/api'
import type { Health, SystemInfo } from './api'

export type ConnectionState = 'connecting' | 'live' | 'offline' | 'unhealthy' | 'error'

interface QueryLike<T> {
  data: T | undefined
  error: unknown
}

/**
 * Sums up the backend connection from the two System requests.
 * The latest outcome wins: a failed refresh counts even if older data is still cached.
 */
export function connectionState(info: QueryLike<SystemInfo>, health: QueryLike<Health>): ConnectionState {
  const errors = [info.error, health.error].filter((e) => e != null)
  if (errors.some((e) => isApiError(e) && e.kind === 'unreachable')) return 'offline'
  if (errors.length > 0) return 'error'
  if (health.data && health.data.status !== 'UP') return 'unhealthy'
  if (info.data && health.data) return 'live'
  return 'connecting'
}

export const connectionLabel: Record<ConnectionState, string> = {
  connecting: 'Connecting',
  live: 'Live',
  offline: 'Offline',
  unhealthy: 'Unhealthy',
  error: 'Error',
}
