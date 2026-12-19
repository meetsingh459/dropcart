import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { jsonResponse, renderWithQuery } from '../../test/render'
import { SystemPage } from './SystemPage'

describe('SystemPage', () => {
  it('shows system info and health when the backend answers', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input)
      if (url === '/api/v1/system/info') {
        return jsonResponse({
          name: 'dropcart',
          version: '0.0.1',
          environment: 'local',
          serverTime: '2026-12-19T05:10:00.123456Z',
        })
      }
      if (url === '/actuator/health') return jsonResponse({ status: 'UP' })
      throw new Error(`Unexpected request: ${url}`)
    })

    renderWithQuery(<SystemPage />)

    expect(await screen.findByText('dropcart')).toBeInTheDocument()
    expect(screen.getByText('0.0.1')).toBeInTheDocument()
    expect(screen.getByText('local')).toBeInTheDocument()
    expect(screen.getByText('UP')).toBeInTheDocument()
    expect(screen.getByTestId('connection-state')).toHaveTextContent('Live')
    expect(screen.getByText(/shown in your time zone/i)).toBeInTheDocument()
    expect(document.querySelector('time')).toHaveAttribute('datetime', '2026-12-19T05:10:00.123Z')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('says in plain words that the backend is unreachable when requests fail', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'))

    renderWithQuery(<SystemPage />)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent("Can't reach the backend")
    expect(alert).toHaveTextContent(/update by itself/i)
    expect(screen.queryByText('dropcart')).not.toBeInTheDocument()
    expect(screen.getByTestId('connection-state')).toHaveTextContent('Offline')
  })
})
