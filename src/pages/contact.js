import { SITE } from '../config/site.js';
import { validateInquiry } from '../lib/validation.js';
import { escapeAttr, escapeHtml } from '../lib/escape.js';
import { icons } from '../components/icons.js';

const TRACK_OPTIONS = ['Web App / MVP', 'Backend / Fix', 'AI / Agentic Workflow', 'Other'];
const TIMELINE_OPTIONS = ['Urgent / 1–2 Weeks', '1–2 Months', 'Flexible'];
const BUDGET_OPTIONS = ['Discuss Scope', 'Under ₹25k / $300', '₹25k–₹75k / $300–$900', '₹75k+ / $900+'];
const ROLE_OPTIONS = ['Full-Time', 'Internship', 'Contract'];

function renderFields(intent, selectedTrack) {
  if (intent === 'hiring') {
    return `
      <div class="form-grid">
        <div class="field">
          <label class="field-label" for="f-name">Name *</label>
          <input class="field-input" id="f-name" name="name" type="text" autocomplete="name" required />
          <span class="field-error" data-err="name"></span>
        </div>
        <div class="field">
          <label class="field-label" for="f-company">Company / Team *</label>
          <input class="field-input" id="f-company" name="company" type="text" autocomplete="organization" required />
          <span class="field-error" data-err="company"></span>
        </div>
        <div class="field">
          <label class="field-label" for="f-email">Email *</label>
          <input class="field-input" id="f-email" name="email" type="email" autocomplete="email" required />
          <span class="field-error" data-err="email"></span>
        </div>
        <div class="field">
          <label class="field-label" for="f-role-type">Role Type *</label>
          <select class="field-select" id="f-role-type" name="roleType">
            ${ROLE_OPTIONS.map((opt) => `<option value="${escapeAttr(opt)}">${escapeHtml(opt)}</option>`).join('')}
          </select>
          <span class="field-error" data-err="roleType"></span>
        </div>
        <div class="field field-full">
          <label class="field-label" for="f-job-link">Job Description Link (Optional)</label>
          <input class="field-input" id="f-job-link" name="jobLink" type="url" placeholder="https://..." />
          <span class="field-error" data-err="jobLink"></span>
        </div>
        <div class="field field-full">
          <label class="field-label" for="f-message">Message / Role Details *</label>
          <textarea class="field-textarea" id="f-message" name="message" required placeholder="Share team focus, tech stack, and expected timeline..."></textarea>
          <span class="field-error" data-err="message"></span>
        </div>
      </div>
    `;
  }

  const defaultTrack = TRACK_OPTIONS.includes(selectedTrack) ? selectedTrack : 'Web App / MVP';

  return `
    <div class="form-grid">
      <div class="field">
        <label class="field-label" for="f-name">Name *</label>
        <input class="field-input" id="f-name" name="name" type="text" autocomplete="name" required />
        <span class="field-error" data-err="name"></span>
      </div>
      <div class="field">
        <label class="field-label" for="f-org">Business / Organization *</label>
        <input class="field-input" id="f-org" name="organization" type="text" autocomplete="organization" required />
        <span class="field-error" data-err="organization"></span>
      </div>
      <div class="field">
        <label class="field-label" for="f-email">Email *</label>
        <input class="field-input" id="f-email" name="email" type="email" autocomplete="email" required />
        <span class="field-error" data-err="email"></span>
      </div>
      <div class="field">
        <label class="field-label" for="f-track">Solution Track *</label>
        <select class="field-select" id="f-track" name="track">
          ${TRACK_OPTIONS.map((opt) => `<option value="${escapeAttr(opt)}" ${opt === defaultTrack ? 'selected' : ''}>${escapeHtml(opt)}</option>`).join('')}
        </select>
        <span class="field-error" data-err="track"></span>
      </div>
      <div class="field">
        <label class="field-label" for="f-timeline">Timeline *</label>
        <select class="field-select" id="f-timeline" name="timeline">
          ${TIMELINE_OPTIONS.map((opt) => `<option value="${escapeAttr(opt)}">${escapeHtml(opt)}</option>`).join('')}
        </select>
        <span class="field-error" data-err="timeline"></span>
      </div>
      <div class="field">
        <label class="field-label" for="f-budget">Budget Range (Optional)</label>
        <select class="field-select" id="f-budget" name="budget">
          ${BUDGET_OPTIONS.map((opt) => `<option value="${escapeAttr(opt)}" ${opt === 'Discuss Scope' ? 'selected' : ''}>${escapeHtml(opt)}</option>`).join('')}
        </select>
        <span class="field-error" data-err="budget"></span>
      </div>
      <div class="field field-full">
        <label class="field-label" for="f-message">Brief Goal *</label>
        <textarea class="field-textarea" id="f-message" name="message" required placeholder="Outline what you are building, fixing, or automating..."></textarea>
        <span class="field-error" data-err="message"></span>
      </div>
    </div>
  `;
}

