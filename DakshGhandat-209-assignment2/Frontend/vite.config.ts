import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/login': 'http://localhost:5001',
      '/register': 'http://localhost:5001',
      '/logout': 'http://localhost:5001',
      '/hospitals': 'http://localhost:5001',
    },
  },
})
