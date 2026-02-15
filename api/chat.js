export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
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
  const { model, system, messages, max_tokens } = req.body;
  if (!model || !messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Missing required fields: model, messages' });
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
        model,
        max_tokens: max_tokens || 1024,
        system,
        messages,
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
