import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// https://vite.dev/config/
export default defineConfig({
  // Trang chạy tại https://toanvu93.github.io/AI-Engineer-2027/
  base: '/AI-Engineer-2027/',
  plugins: [react()],
  resolve: {
    // Khớp với `paths` trong tsconfig.app.json.
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: false,
  },
});
