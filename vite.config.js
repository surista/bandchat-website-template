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

// ── Font pairings ─────────────────────────────────────────────────
// One opinionated pair per template, plus optional band-level override
// via `theme.fontPair`. Each entry defines heading + body Google Fonts;
// the build-time theme CSS emits both the Google Fonts <link> and the
// CSS variables. Keep in sync with the BandChat Settings → Website UI.
const FONT_PAIRS = {
  classic: {
    name: 'Classic Rock',
    heading: { family: 'Oswald', weights: '400;500;600;700' },
    body: { family: 'Inter', weights: '400;500;600;700' },
  },
  grunge: {
    name: 'Grunge Typewriter',
    heading: { family: 'Anton', weights: '400' },
    body: { family: 'Special Elite', weights: '400' },
  },
  playful: {
    name: 'Playful Pop',
    heading: { family: 'Poppins', weights: '600;700;800' },
    body: { family: 'Poppins', weights: '400;500' },
  },
  editorial: {
    name: 'Editorial Serif',
    heading: { family: 'Playfair Display', weights: '400;700;900' },
    body: { family: 'Lora', weights: '400;500;600' },
  },
  clean: {
    name: 'Clean Modern',
    heading: { family: 'Bebas Neue', weights: '400' },
    body: { family: 'Inter', weights: '400;500;600;700' },
  },
  warm: {
    name: 'Warm & Honest',
    heading: { family: 'Cabin', weights: '500;600;700' },
    body: { family: 'Merriweather', weights: '400;700' },
  },
  tight: {
    name: 'Aggressive Stencil',
    heading: { family: 'Black Ops One', weights: '400' },
    body: { family: 'Roboto Condensed', weights: '400;500;700' },
  },
  futuristic: {
    name: 'Futuristic',
    heading: { family: 'Orbitron', weights: '400;700;900' },
    body: { family: 'Space Grotesk', weights: '400;500;700' },
  },
};

// Maps a `theme.template` design choice to its default font pairing. Bands
// without an explicit `theme.fontPair` get this. Setting fontPair overrides.
const TEMPLATE_DEFAULT_FONT_PAIR = {
  rock: 'classic',
  grunge: 'grunge',
  pop: 'playful',
  jazz: 'editorial',
  covers: 'clean',
  country: 'warm',
  metal: 'tight',
  electronic: 'futuristic',
};

function resolveFontPair(config) {
  const explicit = config.theme?.fontPair;
  if (explicit && FONT_PAIRS[explicit]) return FONT_PAIRS[explicit];
  const fromTemplate = TEMPLATE_DEFAULT_FONT_PAIR[config.theme?.template];
  if (fromTemplate && FONT_PAIRS[fromTemplate]) return FONT_PAIRS[fromTemplate];
  return FONT_PAIRS.classic;
}

function googleFontsUrl(pair) {
  const fam = (f) => `family=${encodeURIComponent(f.family).replace(/%20/g, '+')}:wght@${f.weights}`;
  // De-dupe if heading and body share a family (e.g. Poppins both)
  const same = pair.heading.family === pair.body.family;
  const parts = same
    ? [`family=${encodeURIComponent(pair.heading.family).replace(/%20/g, '+')}:wght@${pair.heading.weights};${pair.body.weights}`]
    : [fam(pair.heading), fam(pair.body)];
  return `https://fonts.googleapis.com/css2?${parts.join('&')}&display=swap`;
}

function generateThemeCSS(config) {
  const primary = config.theme.primaryAccent;
  const secondary = config.theme.secondaryAccent;
  const { r, g, b } = hexToRgb(primary);
  const { r: sr, g: sg, b: sb } = hexToRgb(secondary);

  const pair = resolveFontPair(config);
  const fontsHref = googleFontsUrl(pair);

  return `
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="${fontsHref}" rel="stylesheet" />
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
        --font-heading: '${pair.heading.family}', 'Impact', sans-serif;
        --font-body: '${pair.body.family}', -apple-system, system-ui, sans-serif;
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
