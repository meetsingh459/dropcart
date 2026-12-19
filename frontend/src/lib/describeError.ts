import { isApiError } from './api'

export interface ErrorDescription {
  title: string
  detail: string
}

/** Turns any error into a short, plain-language message for people. */
export function describeError(error: unknown): ErrorDescription {
  if (!isApiError(error)) {
    return { title: 'Something went wrong', detail: 'An unexpected error happened in the page.' }
  }
  switch (error.kind) {
    case 'unreachable':
      return {
        title: "Can't reach the backend",
        detail: 'The DropCart server is not answering. It may be stopped or still starting up.',
      }
    case 'invalid':
      return {
        title: 'The backend sent something unexpected',
        detail: `The response does not match the API contract. ${error.message}.`,
      }
    case 'http':
      if (error.status !== undefined && error.status >= 500) {
        return {
          title: 'The backend ran into a problem',
          detail: `It answered with error ${error.status}. Check the backend logs.`,
        }
      }
      return {
        title: 'The request was refused',
        detail: `The backend answered ${error.status ?? 'with an error'} for ${error.path}.`,
      }
  }
}
