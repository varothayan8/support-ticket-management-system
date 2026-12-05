import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// During development, every request to /api is forwarded to the existing
// Express backend (Project A), so the browser never has CORS issues and
// the frontend code can simply call "/api/...".
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const backend = env.VITE_BACKEND_URL || 'http://localhost:5000';

  return {
    plugins: [react()],
    test: {
    environment: 'jsdom',
    globals: true,
  },
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: backend,
          changeOrigin: true,
        },
      },
    },
  };
});
