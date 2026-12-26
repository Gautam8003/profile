import { API_GROUPS, POST_MORTEMS } from '../data/lab.js';
import { escapeAttr, escapeHtml } from '../lib/escape.js';
import { icons } from '../components/icons.js';
import { renderCodeBlock, renderTags } from '../components/ui.js';

function renderEndpointDetail(endpoint) {
  return `
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div class="card">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span class="method-badge method-${escapeAttr(endpoint.method)}">${escapeHtml(endpoint.method)}</span>
          <code style="font-size:0.9rem;color:var(--text-primary);">${escapeHtml(endpoint.path)}</code>
        </div>
        <p style="margin-top:10px;font-size:0.9rem;color:var(--text-secondary);">${escapeHtml(endpoint.summary)}</p>
        <div class="tag-row">
          ${endpoint.statusCodes.map((code) => `<span class="tag">${escapeHtml(code)}</span>`).join('')}
        </div>
      </div>
      ${endpoint.requestSample ? renderCodeBlock('Sample Request Payload (JSON)', endpoint.requestSample, { isJson: true }) : ''}
      ${renderCodeBlock('Representative Response Payload (JSON)', endpoint.responseSample, { isJson: true })}
    </div>
  `;
}

export function renderLabPage(hash = '') {
  const initialGroup = API_GROUPS[0];
  const initialEndpoint = initialGroup.endpoints[0];
  const targetPmId = hash.replace('#', '');

  return `
    <section class="page-header">
      <div class="container">
        <div class="page-eyebrow">Engineering Lab</div>
        <h1 class="page-title">API Contracts &amp; Post-Mortems</h1>
        <p class="page-lead">
          Read-only Swagger-style inspection of representative backend routes alongside concise write-ups of real database, deployment, and embedded debugging wins.
        </p>
      </div>
    </section>

    <section class="section" style="padding-top:12px;">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Read-Only Inspector</div>
            <h2 class="section-title">API Spec Inspector</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${API_GROUPS.map((g, idx) => `
              <button type="button" class="filter-tab ${idx === 0 ? 'is-active' : ''}" data-api-group="${escapeAttr(g.id)}">
                ${escapeHtml(g.name)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="api-layout">
          <div>
            <div class="mono" style="font-size:0.72rem;color:var(--text-muted);margin-bottom:8px;" id="api-group-label">${escapeHtml(initialGroup.baseLabel)}</div>
            <div class="endpoint-list" id="endpoint-list">
              ${initialGroup.endpoints.map((ep, idx) => `
                <button type="button" class="endpoint-btn ${idx === 0 ? 'is-active' : ''}" data-endpoint-id="${escapeAttr(ep.id)}">
                  <span class="method-badge method-${escapeAttr(ep.method)}">${escapeHtml(ep.method)}</span>
                  <span class="endpoint-path">${escapeHtml(ep.path)}</span>
                </button>
              `).join('')}
            </div>
          </div>
          <div id="endpoint-detail">
            ${renderEndpointDetail(initialEndpoint)}
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="postmortems">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Field Notes</div>
            <h2 class="section-title">Debugging Post-Mortems</h2>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:14px;">
          ${POST_MORTEMS.map((pm, idx) => {
            const expanded = targetPmId ? pm.id === targetPmId : idx === 0;
            return `
              <article class="postmortem-card" id="${escapeAttr(pm.id)}">
                <button type="button" class="postmortem-header" data-toggle-pm="${escapeAttr(pm.id)}" aria-expanded="${expanded}">
                  <div>
                    <div class="mono" style="font-size:0.7rem;color:var(--accent);margin-bottom:4px;">${escapeHtml(pm.area)}</div>
                    <h3 style="font-size:1rem;font-weight:600;color:var(--text-primary);">${escapeHtml(pm.title)}</h3>
                    ${renderTags(pm.tags)}
                  </div>
                  <span style="color:var(--text-muted);transform:rotate(${expanded ? '180deg' : '0deg'});transition:transform 0.2s ease;flex-shrink:0;" data-pm-chevron>
                    ${icons.chevronDown}
                  </span>
                </button>
                <div class="postmortem-body" ${expanded ? '' : 'hidden'}>
                  <div class="pm-block">
                    <h4>Symptom</h4>
                    <p>${escapeHtml(pm.symptom)}</p>
                  </div>
                  <div class="pm-block">
                    <h4>Root Cause</h4>
                    <p>${escapeHtml(pm.rootCause)}</p>
                  </div>
                  <div class="pm-block">
                    <h4>Resolution</h4>
                    <p>${escapeHtml(pm.fix)}</p>
                  </div>
                  <div class="pm-block">
                    <h4>Verification</h4>
                    <p>${escapeHtml(pm.verification)}</p>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

export function mountLabPage(container) {
  let activeGroup = API_GROUPS[0];
  const groupBtns = Array.from(container.querySelectorAll('[data-api-group]'));
  const endpointListEl = container.querySelector('#endpoint-list');
  const groupLabelEl = container.querySelector('#api-group-label');
  const detailEl = container.querySelector('#endpoint-detail');

  function renderEndpoints(selectedId) {
    endpointListEl.innerHTML = activeGroup.endpoints.map((ep) => `
      <button type="button" class="endpoint-btn ${ep.id === selectedId ? 'is-active' : ''}" data-endpoint-id="${escapeAttr(ep.id)}">
        <span class="method-badge method-${escapeAttr(ep.method)}">${escapeHtml(ep.method)}</span>
        <span class="endpoint-path">${escapeHtml(ep.path)}</span>
      </button>
    `).join('');
    const current = activeGroup.endpoints.find((ep) => ep.id === selectedId) || activeGroup.endpoints[0];
    detailEl.innerHTML = renderEndpointDetail(current);
  }

  groupBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-api-group');
      activeGroup = API_GROUPS.find((g) => g.id === id) || API_GROUPS[0];
      groupBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (groupLabelEl) groupLabelEl.textContent = activeGroup.baseLabel;
      renderEndpoints(activeGroup.endpoints[0].id);
    });
  });

  endpointListEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-endpoint-id]');
    if (!btn) return;
    renderEndpoints(btn.getAttribute('data-endpoint-id'));
  });

  container.querySelectorAll('[data-toggle-pm]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.postmortem-card');
      const body = card?.querySelector('.postmortem-body');
      const chevron = btn.querySelector('[data-pm-chevron]');
      if (!body) return;
      const open = body.hasAttribute('hidden');
      if (open) {
        body.removeAttribute('hidden');
      } else {
        body.setAttribute('hidden', '');
      }
      btn.setAttribute('aria-expanded', String(open));
      if (chevron) chevron.style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)';
    });
  });

  return () => {};
}
