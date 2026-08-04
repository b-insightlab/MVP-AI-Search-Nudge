// Express backend proxy server for AI Search Trust Nudge MVP
// The GROQ_API_KEY is only ever accessed server-side — never sent to the browser.
import express from 'express';
import fetch from 'node-fetch';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 8080;

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

app.use(express.json());

// Serve all static files (index.html, styles.css, src/*, etc.) from the project root
app.use(express.static(path.join(__dirname, '..')));

/**
 * POST /api/nudge
 * Accepts the same JSON body that would have been sent to the Groq API.
 * Forwards it server-side using GROQ_API_KEY from the environment.
 * The key is NEVER included in any response sent back to the client.
 */
app.post('/api/nudge', async (req, res) => {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    // Return a recognisable error so the client-side can fall through to offline fallback
    return res.status(503).json({ error: 'GROQ_API_KEY not configured on server — using offline mode.' });
  }

  try {
    const groqResponse = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(req.body),
      // Mirror the client-side 1500 ms timeout
      signal: AbortSignal.timeout(5000),
    });

    const data = await groqResponse.json();
    // Forward Groq's status code and body as-is; never expose the key
    res.status(groqResponse.status).json(data);
  } catch (err) {
    console.error('[/api/nudge] Groq proxy error:', err.message);
    res.status(502).json({ error: 'Upstream Groq API call failed.' });
  }
});

// Health-check endpoint (useful for Railway and monitoring)
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    groqConfigured: Boolean(process.env.GROQ_API_KEY),
  });
});

app.listen(PORT, () => {
  console.log(`[server] Listening on port ${PORT}`);
  console.log(`[server] GROQ_API_KEY configured: ${Boolean(process.env.GROQ_API_KEY)}`);
});
