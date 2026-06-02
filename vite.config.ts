import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // GitHub Pages project site: https://<user>.github.io/sk_web_tech/
  base: process.env.GITHUB_ACTIONS ? '/sk_web_tech/' : './',
})
