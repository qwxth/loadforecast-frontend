import { readFileSync } from 'node:fs';
import { defineConfig, loadEnv, type ProxyOptions } from 'vite';
import react from '@vitejs/plugin-react';

function proxy(target: string, rewrite?: (path: string) => string): ProxyOptions {
  return {
    target, changeOrigin: true, xfwd: true, rewrite,
    configure(server) {
      server.on('error', (_, __, response) => {
        if ('writeHead' in response && !response.headersSent && !response.writableEnded) {
          response.writeHead(503, { 'Content-Type': 'application/json' });
          response.end(JSON.stringify({ detail: 'Сервис временно недоступен.' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const routes = {
    '/api': proxy(env.LOADFORECAST_API || 'http://127.0.0.1:8000'),
    '/s3': proxy(env.LOADFORECAST_MINIO || 'http://127.0.0.1:9000', (path) => path.replace(/^\/s3/, '')),
  };
  const https = mode === 'lan' && command === 'serve' ? {
    key: readFileSync(env.LOADFORECAST_HTTPS_KEY || 'certs/lan.key'),
    cert: readFileSync(env.LOADFORECAST_HTTPS_CERT || 'certs/lan.crt'),
  } : undefined;
  return {
    base: mode === 'pages' ? env.VITE_PUBLIC_BASE || './' : '/',
    define: mode === 'pages' ? { 'import.meta.env.VITE_MOCK_ONLY': JSON.stringify('true') } : undefined,
    plugins: [react()], server: { proxy: routes }, preview: { proxy: routes, https },
  };
});
