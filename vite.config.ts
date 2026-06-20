import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: 'mfp-host',
      filename: 'remoteEntry.js',
      exposes: {
        './DashboardPage': './src/pages/dashboard/DashboardPage.tsx',
        './dashboardStore': './src/state/useDashboardStore.ts',
      },
      shared: ['react', 'react-dom', 'zustand', 'antd'],
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
})
