import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, readdirSync, existsSync } from 'fs';
import { resolve } from 'path';

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'));

// Load site config (dynamic import not available in vite.config, use eval workaround)
const siteConfigPath = resolve('site.config.js');
let siteConfig;
try {
  // Read and evaluate the config file
  const configSource = readFileSync(siteConfigPath, 'utf-8');
  const match = configSource.match(/export\s+default\s+({[\s\S]*});?\s*$/);
  if (match) {
    siteConfig = new Function('return ' + match[1])();
  } else {
    throw new Error('Could not parse site.config.js');
  }
} catch (err) {
  console.error('Failed to load site.config.js:', err.message);
  process.exit(1);
}

// ── Color Utilities ──────────────────────────────────────────────

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}

function lighten(hex, amount) {
  const { r, g, b } = hexToRgb(hex);
  const lr = Math.min(255, Math.round(r + (255 - r) * amount));
  const lg = Math.min(255, Math.round(g + (255 - g) * amount));
  const lb = Math.min(255, Math.round(b + (255 - b) * amount));
  return `#${lr.toString(16).padStart(2, '0')}${lg.toString(16).padStart(2, '0')}${lb.toString(16).padStart(2, '0')}`;
}

function darken(hex, amount) {
  const { r, g, b } = hexToRgb(hex);
  const dr = Math.round(r * (1 - amount));
  const dg = Math.round(g * (1 - amount));
  const db = Math.round(b * (1 - amount));
  return `#${dr.toString(16).padStart(2, '0')}${dg.toString(16).padStart(2, '0')}${db.toString(16).padStart(2, '0')}`;
}

function generateThemeCSS(config) {
  const primary = config.theme.primaryAccent;
  const secondary = config.theme.secondaryAccent;
  const { r, g, b } = hexToRgb(primary);
  const { r: sr, g: sg, b: sb } = hexToRgb(secondary);

  return `
    <style>
      :root {
        --color-red: ${primary};
        --color-red-light: ${lighten(primary, 0.2)};
        --color-red-dark: ${darken(primary, 0.2)};
        --color-red-glow: rgba(${r}, ${g}, ${b}, 0.3);
        --color-amber: ${secondary};
        --color-amber-light: ${lighten(secondary, 0.2)};
        --color-amber-dark: ${darken(secondary, 0.2)};
        --color-amber-glow: rgba(${sr}, ${sg}, ${sb}, 0.3);
      }
    </style>`;
}

// ── Virtual Module: site-config ──────────────────────────────────

function siteConfigPlugin(config) {
  const virtualId = 'virtual:site-config';
  const resolvedId = '\0' + virtualId;

  return {
    name: 'site-config',
    resolveId(id) {
      if (id === virtualId) return resolvedId;
    },
    load(id) {
      if (id === resolvedId) {
        return `export default ${JSON.stringify(config)}`;
      }
    },
  };
}

// ── HTML Transform: inject meta tags + theme ─────────────────────

function htmlTransformPlugin(config) {
  return {
    name: 'html-transform',
    transformIndexHtml(html) {
      const heroPreload = config.images.heroImages?.[0]
        ? `<link rel="preload" as="image" href="${config.images.heroImages[0]}" />`
        : '';

      return html
        .replace('__SITE_TITLE__', config.seo.title)
        .replace('__SITE_DESCRIPTION__', config.seo.description)
        .replace('__SITE_OG_TITLE__', config.seo.title)
        .replace('__SITE_OG_DESCRIPTION__', config.seo.description)
        .replace('__SITE_OG_IMAGE__', config.images.ogImage)
        .replace('__SITE_OG_URL__', `https://${config.domain}`)
        .replace('__SITE_OG_SITE_NAME__', config.band.name)
        .replace('__SITE_TWITTER_TITLE__', config.seo.title)
        .replace('__SITE_TWITTER_DESCRIPTION__', config.seo.description)
        .replace('__SITE_TWITTER_IMAGE__', config.images.ogImage)
        .replace('<!-- HERO_PRELOAD -->', heroPreload)
        .replace('<!-- THEME_CSS -->', generateThemeCSS(config));
    },
  };
}

// ── Local Media Plugin ───────────────────────────────────────────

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

// ── Vite Config ──────────────────────────────────────────────────

export default defineConfig({
  plugins: [
    react(),
    siteConfigPlugin(siteConfig),
    htmlTransformPlugin(siteConfig),
    localMediaPlugin(),
  ],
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
