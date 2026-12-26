import { ABOUT } from '../data/about.js';
import { SITE } from '../config/site.js';
import { escapeAttr, escapeHtml } from '../lib/escape.js';
import { icons } from '../components/icons.js';
import { renderTags } from '../components/ui.js';

export function renderAboutPage() {
  return `
    <section class="page-header">
      <div class="container">
        <div class="page-eyebrow">About &amp; Credentials</div>
        <h1 class="page-title">${escapeHtml(SITE.name)}</h1>
        <p class="page-lead">${escapeHtml(SITE.location)} · ${escapeHtml(SITE.timezone)}</p>
        <div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap;">
          <a class="btn btn-primary btn-sm" href="/resume" data-link>${icons.fileText}<span>View Resume</span></a>
          <a class="btn btn-secondary btn-sm" href="/contact?tab=hiring" data-link>Hiring Inquiry</a>
          <a class="btn btn-secondary btn-sm" href="${escapeAttr(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">${icons.github}<span>GitHub</span></a>
          <a class="btn btn-secondary btn-sm" href="${escapeAttr(SITE.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${icons.linkedin}<span>LinkedIn</span></a>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:16px;">
      <div class="container">
        <div style="max-width:74ch;display:flex;flex-direction:column;gap:14px;">
          ${ABOUT.bio.map((p) => `<p class="case-prose">${escapeHtml(p)}</p>`).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Capabilities</div>
            <h2 class="section-title">Grouped by Engineering Domain</h2>
          </div>
        </div>
        <div class="domain-grid">
          ${ABOUT.capabilities.map((cap) => `
            <div class="card reveal">
              <h3 style="font-size:0.98rem;font-weight:600;color:var(--text-primary);">${escapeHtml(cap.domain)}</h3>
              ${renderTags(cap.items)}
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Academic Background</div>
            <h2 class="section-title">Education</h2>
          </div>
        </div>
        <div class="grid-2">
          ${ABOUT.education.map((edu, idx) => `
            <div class="edu-card reveal">
              <div class="edu-period">${escapeHtml(edu.period)}</div>
              <h3 style="font-size:1.08rem;font-weight:600;color:var(--text-primary);margin-top:6px;">${escapeHtml(edu.degree)}</h3>
              <p style="font-size:0.9rem;color:var(--text-secondary);margin-top:6px;line-height:1.55;">${escapeHtml(edu.institution)}</p>
              ${edu.coursework.length ? `
                <button type="button" class="coursework-toggle" data-toggle-cw="${idx}" aria-expanded="false">
                  <span>View coursework (${edu.coursework.length})</span>
                  ${icons.chevronDown}
                </button>
                <div id="cw-panel-${idx}" hidden>
                  ${renderTags(edu.coursework)}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Verified Credentials</div>
            <h2 class="section-title">Certifications</h2>
          </div>
        </div>
        <div class="grid-3">
          ${ABOUT.certifications.map((cert) => `
            <div class="card reveal">
              <div class="mono" style="font-size:0.7rem;color:var(--accent);text-transform:uppercase;letter-spacing:0.05em;">${escapeHtml(cert.issuer)}</div>
              <h3 style="font-size:0.95rem;font-weight:600;color:var(--text-primary);margin-top:8px;line-height:1.45;">${escapeHtml(cert.name)}</h3>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function mountAboutPage(container) {
  container.querySelectorAll('[data-toggle-cw]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.getAttribute('data-toggle-cw');
      const panel = container.querySelector(`#cw-panel-${idx}`);
      if (!panel) return;
      const open = panel.hasAttribute('hidden');
      if (open) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
      btn.setAttribute('aria-expanded', String(open));
      const label = btn.querySelector('span');
      if (label) {
        label.textContent = open ? label.textContent.replace('View', 'Hide') : label.textContent.replace('Hide', 'View');
      }
    });
  });

  return () => {};
}
