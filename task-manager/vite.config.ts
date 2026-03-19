import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 5173
  },
  optimizeDeps: {
    exclude: ['@prisma/client']
  },
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, '../shared'),
      'src': path.resolve(__dirname, './src'),
      '../../task-manager-backend/generated/prisma/client': path.resolve(__dirname, './src/prisma-shim.ts')
    }
  },
  build: {
    rollupOptions: {
      external: (id) => id.includes('generated/prisma')
    }
  }
})
