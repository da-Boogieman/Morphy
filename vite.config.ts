import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'crypto': 'crypto-js'
    }
  },
  optimizeDeps: {
    include: [
      'crypto-js',
      'react',
      'react-dom',
      'idb',
      'comlink',
      '@xenova/transformers',
      'lucide-react'
    ],
    exclude: ['crypto']
  },
  build: {
    target: 'esnext',
    sourcemap: true
  }
});