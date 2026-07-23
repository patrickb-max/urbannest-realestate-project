import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit()],
  server: {
    port: 5173,
    strictPort: true, // Prevents port-hopping
    host: '0.0.0.0',  // Required for GitHub Codespaces
    proxy: {
      '/api/users': {
        target: 'http://localhost:4001',
        changeOrigin: true
      },
      '/api/properties': {
        target: 'http://localhost:4002',
        changeOrigin: true
      },
      '/api/inquiries': {
        target: 'http://localhost:4003',
        changeOrigin: true
      }
    }
  }
});