/**
 * The one place the app talks HTTP. Every failure becomes an ApiError:
 *
 * - 'unreachable': no answer from the backend (network failure, timeout, or a gateway
 *   reporting 502/504 because the server behind it is down)
 * - 'http':        the backend answered with a non-2xx status
 * - 'invalid':     the backend answered 2xx, but the body is not what the contract says
 */

export type ApiErrorKind = 'unreachable' | 'http' | 'invalid'

export class ApiError extends Error {
  readonly kind: ApiErrorKind
  readonly path: string
  /** HTTP status, when the server answered. */
  readonly status: number | undefined
  /** Parsed JSON body (or raw text), when the server sent one. */
  readonly body: unknown

  constructor(
    kind: ApiErrorKind,
    path: string,
    message: string,
    details: { status?: number; body?: unknown; cause?: unknown } = {},
  ) {
    super(message, { cause: details.cause })
    this.name = 'ApiError'
    this.kind = kind
    this.path = path
    this.status = details.status
    this.body = details.body
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}

/** Turns unknown JSON into T, or throws. Keeps the contract checked at the edge. */
export type Parser<T> = (data: unknown) => T

export interface RequestOptions {
  signal?: AbortSignal | undefined
  timeoutMs?: number
}

const DEFAULT_TIMEOUT_MS = 8_000
const GATEWAY_STATUSES = new Set([502, 504])

async function readBody(response: Response): Promise<unknown> {
  const text = await response.text()
  if (text === '') return undefined
  try {
    return JSON.parse(text) as unknown
  } catch {
    return text
  }
}

export async function apiGet<T>(path: string, parse: Parser<T>, options: RequestOptions = {}): Promise<T> {
  const { signal, timeoutMs = DEFAULT_TIMEOUT_MS } = options

  // One controller for both the caller's cancel signal and our own timeout.
  const controller = new AbortController()
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    controller.abort()
  }, timeoutMs)
  const forwardAbort = () => controller.abort(signal?.reason)
  signal?.addEventListener('abort', forwardAbort, { once: true })

  let response: Response
  let body: unknown
  try {
    response = await fetch(path, { headers: { Accept: 'application/json' }, signal: controller.signal })
    body = await readBody(response)
  } catch (cause) {
    // The caller cancelled on purpose: pass the abort through untouched.
    if (signal?.aborted) throw cause
    const message = timedOut ? `No answer within ${timeoutMs / 1000}s` : 'Could not reach the server'
    throw new ApiError('unreachable', path, message, { cause })
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', forwardAbort)
  }

  if (!response.ok) {
    const kind: ApiErrorKind = GATEWAY_STATUSES.has(response.status) ? 'unreachable' : 'http'
    throw new ApiError(kind, path, `Server answered ${response.status}`, { status: response.status, body })
  }

  try {
    return parse(body)
  } catch (cause) {
    const reason = cause instanceof Error ? cause.message : String(cause)
    throw new ApiError('invalid', path, `Unexpected response: ${reason}`, { status: response.status, body, cause })
  }
}

/* Small helpers for writing parsers without a schema library. */

export function expectObject(data: unknown): Record<string, unknown> {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new Error('expected a JSON object')
  }
  return data as Record<string, unknown>
}

export function expectString(obj: Record<string, unknown>, key: string): string {
  const value = obj[key]
  if (typeof value !== 'string') throw new Error(`"${key}" should be a string`)
  return value
}
