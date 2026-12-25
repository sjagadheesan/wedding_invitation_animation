
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/wedding_invitation_animation/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
