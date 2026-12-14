import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import vercel from './vercel.json'

// `vite preview` serves the production headers, so the CSP is tested locally before deploy
const siteHeaders = Object.fromEntries(
  vercel.headers.find((h) => h.source === '/(.*)')!.headers.map((h) => [h.key, h.value]),
)

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { sourcemap: false },
  preview: { headers: siteHeaders },
})
