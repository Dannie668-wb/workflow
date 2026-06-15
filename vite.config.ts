import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      {
        find: /^@langgenius\/dify-ui\/(.+)$/,
        replacement: path.resolve(__dirname, './src/packages/dify-ui/src/$1'),
      },
      {
        find: '#i18n',
        replacement: path.resolve(__dirname, './src/i18n-config/lib.client.ts'),
      },
      {
        find: '@',
        replacement: path.resolve(__dirname, './src'),
      },
    ],
  },
  optimizeDeps: {
    exclude: ['loro-crdt'],
  },
})
