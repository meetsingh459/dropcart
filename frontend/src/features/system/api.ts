import { useQuery } from '@tanstack/react-query'
import { ApiError, apiGet, expectObject, expectString } from '../../lib/api'

export const SYSTEM_REFRESH_MS = 10_000

/* ---------- GET /api/v1/system/info (docs/api/00-system-info.md) ---------- */

export interface SystemInfo {
  name: string
  version: string
  environment: string
  /** UTC instant, parsed from the ISO-8601 string in the contract. */
  serverTime: Date
}

export function parseSystemInfo(data: unknown): SystemInfo {
  const obj = expectObject(data)
  const rawTime = expectString(obj, 'serverTime')
  const serverTime = new Date(rawTime)
  if (Number.isNaN(serverTime.getTime())) throw new Error('"serverTime" is not an ISO-8601 time')
  return {
    name: expectString(obj, 'name'),
    version: expectString(obj, 'version'),
    environment: expectString(obj, 'environment'),
    serverTime,
  }
}

export function useSystemInfo() {
  return useQuery({
    queryKey: ['system', 'info'],
    queryFn: ({ signal }) => apiGet('/api/v1/system/info', parseSystemInfo, { signal }),
    refetchInterval: SYSTEM_REFRESH_MS,
  })
}

/* ---------- GET /actuator/health (Spring Boot Actuator; not in docs/api yet) ---------- */

/** Actuator's built-in statuses, plus any custom one the backend may add. */
export type HealthStatus = 'UP' | 'DOWN' | 'OUT_OF_SERVICE' | 'UNKNOWN' | (string & {})

export interface Health {
  status: HealthStatus
}

export function parseHealth(data: unknown): Health {
  return { status: expectString(expectObject(data), 'status') }
}

async function fetchHealth(signal: AbortSignal): Promise<Health> {
  try {
    return await apiGet('/actuator/health', parseHealth, { signal })
  } catch (error) {
    // Actuator answers 503 with a body when the app runs but is unhealthy. That is a real
    // health answer ("DOWN"), not a failure to reach the backend.
    if (error instanceof ApiError && error.kind === 'http' && error.status === 503) {
      try {
        return parseHealth(error.body)
      } catch {
        /* fall through to the original error */
      }
    }
    throw error
  }
}

export function useHealth() {
  return useQuery({
    queryKey: ['system', 'health'],
    queryFn: ({ signal }) => fetchHealth(signal),
    refetchInterval: SYSTEM_REFRESH_MS,
  })
}
