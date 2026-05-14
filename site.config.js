/**
 * BandChat Website Template — Site Configuration
 *
 * This is the single source of truth for all band-specific content.
 * Run `npm run setup` to generate this file interactively,
 * or edit it manually.
 *
 * After editing, run: npm run build
 */

export default {
  // ── Band Identity ──────────────────────────────────────────────
  band: {
    name: 'Your Band Name',
    tagline: 'Your Tagline Here',
    description: 'Configure this site by running npm run setup.',
    location: '',
    genre: '',
    founded: 2025,
    story: [
      'Your band story goes here. Tell your fans who you are, where you came from, and what drives your music.',
      'Add as many paragraphs as you like. Each string in this array becomes a paragraph on the About page.',
    ],
  },

  // ── Domain & Contact ───────────────────────────────────────────
  domain: '',
  emails: {
    info: '',
    privacy: '',
  },

  // ── Social Media ───────────────────────────────────────────────
  social: [],

  // ── Theme ──────────────────────────────────────────────────────
  theme: {
    primaryAccent: '#ff3250',
    secondaryAccent: '#ffc800',
    // Optional font-pair override. When omitted, the build-time theme CSS
    // picks the default pairing for `theme.template` (see FONT_PAIRS in
    // vite.config.js). One of: classic | grunge | playful | editorial |
    // clean | warm | tight | futuristic.
    fontPair: undefined,
  },

  // ── Images ─────────────────────────────────────────────────────
  images: {
    logo: '/images/logos/placeholder-logo.svg',
    ogImage: '/images/logos/placeholder-logo.svg',
    favicon: '/images/icons/favicon.svg',
    heroImages: [
      '/images/site/placeholder-hero.svg',
    ],
  },

  // ── Features (toggle pages on/off) ─────────────────────────────
  features: {
    songs: true,
    archive: true,
    setlists: true,
    timeline: true,
    media: true,
    stats: true,
    blog: false,
    community: false,
    merch: false,
    trivia: true,
    songRequests: true,
    aiAgents: false,
  },

  // ── SEO ────────────────────────────────────────────────────────
  seo: {
    title: 'Your Band Name | Live Music',
    description: 'Live shows, setlists, photos, and more.',
  },

  // ── AI Agents (optional) ───────────────────────────────────────
  agents: null,

  // ── Advanced Customizations ────────────────────────────────────
  // Synced from BandChat's Settings → Website → Advanced Customizations.
  // `useCustomizations: false` is the "revert to plain BandChat sync" kill
  // switch — when false, the customizations object is ignored even if
  // populated (components check the flag and render nothing).
  useCustomizations: false,
  customizations: {
    youtubeUrls: [],
    customLinks: [],
  },
};