export function renderContactPage(searchParams) {
  const tabParam = searchParams.get('tab');
  const activeTab = tabParam === 'project' ? 'project' : 'hiring';
  const selectedTrack = searchParams.get('track') || '';

  return `
    <section class="page-header">
      <div class="container">
        <div class="page-eyebrow">Contact</div>
        <h1 class="page-title">Start a Conversation</h1>
        <p class="page-lead">
          Choose the path that fits — full-time/internship engineering roles or scoped IT builds and deployment fixes.
        </p>
      </div>
    </section>

    <section class="section" style="padding-top:0;border-top:none;">
      <div class="container">
        <div class="contact-layout">
          <div class="card">
            <div class="tab-switch" role="tablist" aria-label="Inquiry type">
              <button type="button" role="tab" aria-selected="${activeTab === 'hiring'}" class="tab-btn ${activeTab === 'hiring' ? 'is-active' : ''}" data-contact-tab="hiring">
                Hiring / Role Inquiry
              </button>
              <button type="button" role="tab" aria-selected="${activeTab === 'project'}" class="tab-btn ${activeTab === 'project' ? 'is-active' : ''}" data-contact-tab="project">
                IT Project / Freelance
              </button>
            </div>

            <form id="inquiry-form" novalidate>
              <input type="hidden" name="intent" id="f-intent" value="${activeTab}" />
              <div class="honeypot-field" aria-hidden="true">
                <label for="f-website">Website</label>
                <input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off" />
              </div>
              <div id="inquiry-fields">
                ${renderFields(activeTab, selectedTrack)}
              </div>
              <div style="margin-top:20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
                <a class="inline-link" href="/resume" data-link>${icons.fileText}<span>Direct Resume View</span></a>
                <button type="submit" class="btn btn-primary" id="inquiry-submit-btn">Send Inquiry ${icons.arrowRight}</button>
              </div>
              <div id="inquiry-status" style="margin-top:16px;" aria-live="polite"></div>
            </form>
          </div>

          <aside style="display:flex;flex-direction:column;gap:14px;">
            <div class="card">
              <div class="meta-label">Timezone &amp; Availability</div>
              <div style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:0.88rem;color:var(--text-primary);">
                ${icons.clock}<span>${escapeHtml(SITE.timezone)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;margin-top:8px;font-size:0.88rem;color:var(--text-secondary);">
                ${icons.mapPin}<span>${escapeHtml(SITE.location)}</span>
              </div>
              <p style="margin-top:12px;font-size:0.82rem;color:var(--text-muted);">Response window: ${escapeHtml(SITE.responseWindow)}</p>
            </div>

            <div class="card">
              <div class="meta-label">Direct Channels</div>
              <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;">
                <a class="inline-link" href="${escapeAttr(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">${icons.github}<span>github.com/${escapeHtml(SITE.githubHandle)}</span></a>
                <a class="inline-link" href="${escapeAttr(SITE.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${icons.linkedin}<span>linkedin.com/in/${escapeHtml(SITE.linkedinHandle)}</span></a>
                ${SITE.contactEmail
                  ? `<a class="inline-link" href="mailto:${escapeAttr(SITE.contactEmail)}">${icons.mail}<span>${escapeHtml(SITE.contactEmail)}</span></a>`
                  : `<span style="font-size:0.82rem;color:var(--text-muted);">Direct email is not yet configured in environment settings. LinkedIn and this form are active.</span>`}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

export function mountContactPage(container, searchParams) {
  let currentTab = searchParams.get('tab') === 'project' ? 'project' : 'hiring';
  const selectedTrack = searchParams.get('track') || '';

  const tabBtns = Array.from(container.querySelectorAll('[data-contact-tab]'));
  const fieldsWrap = container.querySelector('#inquiry-fields');
  const intentInput = container.querySelector('#f-intent');
  const form = container.querySelector('#inquiry-form');
  const statusEl = container.querySelector('#inquiry-status');
  const submitBtn = container.querySelector('#inquiry-submit-btn');

  function switchTab(next) {
    currentTab = next;
    if (intentInput) intentInput.value = next;
    if (fieldsWrap) fieldsWrap.innerHTML = renderFields(next, selectedTrack);
    if (statusEl) statusEl.innerHTML = '';
    tabBtns.forEach((btn) => {
      const active = btn.getAttribute('data-contact-tab') === next;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    const url = next === 'project' ? '/contact?tab=project' : '/contact?tab=hiring';
    window.history.replaceState({}, '', url);
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab(btn.getAttribute('data-contact-tab') || 'hiring');
    });
  });

  function clearErrors() {
    form?.querySelectorAll('[data-err]').forEach((el) => {
      el.textContent = '';
    });
  }

  function showErrors(errors) {
    Object.entries(errors || {}).forEach(([field, msg]) => {
      const target = form?.querySelector(`[data-err="${field}"]`);
      if (target) target.textContent = msg;
    });
  }

  function buildMailtoFallback(data) {
    if (!SITE.contactEmail) return '';
    const subject = data.intent === 'hiring'
      ? `Role Inquiry: ${data.roleType} — ${data.company}`
      : `Project Inquiry: ${data.track} — ${data.organization}`;
    const body = Object.entries(data).map(([k, v]) => `${k}: ${v || 'N/A'}`).join('\n');
    return `mailto:${encodeURIComponent(SITE.contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    if (statusEl) statusEl.innerHTML = '';

    const fd = new FormData(form);
    const payload = {
      intent: currentTab,
      name: String(fd.get('name') || ''),
      email: String(fd.get('email') || ''),
      company: String(fd.get('company') || ''),
      roleType: String(fd.get('roleType') || ''),
      jobLink: String(fd.get('jobLink') || ''),
      organization: String(fd.get('organization') || ''),
      track: String(fd.get('track') || ''),
      timeline: String(fd.get('timeline') || ''),
      budget: String(fd.get('budget') || 'Discuss Scope'),
      message: String(fd.get('message') || ''),
      website: String(fd.get('website') || '')
    };

    if (payload.website.trim()) {
      statusEl.innerHTML = `<div class="notice notice-success">Inquiry received.</div>`;
      form.reset();
      return;
    }

    const localCheck = validateInquiry(payload);
    if (!localCheck.valid) {
      showErrors(localCheck.errors);
      statusEl.innerHTML = `<div class="notice notice-danger">Please check the highlighted fields before submitting.</div>`;
      return;
    }

    if (submitBtn) submitBtn.disabled = true;

    const mailtoHref = buildMailtoFallback(localCheck.data);
    const mailtoLink = mailtoHref
      ? ` <a class="inline-link" style="margin-left:6px;" href="${escapeAttr(mailtoHref)}">Open in email client →</a>`
      : '';

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const result = await res.json();
        if (res.ok && result.ok) {
          if (result.mode === 'delivered') {
            statusEl.innerHTML = `<div class="notice notice-success">${escapeHtml(result.message)} (Ref: ${escapeHtml(result.referenceId)})</div>`;
            form.reset();
          } else {
            statusEl.innerHTML = `<div class="notice notice-accent"><span>Validated cleanly (Ref: <code>${escapeHtml(result.referenceId)}</code>). Backend email delivery is not configured on this host yet.${mailtoLink}</span></div>`;
          }
          return;
        }
        if (result.errors) {
          showErrors(result.errors);
        }
        statusEl.innerHTML = `<div class="notice notice-danger">${escapeHtml(result.error || 'Could not submit inquiry.')}</div>`;
        return;
      }
      statusEl.innerHTML = `<div class="notice notice-accent"><span>Validated cleanly. This static preview has no mail server attached yet.${mailtoLink}</span></div>`;
    } catch {
      statusEl.innerHTML = `<div class="notice notice-accent"><span>Validated cleanly. Unable to reach /api/inquiry right now.${mailtoLink}</span></div>`;
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  return () => {};
}
