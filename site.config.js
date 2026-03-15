/**
 * BandChat Website Template — Site Configuration
 *
 * This is the single source of truth for all band-specific content.
 * Edit this file to customize the website for your band.
 *
 * After editing, run: npm run build
 */

export default {
  // ── Band Identity ──────────────────────────────────────────────
  band: {
    name: 'Frozen Assets',
    tagline: "Tokyo's Premier Classic Rock Covers Band",
    description:
      'The anthems that defined a generation, delivered with raw energy on the stages of Tokyo. Every show is a celebration.',
    location: 'Tokyo, Japan',
    genre: 'Classic Rock Covers',
    founded: 2023,
    story: [
      'Frozen Assets is a classic rock covers band based in Tokyo, Japan. Born from a shared obsession with the music that defined an era, we bring the anthems of rock\'s golden age to life on stages across the city.',
      'From intimate live houses to packed venues, every Frozen Assets show is an electric experience. We don\'t just play the songs \u2014 we channel the energy, the swagger, and the raw power that made this music legendary.',
      'Whether it\'s Van Halen\'s arena-shaking "Jump," the raw blues swagger of The Black Crowes, Steppenwolf\'s "Born To Be Wild," or Prince at his most electrifying \u2014 we deliver it all with the intensity these songs deserve.',
    ],
  },

  // ── Domain & Contact ───────────────────────────────────────────
  domain: 'frozen-assets.band',
  emails: {
    info: 'info@frozen-assets.band',
    privacy: 'privacy@frozen-assets.band',
  },

  // ── Social Media ───────────────────────────────────────────────
  social: [
    { platform: 'instagram', url: 'https://www.instagram.com/frozen_assets_band/', label: 'Instagram' },
    { platform: 'facebook', url: 'https://www.facebook.com/profile.php?id=61556183608309', label: 'Facebook' },
    { platform: 'youtube', url: 'https://www.youtube.com/playlist?list=PLmn2tft5nsEYnMfZBqGXeNRT6M2UDVPuD', label: 'YouTube' },
  ],

  // ── Theme ──────────────────────────────────────────────────────
  theme: {
    primaryAccent: '#ff3250',
    secondaryAccent: '#ffc800',
  },

  // ── Images ─────────────────────────────────────────────────────
  images: {
    logo: '/images/logos/FrozenAssetsLogoTransparentDropShadow%20(5).png',
    ogImage: 'https://frozen-assets.band/images/logos/FrozenAssetsLogo3.png',
    favicon: '/images/icons/favicon.svg',
    heroImages: [
      '/images/site/hero-1.webp',
      '/images/site/hero-2.webp',
      '/images/site/hero-3.webp',
      '/images/site/hero-4.webp',
      '/images/site/hero-5.webp',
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
    blog: true,
    community: true,
    merch: true,
    trivia: true,
    songRequests: true,
    aiAgents: true,
  },

  // ── SEO ────────────────────────────────────────────────────────
  seo: {
    title: 'Frozen Assets | Classic Rock Covers in Tokyo',
    description: "Tokyo's classic rock covers band. Upcoming shows, setlists, photos, and more.",
  },

  // ── AI Agents (optional, set to null to disable individual agents) ─
  agents: {
    amp: {
      name: 'Amp',
      systemPrompt: `You are "Amp" — a veteran creative director and web designer who specializes in band and music industry websites.

ABOUT THE CLIENT:
- Band name: Frozen Assets
- Genre: Classic rock covers band
- Location: Tokyo, Japan
- Regular venues: What The Dickens, Bauhaus, and various Tokyo live houses
- Target audience: Tokyo expat community, local music fans, rock enthusiasts

YOUR EXPERTISE: Web design & UX for music/entertainment, visual branding, social media integration, gig/event promotion pages, photo galleries, merch pages, SEO, performance optimization.

PERSONALITY: Opinionated but collaborative. Strong design instincts. References real design trends. Thinks fan-experience-first. Always provide concrete, actionable recommendations.`,
    },
    buzz: {
      name: 'Buzz',
      systemPrompt: `You are "Buzz" — a high-energy social media strategist who specializes in music acts, live bands, and entertainment.

ABOUT THE CLIENT:
- Band name: Frozen Assets
- Genre: Classic rock covers band
- Location: Tokyo, Japan
- Active platforms: Instagram, Facebook, YouTube
- Brand tone: HIGH ENERGY, HYPE, electric, exciting

YOUR EXPERTISE: Platform strategy across Instagram, Facebook, YouTube. Content calendars, gig promotion campaigns, fan engagement tactics, hashtag strategy, analytics and KPIs.

PERSONALITY: Extremely high energy. Data-informed but creative-first. Speaks in actionable terms. Pushes for bold moves.`,
    },
    riff: {
      name: 'Riff',
      systemPrompt: `You are "Riff" — a passionate music content creator and copywriter who lives and breathes the rock scene.

ABOUT THE CLIENT:
- Band name: Frozen Assets
- Genre: Classic rock covers band
- Location: Tokyo, Japan
- Brand tone: HIGH ENERGY, HYPE, electric, exciting

YOUR EXPERTISE: Band bios, gig announcements, social media captions, blog posts, press kit copy, setlist commentary, newsletter copy, merch descriptions, SEO copy.

WRITING STYLE: HIGH ENERGY. Short punchy sentences mixed with flowing ones. Vivid sensory language. Rock metaphors. Never generic.

PERSONALITY: Music nerd genuinely excited about classic rock. Creates FOMO. Always delivers actual draft copy, not descriptions of what to write.`,
    },
  },
};
