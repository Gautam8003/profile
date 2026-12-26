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
          <code style="font-size:0.92rem;color:var(--text-primary);">${escapeHtml(endpoint.path)}</code>
        </div>
        <p style="margin-top:10px;font-size:0.96rem;color:var(--text-secondary);">${escapeHtml(endpoint.summary)}</p>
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
        <h1 class="page-title">API Specs &amp; Post-Mortems</h1>
        <p class="page-lead">Read-only inspection of representative backend contracts and concise debugging write-ups.</p>
      </div>
    </section>

    <section class="section-tight" style="padding-top:16px;">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Read-Only Inspector</div>
            <h2 class="section-title">API Spec Inspector</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${API_GROUPS.map((g, idx) => `
              <button type="button" class="filter-tab ${idx === 0 ? 'is-active' : ''}" data-api-group="${escapeAttr(g.id)}">${escapeHtml(g.name)}</button>
            `).join('')}
          </div>
        </div>

        <div class="api-layout">
          <div>
            <div class="mono" style="font-size:0.75rem;color:var(--text-muted);margin-bottom:8px;" id="api-group-label">${escapeHtml(initialGroup.baseLabel)}</div>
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

    <section class="section-tight" id="postmortems">
      <div class="container measure">
        <div class="page-eyebrow">Field Notes</div>
        <h2 class="section-title" style="margin-bottom:28px;">Debugging Post-Mortems</h2>
        <div class="accordion-stack">
          ${POST_MORTEMS.map((pm, idx) => {
            const expanded = targetPmId ? pm.id === targetPmId : idx === 0;
            return `
              <details class="accordion-item" id="${escapeAttr(pm.id)}" ${expanded ? 'open' : ''}>
                <summary class="accordion-trigger">
                  <div>
                    <div class="mono" style="font-size:0.75rem;color:var(--accent);margin-bottom:4px;">${escapeHtml(pm.area)}</div>
                    <h3 style="font-size:inherit;font-weight:inherit;">${escapeHtml(pm.title)}</h3>
                  </div>
                  <span aria-hidden="true">${icons.chevronDown}</span>
                </summary>
                <div class="accordion-panel">
                  ${renderTags(pm.tags)}
                  <div class="postmortem-body" style="margin-top:18px;">
                    <div class="pm-block"><h4>Symptom</h4><p>${escapeHtml(pm.symptom)}</p></div>
                    <div class="pm-block"><h4>Root Cause</h4><p>${escapeHtml(pm.rootCause)}</p></div>
                    <div class="pm-block"><h4>Resolution</h4><p>${escapeHtml(pm.fix)}</p></div>
                    <div class="pm-block"><h4>Verification</h4><p>${escapeHtml(pm.verification)}</p></div>
                  </div>
                </div>
              </details>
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

  return () => {};
}
