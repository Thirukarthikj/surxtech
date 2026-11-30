import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        dindigul: path.resolve(__dirname, 'it-company-in-dindigul.html'),
      },
    },
  },
  server: {
    port: 3000,
    host: true
  }
})
