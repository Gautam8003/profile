const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ROLE_TYPES = new Set(['Full-Time', 'Internship', 'Contract']);
const TRACKS = new Set(['Web App / MVP', 'Backend / Fix', 'AI / Agentic Workflow', 'Other']);
const TIMELINES = new Set(['Urgent / 1–2 Weeks', '1–2 Months', 'Flexible']);
const BUDGETS = new Set(['Discuss Scope', 'Under ₹25k / $300', '₹25k–₹75k / $300–$900', '₹75k+ / $900+']);

function asTrimmedString(value, maxLen, singleLine = false) {
  if (typeof value !== 'string') {
    return '';
  }
  const cleaned = singleLine ? value.replace(/[\r\n]+/g, ' ') : value;
  return cleaned.trim().slice(0, maxLen);
}

export function validateInquiry(raw) {
  const payload = raw && typeof raw === 'object' ? raw : {};
  const intent = payload.intent === 'hiring' ? 'hiring' : 'project';
  const errors = {};

  const name = asTrimmedString(payload.name, 100, true);
  const email = asTrimmedString(payload.email, 160, true);
  const message = asTrimmedString(payload.message, 2000);

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (intent === 'hiring') {
    const company = asTrimmedString(payload.company, 120, true);
    const roleType = asTrimmedString(payload.roleType, 40, true);
    const jobLink = asTrimmedString(payload.jobLink, 300, true);

    if (company.length < 2) {
      errors.company = 'Please include your company or team name.';
    }
    if (!ROLE_TYPES.has(roleType)) {
      errors.roleType = 'Select a valid role type.';
    }
    if (jobLink && !/^https?:\/\/\S+$/i.test(jobLink)) {
      errors.jobLink = 'Job link must start with http:// or https://.';
    }
    if (message.length < 10) {
      errors.message = 'Please share a brief role note (at least 10 characters).';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors,
      data: { intent, name, company, email, roleType, jobLink, message }
    };
  }

  const organization = asTrimmedString(payload.organization, 120, true);
  const track = asTrimmedString(payload.track, 60, true);
  const timeline = asTrimmedString(payload.timeline, 40, true);
  const budget = asTrimmedString(payload.budget, 40, true) || 'Discuss Scope';

  if (organization.length < 2) {
    errors.organization = 'Please enter your business or organization name.';
  }
  if (!TRACKS.has(track)) {
    errors.track = 'Select a valid solution track.';
  }
  if (!TIMELINES.has(timeline)) {
    errors.timeline = 'Select a valid target timeline.';
  }
  if (!BUDGETS.has(budget)) {
    errors.budget = 'Select a valid budget range.';
  }
  if (message.length < 12) {
    errors.message = 'Share a short project goal (at least 12 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: { intent, name, organization, email, track, timeline, budget, message }
  };
}
