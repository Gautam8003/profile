import { defineConfig, loadEnv } from 'vite';
import { validateInquiry } from './src/lib/validation.js';
import { buildAgentSpecReplay } from './src/lib/agentEngine.js';

const RATE_LIMIT_MAP = new Map();
const WINDOW_MS = 60000;
const MAX_REQUESTS = 8;

function checkRateLimit(key) {
  const now = Date.now();
  const entry = RATE_LIMIT_MAP.get(key) || [];
  const fresh = entry.filter((ts) => now - ts < WINDOW_MS);
  if (fresh.length >= MAX_REQUESTS) {
    RATE_LIMIT_MAP.set(key, fresh);
    return false;
  }
  fresh.push(now);
  RATE_LIMIT_MAP.set(key, fresh);
  return true;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 32768) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function localApiPlugin() {
  return {
    name: 'portfolio-local-api',
    configureServer(server) {
      server.middlewares.use('/api/inquiry', async (req, res) => {
        if (req.method !== 'POST') {
          sendJson(res, 405, { ok: false, error: 'Method not allowed' });
          return;
        }
        const ip = req.socket?.remoteAddress || 'local';
        if (!checkRateLimit(`inquiry:${ip}`)) {
          sendJson(res, 429, { ok: false, error: 'Too many requests. Please wait a minute.' });
          return;
        }
        try {
          const body = await readJsonBody(req);
          if (body.website && String(body.website).trim() !== '') {
            sendJson(res, 200, { ok: true, mode: 'accepted', referenceId: 'filtered' });
            return;
          }
          const validation = validateInquiry(body);
          if (!validation.valid) {
            sendJson(res, 400, { ok: false, errors: validation.errors, error: 'Please fix the highlighted fields.' });
            return;
          }
          sendJson(res, 200, {
            ok: true,
            mode: 'local-fallback',
            referenceId: `INQ-${Date.now().toString(36).toUpperCase()}`,
            message: 'Inquiry validated. Email delivery is not configured in this local environment.'
          });
        } catch {
          sendJson(res, 400, { ok: false, error: 'Unable to parse request payload.' });
        }
      });

      server.middlewares.use('/api/agent-demo', async (req, res) => {
        if (req.method !== 'POST') {
          sendJson(res, 405, { ok: false, error: 'Method not allowed' });
          return;
        }
        try {
          const body = await readJsonBody(req);
          const prompt = typeof body.prompt === 'string' ? body.prompt.trim().slice(0, 600) : '';
          if (!prompt) {
            sendJson(res, 400, { ok: false, error: 'Prompt is required.' });
            return;
          }
          const result = buildAgentSpecReplay(prompt);
          sendJson(res, 200, {
            ok: true,
            mode: 'deterministic-replay',
            model: 'offline-blueprint-engine',
            spec: result
          });
        } catch {
          sendJson(res, 400, { ok: false, error: 'Unable to process blueprint request.' });
        }
      });
    }
  };
}

function siteOriginPlugin(origin) {
  const normalized = origin.replace(/\/+$/, '');
  return {
    name: 'portfolio-site-origin',
    transformIndexHtml(html) {
      if (!normalized) {
        return html;
      }
      return html.replaceAll('https://example.com', normalized);
    },
    generateBundle() {
      if (!normalized) {
        return;
      }
      const routes = ['/', '/work', '/work/velzo', '/work/rentapp', '/work/warebot', '/work/ai-chef', '/work/skin-cancer-recognition', '/work/bank-management-system', '/work/saravana-digital-studio', '/work/kv-travels', '/agents', '/solutions', '/lab', '/about', '/resume', '/contact'];
      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...routes.map((route) => `  <url><loc>${normalized}${route}</loc></url>`),
        '</urlset>'
      ].join('\n');
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${normalized}/sitemap.xml\n` });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const inferredOrigin = env.VITE_SITE_URL
    || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
    || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '');

  return {
    appType: 'spa',
    plugins: [localApiPlugin(), siteOriginPlugin(inferredOrigin)],
    build: {
      outDir: 'dist',
      emptyOutDir: true
    }
  };
});
