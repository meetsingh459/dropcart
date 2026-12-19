import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import type { ServerResponse } from 'node:http'

// Override with DROPCART_BACKEND=http://host:port npm run dev
const BACKEND = process.env.DROPCART_BACKEND ?? 'http://localhost:8080'

// When the backend is stopped, answer with 502 Bad Gateway (what a real reverse proxy would
// send) instead of Vite's default bare 500, so the UI can say "the backend is not reachable".
const backendProxy = {
  target: BACKEND,
  changeOrigin: true,
  configure: (proxy: { on: (event: 'error', cb: (err: Error, req: unknown, res: unknown) => void) => void }) => {
    proxy.on('error', (_err, _req, res) => {
      const response = res as ServerResponse
      if (typeof response.writeHead !== 'function' || response.headersSent) return
      response.writeHead(502, { 'Content-Type': 'application/json' })
      response.end(JSON.stringify({ error: 'Backend unreachable', target: BACKEND }))
    })
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/api': backendProxy,
      '/actuator': backendProxy,
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
})
