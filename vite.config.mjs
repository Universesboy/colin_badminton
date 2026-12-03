import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Output goes to build/ so the Pages workflow and scripts/route-pages.js stay unchanged.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build',
  },
});
