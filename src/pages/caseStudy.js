import { getProjectBySlug, PROJECTS } from '../data/projects.js';
import { escapeAttr, escapeHtml, isSafeHttpUrl } from '../lib/escape.js';
import { icons } from '../components/icons.js';
import { renderArchitectureDiagram } from '../components/diagrams.js';
import { renderProjectPreview } from '../components/previews.js';
import { renderBadge, renderCodeBlock, renderTags } from '../components/ui.js';

export function renderCaseStudyPage(slug) {
  const project = getProjectBySlug(slug);
  if (!project) {
    return `
      <section class="page-header">
        <div class="container measure">
          <div class="page-eyebrow">404</div>
          <h1 class="page-title">Case study not found</h1>
          <p class="page-lead">No project matched <code>/work/${escapeHtml(slug)}</code>.</p>
          <div style="margin-top:28px;">
            <a class="btn btn-secondary" href="/work" data-link>${icons.arrowLeft} Back to Work</a>
          </div>
        </div>
      </section>
    `;
  }

  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = idx > 0 ? PROJECTS[idx - 1] : null;
  const nextProject = idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : null;
  const liveUrl = project.liveUrl || project.demoUrl || '';

  const extButtons = [
    isSafeHttpUrl(liveUrl)
      ? `<a class="btn btn-primary btn-sm" href="${escapeAttr(liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live App ${icons.arrowUpRight}</a>`
      : '',
    isSafeHttpUrl(project.repoUrl)
      ? `<a class="btn btn-secondary btn-sm" href="${escapeAttr(project.repoUrl)}" target="_blank" rel="noopener noreferrer">View GitHub ${icons.arrowUpRight}</a>`
      : ''
  ].filter(Boolean).join('');

  return `
    <article class="container measure">
      <header class="case-hero">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/work" data-link>Work</a>
          <span aria-hidden="true">/</span>
          <span>${escapeHtml(project.title)}</span>
        </nav>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
          ${renderBadge(project.lifecycle, project.lifecycleTone)}
          <span class="mono" style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(project.category)}</span>
        </div>
        <h1 class="page-title">${escapeHtml(project.title)}</h1>
        <p class="page-lead">${escapeHtml(project.subtitle)}</p>
        ${renderTags(project.stack)}
        ${extButtons ? `<div style="margin-top:24px;display:flex;gap:12px;flex-wrap:wrap;">${extButtons}</div>` : ''}
        <div class="case-visual-hero">
          ${renderProjectPreview(project.slug, { large: true })}
        </div>
        <div class="notice notice-accent" style="margin-top:22px;">
          <span style="flex-shrink:0;margin-top:2px;">${icons.info}</span>
          <span>${escapeHtml(project.statusNote)}</span>
        </div>
        <div class="case-meta-grid">
          <div>
            <div class="meta-label">Role</div>
            <div class="meta-val">${escapeHtml(project.role)}</div>
          </div>
          <div>
            <div class="meta-label">Category</div>
            <div class="meta-val">${escapeHtml(project.category)}</div>
          </div>
          <div>
            <div class="meta-label">Lifecycle</div>
            <div class="meta-val">${escapeHtml(project.lifecycle)}</div>
          </div>
          <div>
            <div class="meta-label">Core Stack</div>
            <div class="meta-val">${escapeHtml(project.cardTags.slice(0, 2).join(' · '))}</div>
          </div>
        </div>
      </header>

      <section class="case-section">
        <h2>Overview &amp; Context</h2>
        <p class="case-prose">${escapeHtml(project.problem)}</p>
        <p class="case-prose" style="margin-top:14px;">${escapeHtml(project.businessContext)}</p>
      </section>

      <section class="case-section">
        <h2>System Architecture</h2>
        ${renderArchitectureDiagram(project.architecture)}
      </section>

      <section class="case-section">
        <h2>Deep Technical Notes</h2>
        <div class="accordion-stack">
          <details class="accordion-item" open>
            <summary class="accordion-trigger">
              <span>Data Model &amp; Schema Snapshot</span>
              <span aria-hidden="true">${icons.chevronDown}</span>
            </summary>
            <div class="accordion-panel">
              ${renderCodeBlock('Schema / Payload Snapshot', project.dataModel)}
            </div>
          </details>

          <details class="accordion-item">
            <summary class="accordion-trigger">
              <span>API Surface &amp; Routes (${project.apiSurface.length})</span>
              <span aria-hidden="true">${icons.chevronDown}</span>
            </summary>
            <div class="accordion-panel" style="padding:0;">
              <div class="table-scroll">
                <table class="api-table">
                  <thead>
                    <tr>
                      <th>Method</th>
                      <th>Route / Asset</th>
                      <th>Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${project.apiSurface.map((ep) => `
                      <tr>
                        <td><span class="method-badge method-${escapeAttr(ep.method)}">${escapeHtml(ep.method)}</span></td>
                        <td class="mono" style="font-size:0.8rem;color:var(--text-primary);">${escapeHtml(ep.path)}</td>
                        <td style="font-size:0.9rem;color:var(--text-secondary);">${escapeHtml(ep.desc)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </details>

          <details class="accordion-item">
            <summary class="accordion-trigger">
              <span>Trade-offs &amp; Debugging Wins</span>
              <span aria-hidden="true">${icons.chevronDown}</span>
            </summary>
            <div class="accordion-panel">
              <div class="grid-2">
                <div>
                  <div class="meta-label" style="color:var(--accent);margin-bottom:10px;">Engineering Trade-offs</div>
                  <ul class="case-list">
                    ${project.tradeoffs.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                  </ul>
                </div>
                <div>
                  <div class="meta-label" style="color:var(--accent);margin-bottom:10px;">Debugging Wins</div>
                  <ul class="case-list">
                    ${project.debuggingWins.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                  </ul>
                </div>
              </div>
            </div>
          </details>
        </div>
      </section>

      <section class="case-section">
        <h2>Outcome &amp; Next Milestone</h2>
        <div class="grid-2">
          <div class="card">
            <div class="meta-label">Current Outcome</div>
            <p class="case-prose" style="margin-top:8px;">${escapeHtml(project.outcome)}</p>
          </div>
          <div class="card">
            <div class="meta-label">Next Milestone</div>
            <p class="case-prose" style="margin-top:8px;">${escapeHtml(project.nextMilestone)}</p>
          </div>
        </div>
      </section>

      <nav class="case-nav" aria-label="Adjacent case studies">
        ${prevProject
          ? `<a class="case-nav-card" href="/work/${escapeAttr(prevProject.slug)}" data-link>
               <div class="meta-label">← Previous</div>
               <div class="meta-val">${escapeHtml(prevProject.title)}</div>
             </a>`
          : '<div></div>'}
        ${nextProject
          ? `<a class="case-nav-card align-right" href="/work/${escapeAttr(nextProject.slug)}" data-link>
               <div class="meta-label">Next →</div>
               <div class="meta-val">${escapeHtml(nextProject.title)}</div>
             </a>`
          : '<div></div>'}
      </nav>
    </article>
  `;
}
