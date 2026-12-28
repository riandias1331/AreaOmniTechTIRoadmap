import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' permite abrir o build em qualquer pasta (inclusive dist/index.html direto)
export default defineConfig({
  base: './',
  plugins: [react()],
})
