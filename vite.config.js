import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';
import { fileURLToPath } from 'node:url';
import { createRecommendationHandler } from './server/recommendation.js';

export default defineConfig(({ mode }) => {
  // Unprefixed secrets are used only by the Node middleware, never exposed via define.
  const env = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), '');
  const recommendation = {
    name: 'private-ai-endpoint',
    configureServer(server) {
      server.middlewares.use(createRecommendationHandler({ apiKey: env.GEMINI_API_KEY, apiUrl: env.GEMINI_API_URL }));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createRecommendationHandler({ apiKey: env.GEMINI_API_KEY, apiUrl: env.GEMINI_API_URL }));
    },
  };
  return {
    plugins: [react(), basicSsl(), recommendation],
    server: { host: true, port: Number(env.PORT || 3000), strictPort: true },
    build: {
      rollupOptions: {
        input: {
          patient: fileURLToPath(new URL('./index.html', import.meta.url)),
          portal: fileURLToPath(new URL('./doctor/index.html', import.meta.url)),
        },
      },
    },
  };
});
