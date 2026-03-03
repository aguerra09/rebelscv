import fs from 'node:fs';
import path from 'node:path';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  define: {
    __API__: JSON.stringify(process.env.API || 'http://localhost:8081/'),
  },
  esbuild: mode === 'production' ? {
    drop: ['console', 'debugger'],
    legalComments: 'none',
  } : {},
  plugins: [
    svelte(),
  ],
  resolve: {
    alias: (
      fs.readdirSync(path.join(__dirname, 'src'), { withFileTypes: true })
        .filter((f) => f.isDirectory())
        .map(({ name }) => (
          { find: name, replacement: path.join(__dirname, 'src', name) }
        ))
    ),
  },
  server: {
    port: 8080,
  },
}));
