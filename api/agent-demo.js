import { buildAgentSpecReplay } from '../src/lib/agentEngine.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  let body = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  } catch {
    res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
    return;
  }
  const prompt = typeof body.prompt === 'string' ? body.prompt.trim().slice(0, 600) : '';
  if (!prompt) {
    res.status(400).json({ ok: false, error: 'Prompt is required.' });
    return;
  }

  const ollamaUrl = process.env.OLLAMA_BASE_URL;
  const ollamaModel = process.env.OLLAMA_MODEL || 'llama3.2';

  if (ollamaUrl) {
    try {
      const upstream = await fetch(`${ollamaUrl.replace(/\/+$/, '')}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: ollamaModel,
          stream: false,
          format: 'json',
          messages: [
            {
              role: 'system',
              content: 'Return strictly valid JSON with keys: title, summary, entities (string[]), prismaSchema (string), routes ({method,path,desc}[]), milestones ({phase,scope}[]).'
            },
            { role: 'user', content: prompt }
          ]
        })
      });
      if (upstream.ok) {
        const data = await upstream.json();
        const parsed = JSON.parse(data.message?.content || '{}');
        if (parsed.title && Array.isArray(parsed.entities) && Array.isArray(parsed.routes)) {
          res.status(200).json({ ok: true, mode: 'ollama-live', model: ollamaModel, spec: parsed });
          return;
        }
      }
    } catch {
      res.status(200).json({
        ok: true,
        mode: 'deterministic-replay',
        model: 'offline-blueprint-engine',
        spec: buildAgentSpecReplay(prompt)
      });
      return;
    }
  }

  res.status(200).json({
    ok: true,
    mode: 'deterministic-replay',
    model: 'offline-blueprint-engine',
    spec: buildAgentSpecReplay(prompt)
  });
}
