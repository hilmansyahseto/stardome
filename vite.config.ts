import { defineConfig } from 'vite';
// base './' agar jalan di GitHub Pages dan di dalam aplikasi Android (Capacitor)
export default defineConfig({ base: './', build: { chunkSizeWarningLimit: 1500 } });
