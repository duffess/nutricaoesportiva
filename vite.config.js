import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// base './' + singlefile: o dist/index.html abre com dois cliques (file://) e também sobe em qualquer hospedagem.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile({ removeViteModuleLoader: true })],
  build: { assetsInlineLimit: 100000000, cssCodeSplit: false },
  server: { port: 5173, open: true },
});
