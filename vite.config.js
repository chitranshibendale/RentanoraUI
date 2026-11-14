import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Local development forwards /api to the RentanoraProxy API Gateway prod stage.
const PROXY_API_ORIGIN = 'https://sn73u9fevj.execute-api.us-east-1.amazonaws.com';
const PROXY_API_STAGE = '/prod';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: PROXY_API_ORIGIN,
        changeOrigin: true,
        secure: true,
        rewrite: path => `${PROXY_API_STAGE}${path}`,
      },
    },
  },
});
