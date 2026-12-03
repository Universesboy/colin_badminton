import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Output goes to build/ so the Pages workflow and scripts/route-pages.js stay unchanged.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build',
    // Keep roughly the browsers the old Create React App build supported (iOS/Safari 14+),
    // instead of Vite's default (Safari 16.4+), so older iPhones still get the 3D hero.
    target: ['es2020', 'safari14', 'chrome87', 'edge88', 'firefox78'],
    // three.js lives in its own lazy chunk (HeroScene3D); its size is expected.
    chunkSizeWarningLimit: 700,
  },
});
