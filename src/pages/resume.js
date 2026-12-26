import { ABOUT } from '../data/about.js';
import { PROJECTS } from '../data/projects.js';
import { SITE } from '../config/site.js';
import { escapeAttr, escapeHtml } from '../lib/escape.js';
import { icons } from '../components/icons.js';

export function renderResumePage() {
  const selectedProjects = PROJECTS.filter((p) => p.category !== 'Client Work');

  return `
    <section class="page-header">
      <div class="container">
        <div class="resume-toolbar">
          <a class="inline-link" href="/about" data-link>${icons.arrowLeft} Back to About</a>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${SITE.resumePdfUrl
              ? `<a class="btn btn-secondary btn-sm" href="${escapeAttr(SITE.resumePdfUrl)}" download>${icons.download}<span>Download PDF</span></a>`
              : ''}
            <button type="button" class="btn btn-primary btn-sm" id="print-resume-btn">
              ${icons.printer}<span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        <article class="resume-sheet">
          <header class="resume-header">
            <h1 class="resume-name">${escapeHtml(SITE.name)}</h1>
            <div class="resume-role">${escapeHtml(SITE.headline)}</div>
            <div class="resume-contact-row">
              <span>${escapeHtml(SITE.location)}</span>
              ${SITE.contactEmail ? `<span>${escapeHtml(SITE.contactEmail)}</span>` : ''}
              <a href="${escapeAttr(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">github.com/${escapeHtml(SITE.githubHandle)}</a>
              <a href="${escapeAttr(SITE.linkedinUrl)}" target="_blank" rel="noopener noreferrer">linkedin.com/in/${escapeHtml(SITE.linkedinHandle)}</a>
            </div>
          </header>

          <section class="resume-section">
            <h2>Summary</h2>
            <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.6;">
              ${escapeHtml(ABOUT.bio[0])} ${escapeHtml(ABOUT.bio[1])}
            </p>
          </section>

          <section class="resume-section">
            <h2>Selected Engineering Projects</h2>
            ${selectedProjects.map((p) => `
              <div class="resume-entry">
                <div class="resume-entry-head">
                  <span class="resume-entry-title">${escapeHtml(p.title)} — ${escapeHtml(p.lifecycle)}</span>
                  <span class="resume-entry-meta">${escapeHtml(p.stack.join(', '))}</span>
                </div>
                <p>${escapeHtml(p.takeaway)}</p>
              </div>
            `).join('')}
          </section>

          <section class="resume-section">
            <h2>Technical Capabilities</h2>
            ${ABOUT.capabilities.map((cap) => `
              <div style="margin-bottom:6px;font-size:0.86rem;color:var(--text-secondary);">
                <strong style="color:var(--text-primary);">${escapeHtml(cap.domain)}:</strong> ${escapeHtml(cap.items.join(', '))}
              </div>
            `).join('')}
          </section>

          <section class="resume-section">
            <h2>Education</h2>
            ${ABOUT.education.map((edu) => `
              <div class="resume-entry">
                <div class="resume-entry-head">
                  <span class="resume-entry-title">${escapeHtml(edu.degree)}</span>
                  <span class="resume-entry-meta">${escapeHtml(edu.period)}</span>
                </div>
                <p>${escapeHtml(edu.institution)}</p>
              </div>
            `).join('')}
          </section>

          <section class="resume-section" style="margin-bottom:0;">
            <h2>Certifications</h2>
            <ul style="list-style:none;display:flex;flex-direction:column;gap:4px;font-size:0.86rem;color:var(--text-secondary);">
              ${ABOUT.certifications.map((c) => `<li>• ${escapeHtml(c.name)} (${escapeHtml(c.issuer)})</li>`).join('')}
            </ul>
          </section>
        </article>
      </div>
    </section>
  `;
}

export function mountResumePage(container) {
  container.querySelector('#print-resume-btn')?.addEventListener('click', () => {
    window.print();
  });
  return () => {};
}
