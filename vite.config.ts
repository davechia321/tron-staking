import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      nodePolyfills(),
      react()
    ],
    resolve: {
      alias: {
        util: 'buffer/',
      }
    },
    server: {
      host: "localhost",
      port: Number(env.VITE_PORT) || 3000,
    }
  }
})
