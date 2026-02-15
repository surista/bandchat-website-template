import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, readdirSync, existsSync } from 'fs';
import { resolve } from 'path';

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'));

function localMediaPlugin() {
  const mediaDir = resolve('public/images/media');
  const virtualId = 'virtual:local-media';
  const resolvedId = '\0' + virtualId;

  function getImages() {
    if (!existsSync(mediaDir)) return [];
    return readdirSync(mediaDir)
      .filter(f => /\.(jpe?g|png|webp|gif|avif)$/i.test(f))
      .sort()
      .map(f => `/images/media/${f}`);
  }

  return {
    name: 'local-media',
    resolveId(id) {
      if (id === virtualId) return resolvedId;
    },
    load(id) {
      if (id === resolvedId) {
        return `export default ${JSON.stringify(getImages())}`;
      }
    },
    configureServer(server) {
      server.watcher.add(mediaDir);
      server.watcher.on('all', (event, filePath) => {
        if (filePath.replace(/\\/g, '/').includes('public/images/media')) {
          const mod = server.moduleGraph.getModuleById(resolvedId);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
            server.ws.send({ type: 'full-reload' });
          }
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localMediaPlugin()],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  server: {
    port: 5174,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  }
});
