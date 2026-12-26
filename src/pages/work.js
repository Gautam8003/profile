import { ADDITIONAL_BUILDS, PROJECTS, WORK_CATEGORIES } from '../data/projects.js';
import { escapeAttr, escapeHtml, isSafeHttpUrl } from '../lib/escape.js';
import { icons } from '../components/icons.js';
import { renderBadge, renderProjectCard, renderTags } from '../components/ui.js';

function filterProjects(category) {
  if (category === 'All') {
    return PROJECTS;
  }
  return PROJECTS.filter((p) => p.category === category);
}

function renderGridContent(category) {
  if (category === 'Agentic AI') {
    return `
      <div class="card" style="grid-column:1 / -1;">
        <div class="project-card-top">
          ${renderBadge('Interactive Blueprint', 'research')}
          <span class="project-role">Architecture R&amp;D Hub</span>
        </div>
        <h3 class="project-title" style="margin-top:12px;">Agentic AI Workflows &amp; Interactive Replay Demos</h3>
        <p class="project-takeaway">
          Agentic work is framed honestly as local-first architecture R&amp;D and deterministic replay blueprints rather than unverified production deployments.
        </p>
        ${renderTags(['Tool Calling', 'Schema Validation', 'Ollama Local', 'Fallback Guards'])}
        <div class="project-card-footer" style="margin-top:18px;">
          <a class="btn btn-primary btn-sm" href="/agents" data-link>
            Open AI &amp; Agents Hub ${icons.arrowRight}
          </a>
        </div>
      </div>
    `;
  }

  const list = filterProjects(category);
  return list.map(renderProjectCard).join('');
}

export function renderWorkPage(searchParams) {
  const requested = searchParams.get('category') || 'All';
  const activeCategory = WORK_CATEGORIES.includes(requested) ? requested : 'All';

  return `
    <section class="page-header">
      <div class="container">
        <div class="page-eyebrow">Work Showcase</div>
        <h1 class="page-title">Case Studies &amp; Engineering Builds</h1>
        <p class="page-lead">
          Full-stack platforms, applied ML/CV prototypes, embedded robotics, and client deliveries — each labeled with honest lifecycle status and architectural takeaways.
        </p>
      </div>
    </section>

    <section class="section" style="padding-top:0;border-top:none;">
      <div class="container">
        <div class="filter-bar" role="tablist" aria-label="Filter projects by category">
          ${WORK_CATEGORIES.map((cat) => `
            <button type="button" role="tab" aria-selected="${cat === activeCategory}" class="filter-tab ${cat === activeCategory ? 'is-active' : ''}" data-filter-cat="${escapeAttr(cat)}">
              ${escapeHtml(cat)}
            </button>
          `).join('')}
        </div>

        <div class="grid-2" id="work-grid">
          ${renderGridContent(activeCategory)}
        </div>

        <div class="shelf-box">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div>
              <div class="mono" style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);">Secondary Shelf</div>
              <h2 style="font-size:1.05rem;font-weight:600;color:var(--text-primary);margin-top:2px;">Additional Builds</h2>
            </div>
          </div>
          <div class="shelf-row">
            ${ADDITIONAL_BUILDS.map((item) => `
              <div class="shelf-item">
                <div>
                  <div style="font-weight:600;font-size:0.95rem;color:var(--text-primary);">${escapeHtml(item.title)}</div>
                  <div class="mono" style="font-size:0.7rem;color:var(--text-muted);margin-top:2px;">${escapeHtml(item.category)} · ${escapeHtml(item.stack.join(', '))}</div>
                  <p style="font-size:0.84rem;color:var(--text-secondary);margin-top:6px;line-height:1.5;">${escapeHtml(item.summary)}</p>
                </div>
                ${isSafeHttpUrl(item.repoUrl)
                  ? `<a class="ext-link" href="${escapeAttr(item.repoUrl)}" target="_blank" rel="noopener noreferrer" style="flex-shrink:0;">Repo ${icons.arrowUpRight}</a>`
                  : ''}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function mountWorkPage(container) {
  const tabs = Array.from(container.querySelectorAll('[data-filter-cat]'));
  const grid = container.querySelector('#work-grid');
  if (!tabs.length || !grid) return () => {};

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-filter-cat') || 'All';
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      grid.innerHTML = renderGridContent(cat);
      grid.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      const nextUrl = cat === 'All' ? '/work' : `/work?category=${encodeURIComponent(cat)}`;
      window.history.replaceState({}, '', nextUrl);
    });
  });

  return () => {};
}
