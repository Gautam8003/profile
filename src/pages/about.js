import { ABOUT } from '../data/about.js';
import { SITE } from '../config/site.js';
import { escapeAttr, escapeHtml } from '../lib/escape.js';
import { icons } from '../components/icons.js';
import { renderTags } from '../components/ui.js';

export function renderAboutPage() {
  return `
    <section class="page-header">
      <div class="container measure">
        <div class="page-eyebrow">About</div>
        <h1 class="page-title">${escapeHtml(SITE.name)}</h1>
        <p class="page-lead">${escapeHtml(ABOUT.bio[0])}</p>
        <div style="margin-top:24px;display:flex;gap:12px;flex-wrap:wrap;">
          <a class="btn btn-primary btn-sm" href="/resume" data-link>${icons.fileText}<span>View Resume</span></a>
          <a class="btn btn-secondary btn-sm" href="/contact?tab=hiring" data-link>Hiring Inquiry</a>
          <a class="btn btn-secondary btn-sm" href="${escapeAttr(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">${icons.github}<span>GitHub</span></a>
          <a class="btn btn-secondary btn-sm" href="${escapeAttr(SITE.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${icons.linkedin}<span>LinkedIn</span></a>
        </div>
      </div>
    </section>

    <section class="section-tight section-no-border" style="padding-top:0;">
      <div class="container measure">
        <div class="accordion-stack">
          <details class="accordion-item" open>
            <summary class="accordion-trigger">
              <span>Education</span>
              <span aria-hidden="true">${icons.chevronDown}</span>
            </summary>
            <div class="accordion-panel" style="display:flex;flex-direction:column;gap:20px;">
              ${ABOUT.education.map((edu, idx) => `
                <div>
                  <div class="mono" style="font-size:0.75rem;color:var(--accent);">${escapeHtml(edu.period)}</div>
                  <h2 style="font-size:1.12rem;font-weight:700;color:var(--text-primary);margin-top:4px;">${escapeHtml(edu.degree)}</h2>
                  <p style="font-size:0.95rem;color:var(--text-secondary);margin-top:4px;">${escapeHtml(edu.institution)}</p>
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
          </details>

          <details class="accordion-item">
            <summary class="accordion-trigger">
              <span>Certifications (${ABOUT.certifications.length})</span>
              <span aria-hidden="true">${icons.chevronDown}</span>
            </summary>
            <div class="accordion-panel">
              <div style="display:flex;flex-direction:column;gap:14px;">
                ${ABOUT.certifications.map((cert) => `
                  <div style="padding-bottom:12px;border-bottom:1px solid var(--border);">
                    <div class="mono" style="font-size:0.75rem;color:var(--accent);">${escapeHtml(cert.issuer)}</div>
                    <div style="font-size:0.98rem;font-weight:600;color:var(--text-primary);margin-top:2px;">${escapeHtml(cert.name)}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </details>

          <details class="accordion-item">
            <summary class="accordion-trigger">
              <span>Capabilities by Domain</span>
              <span aria-hidden="true">${icons.chevronDown}</span>
            </summary>
            <div class="accordion-panel">
              <div style="display:flex;flex-direction:column;gap:18px;">
                ${ABOUT.capabilities.map((cap) => `
                  <div>
                    <h3 style="font-size:0.98rem;font-weight:700;color:var(--text-primary);">${escapeHtml(cap.domain)}</h3>
                    ${renderTags(cap.items)}
                  </div>
                `).join('')}
              </div>
            </div>
          </details>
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
