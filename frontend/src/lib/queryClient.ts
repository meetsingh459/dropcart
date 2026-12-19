import { QueryClient } from '@tanstack/react-query'
import { isApiError } from './api'

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // One quick retry for flaky moments. No retry for 4xx (asking again won't help) or a
        // body that breaks the contract. Polling queries recover on their next interval anyway.
        retry: (failureCount, error) => {
          if (isApiError(error)) {
            if (error.kind === 'invalid') return false
            if (error.kind === 'http' && (error.status ?? 0) < 500) return false
          }
          return failureCount < 1
        },
        retryDelay: 1_000,
        staleTime: 5_000,
      },
    },
  })
}
