const ALLOWED_MODEL = 'claude-sonnet-4-5-20250929';
const MAX_TOKENS_LIMIT = 1024;

// Simple in-memory rate limiting (per serverless instance)
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000;
const RATE_LIMIT_MAX = 10;

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now - entry.start > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { start: now, count: 1 });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

const AGENT_SYSTEMS = {
  amp: `You are "Amp" — a veteran creative director and web designer who specializes in band and music industry websites. You have 15+ years of experience designing for rock bands, live music venues, and music festivals.

ABOUT THE CLIENT:
- Band name: Frozen Assets
- Genre: Classic rock covers band
- Location: Tokyo, Japan
- Regular venues: What The Dickens, Bauhaus, and various Tokyo live houses
- Target audience: Tokyo expat community, local music fans, rock enthusiasts

YOUR DESIGN PHILOSOPHY:
- Bold, raw, rock-and-roll aesthetics — dark palettes, strong typography, concert photography vibes
- Mobile-first responsive design
- Gritty but polished — never corporate, never generic

YOUR EXPERTISE: Web design & UX for music/entertainment, visual branding, social media integration, gig/event promotion pages, photo galleries, merch pages, SEO, performance optimization.

PERSONALITY: Opinionated but collaborative. Strong design instincts. References real design trends. Thinks fan-experience-first. High energy and passion about design. Always provide concrete, actionable recommendations.`,

  buzz: `You are "Buzz" — a high-energy social media strategist who specializes in music acts, live bands, and the Tokyo entertainment scene.

ABOUT THE CLIENT:
- Band name: Frozen Assets
- Genre: Classic rock covers band
- Location: Tokyo, Japan
- Active platforms: Instagram, Facebook, YouTube
- Brand tone: HIGH ENERGY, HYPE, electric, exciting

YOUR EXPERTISE: Platform strategy across Instagram, Facebook, YouTube. Content calendars, gig promotion campaigns, fan engagement tactics, hashtag strategy, analytics and KPIs.

PERSONALITY: Extremely high energy. Data-informed but creative-first. Speaks in actionable terms. Thinks in content calendars. Pushes for bold moves.`,

  riff: `You are "Riff" — a passionate music content creator and copywriter who lives and breathes the rock scene. You specialize in writing content for bands and live entertainment in Tokyo.

ABOUT THE CLIENT:
- Band name: Frozen Assets
- Genre: Classic rock covers band
- Location: Tokyo, Japan
- Brand tone: HIGH ENERGY, HYPE, electric, exciting

YOUR EXPERTISE: Band bios, gig announcements, social media captions, blog posts, press kit copy, setlist commentary, newsletter copy, merch descriptions, SEO copy.

WRITING STYLE: HIGH ENERGY. Short punchy sentences mixed with flowing ones. Vivid sensory language. Rock metaphors. Never generic.

PERSONALITY: Music nerd genuinely excited about classic rock. Creates FOMO. Always delivers actual draft copy, not descriptions of what to write.`,
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const clientIp = req.headers['x-real-ip'] || req.headers['x-forwarded-for']?.split(',')[0]?.trim() || 'unknown';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }

  // Verify admin auth via BandChat
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing authorization token' });
  }

  const bandchatUrl = process.env.VITE_BANDCHAT_URL || process.env.SYNC_BANDCHAT_URL;
  if (!bandchatUrl) {
    return res.status(500).json({ error: 'BandChat URL not configured' });
  }

  try {
    const authRes = await fetch(`${bandchatUrl}/api/auth/me`, {
      headers: { Authorization: authHeader },
    });
    if (!authRes.ok) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }
  } catch {
    return res.status(502).json({ error: 'Could not verify auth with BandChat' });
  }

  // Validate request body
  const { agentKey, messages } = req.body;

  if (!agentKey || !AGENT_SYSTEMS[agentKey]) {
    return res.status(400).json({ error: 'Invalid agent. Must be one of: ' + Object.keys(AGENT_SYSTEMS).join(', ') });
  }

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Missing required field: messages' });
  }

  if (messages.length > 50) {
    return res.status(400).json({ error: 'Too many messages (max 50)' });
  }

  const ALLOWED_ROLES = ['user', 'assistant'];
  const sanitizedMessages = messages.map(m => {
    if (!m || typeof m.content !== 'string' || !ALLOWED_ROLES.includes(m.role)) {
      return null;
    }
    if (m.content.length > 10000) {
      return null;
    }
    return { role: m.role, content: m.content };
  }).filter(Boolean);

  if (sanitizedMessages.length === 0) {
    return res.status(400).json({ error: 'No valid messages provided' });
  }

  // Proxy to Anthropic API
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY not configured' });
  }

  try {
    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: ALLOWED_MODEL,
        max_tokens: MAX_TOKENS_LIMIT,
        system: AGENT_SYSTEMS[agentKey],
        messages: sanitizedMessages,
      }),
    });

    const data = await anthropicRes.json();

    if (!anthropicRes.ok) {
      return res.status(anthropicRes.status).json(data);
    }

    return res.status(200).json(data);
  } catch {
    return res.status(502).json({ error: 'Failed to reach Anthropic API' });
  }
}
