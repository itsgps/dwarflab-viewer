import { defineConfig } from 'electron-vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  main: {
    build: {
      rolldownOptions: {
        external: ['@abandonware/noble'],
      },
    },
  },
  preload: {},
  renderer: {
    plugins: [react(), tailwindcss()],
    worker: { format: 'es' },
    // libde265's Emscripten build breaks under the dev-server dependency optimizer
    optimizeDeps: { exclude: ['@yume-chan/libde265'] },
    build: {
      rolldownOptions: {
        input: './src/renderer/index.html',
      },
    },
  },
});
