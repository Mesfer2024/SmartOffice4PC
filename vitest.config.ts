import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./client/tests/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'client/tests/',
        '**/*.d.ts',
        '**/*.config.*',
        '**/dist/**'
      ],
      thresholds: {
        global: {
          branches: 80,
          functions: 80,
          lines: 80,
          statements: 80
        }
      }
    },
    testTimeout: 30000,
    hookTimeout: 30000
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './client'),
      '@/components': path.resolve(__dirname, './client/components'),
      '@/utils': path.resolve(__dirname, './client/utils'),
      '@/pages': path.resolve(__dirname, './client/pages'),
      '@/hooks': path.resolve(__dirname, './client/hooks'),
      '@/contexts': path.resolve(__dirname, './client/contexts'),
      '@/lib': path.resolve(__dirname, './client/lib')
    }
  }
});
