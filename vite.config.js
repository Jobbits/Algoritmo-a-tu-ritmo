import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' permite publicar en GitHub Pages o en cualquier subcarpeta.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    open: true, // abre el navegador al ejecutar npm run dev
    watch: {
      // En Windows, revisa los archivos cada 300 ms para detectar cada cambio
      usePolling: true,
      interval: 300,
    },
    hmr: {
      overlay: true, // muestra los errores directamente en la página
    },
  },
});