import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
//
// `base` defaults to a relative path so the same build works when it is served
// from a sub-path (GitHub Pages project site: /productivityscore/) and from the
// domain root (Vercel / Render). Set VITE_BASE (e.g. "/") to override.
export default defineConfig(({ command }) => ({
  base: process.env.VITE_BASE || (command === 'build' ? './' : '/'),
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
}))
