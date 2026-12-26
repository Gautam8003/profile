const RATE_LIMIT = new Map();
const WINDOW_MS = 60000;
const MAX_REQUESTS = 8;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ROLE_TYPES = new Set(['Full-Time', 'Internship', 'Contract']);
const TRACKS = new Set(['Web App / MVP', 'Backend / Fix', 'AI / Agentic Workflow', 'Other']);
const TIMELINES = new Set(['Urgent / 1–2 Weeks', '1–2 Months', 'Flexible']);
const BUDGETS = new Set(['Discuss Scope', 'Under ₹25k / $300', '₹25k–₹75k / $300–$900', '₹75k+ / $900+']);

function asTrimmed(value, maxLen, singleLine = false) {
  if (typeof value !== 'string') return '';
  const cleaned = singleLine ? value.replace(/[\r\n]+/g, ' ') : value;
  return cleaned.trim().slice(0, maxLen);
}

function validate(raw) {
  const payload = raw && typeof raw === 'object' ? raw : {};
  const intent = payload.intent === 'hiring' ? 'hiring' : 'project';
  const errors = {};
  const name = asTrimmed(payload.name, 100, true);
  const email = asTrimmed(payload.email, 160, true);
  const message = asTrimmed(payload.message, 2000);

  if (name.length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';

  if (intent === 'hiring') {
    const company = asTrimmed(payload.company, 120, true);
    const roleType = asTrimmed(payload.roleType, 40, true);
    const jobLink = asTrimmed(payload.jobLink, 300, true);
    if (company.length < 2) errors.company = 'Company name is required.';
    if (!ROLE_TYPES.has(roleType)) errors.roleType = 'Invalid role type.';
    if (jobLink && !/^https?:\/\/\S+$/i.test(jobLink)) errors.jobLink = 'Job link must use http:// or https://.';
    if (message.length < 10) errors.message = 'Please include a brief note.';
    return { valid: Object.keys(errors).length === 0, errors, data: { intent, name, company, email, roleType, jobLink, message } };
  }

  const organization = asTrimmed(payload.organization, 120, true);
  const track = asTrimmed(payload.track, 60, true);
  const timeline = asTrimmed(payload.timeline, 40, true);
  const budget = asTrimmed(payload.budget, 40, true) || 'Discuss Scope';
  if (organization.length < 2) errors.organization = 'Organization name is required.';
  if (!TRACKS.has(track)) errors.track = 'Invalid solution track.';
  if (!TIMELINES.has(timeline)) errors.timeline = 'Invalid timeline.';
  if (!BUDGETS.has(budget)) errors.budget = 'Invalid budget range.';
  if (message.length < 12) errors.message = 'Please share a brief project goal.';
  return { valid: Object.keys(errors).length === 0, errors, data: { intent, name, organization, email, track, timeline, budget, message } };
}

function allowRequest(ip) {
  const now = Date.now();
  const prev = RATE_LIMIT.get(ip) || [];
  const active = prev.filter((ts) => now - ts < WINDOW_MS);
  if (active.length >= MAX_REQUESTS) {
    RATE_LIMIT.set(ip, active);
    return false;
  }
  active.push(now);
  RATE_LIMIT.set(ip, active);
  return true;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }
  const ip = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  if (!allowRequest(ip)) {
    res.status(429).json({ ok: false, error: 'Rate limit exceeded. Please try again in a minute.' });
    return;
  }

  let body = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  } catch {
    res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
    return;
  }
  if (body.website && String(body.website).trim() !== '') {
    res.status(200).json({ ok: true, mode: 'accepted', referenceId: 'filtered' });
    return;
  }

  const result = validate(body);
  if (!result.valid) {
    res.status(400).json({ ok: false, errors: result.errors, error: 'Please review the highlighted fields.' });
    return;
  }

  const referenceId = `INQ-${Date.now().toString(36).toUpperCase()}`;
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_EMAIL;
  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
  let delivered = false;

  if (resendKey && toEmail) {
    try {
      const subject = result.data.intent === 'hiring'
        ? `[Role Inquiry] ${result.data.roleType} — ${result.data.company}`
        : `[Project Inquiry] ${result.data.track} — ${result.data.organization}`;
      const lines = Object.entries(result.data).map(([k, v]) => `${k}: ${v || 'N/A'}`).join('\n');
      const mailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: result.data.email,
          subject,
          text: `Reference: ${referenceId}\n\n${lines}`
        })
      });
      delivered = mailRes.ok;
    } catch {
      delivered = false;
    }
  } else if (webhookUrl) {
    try {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ referenceId, ...result.data })
      });
      delivered = hookRes.ok;
    } catch {
      delivered = false;
    }
  }

  res.status(200).json({
    ok: true,
    mode: delivered ? 'delivered' : 'fallback',
    referenceId,
    message: delivered
      ? 'Your inquiry has been received. Expect a reply within 24 hours.'
      : 'Inquiry validated cleanly. Email delivery env vars are not configured yet on this host.'
  });
}
