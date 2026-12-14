import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import vercel from './vercel.json'

// `vite preview` serves the production headers, so the CSP is tested locally before deploy
const siteHeaders = Object.fromEntries(
  vercel.headers.find((h) => h.source === '/(.*)')!.headers.map((h) => [h.key, h.value]),
)

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, '.', 'VITE_')
  // The address is printed on /privacy and /accessibility, so a production build must not ship without it
  if (command === 'build' && mode === 'production' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(env.VITE_CONTACT_EMAIL ?? '')) {
    throw new Error('Set VITE_CONTACT_EMAIL (see frontend/.env.example) before building for production.')
  }
  return {
    plugins: [react(), tailwindcss()],
    build: { sourcemap: false },
    preview: { headers: siteHeaders },
  }
})
