import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// This config enables React support and Tailwind CSS in the Vite development server.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
