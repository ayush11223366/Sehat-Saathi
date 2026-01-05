import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

export default defineConfig({
  plugins: [react(), basicSsl()],
  root: 'frontend',
  server: {
    host: true,
    https: true,
    port: 3000,
  },
});


