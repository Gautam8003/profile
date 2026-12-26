import { LOCAL_FIRST_PRINCIPLES, SAMPLE_BRIEFS, TRACE_SCENARIOS } from '../data/agents.js';
import { buildAgentSpecReplay } from '../lib/agentEngine.js';
import { escapeAttr, escapeHtml } from '../lib/escape.js';
import { icons } from '../components/icons.js';
import { highlightJson, renderBadge, renderCodeBlock } from '../components/ui.js';

function renderSpecResult(spec, modeLabel) {
  return `
    <div class="card" style="margin-top:20px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div>
          <div class="mono" style="font-size:0.7rem;color:var(--accent);text-transform:uppercase;letter-spacing:0.06em;">Generated System Spec</div>
          <h3 style="font-size:1.2rem;font-weight:600;color:var(--text-primary);margin-top:4px;">${escapeHtml(spec.title)}</h3>
        </div>
        ${renderBadge(modeLabel, 'research')}
      </div>
      <p style="margin-top:8px;font-size:0.9rem;color:var(--text-secondary);">${escapeHtml(spec.summary)}</p>

      <div style="margin-top:16px;">
        <div class="meta-label" style="margin-bottom:8px;">Core Domain Entities</div>
        <div class="tag-row" style="margin-top:0;">
          ${(spec.entities || []).map((e) => `<span class="tag">${escapeHtml(e)}</span>`).join('')}
        </div>
      </div>

      <div class="spec-output-grid">
        ${renderCodeBlock('Prisma Schema Snippet', spec.prismaSchema || '')}
        <div class="card" style="padding:0;overflow:hidden;">
          <table class="api-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>API Route</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              ${(spec.routes || []).map((r) => `
                <tr>
                  <td><span class="method-badge method-${escapeAttr(r.method)}">${escapeHtml(r.method)}</span></td>
                  <td class="mono" style="font-size:0.74rem;color:var(--text-primary);">${escapeHtml(r.path)}</td>
                  <td style="font-size:0.8rem;color:var(--text-secondary);">${escapeHtml(r.desc)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div style="margin-top:18px;">
        <div class="meta-label" style="margin-bottom:10px;">Suggested Milestone Phases</div>
        <div class="process-grid">
          ${(spec.milestones || []).map((m) => `
            <div class="card" style="padding:14px 16px;background:var(--bg-subtle);">
              <div class="mono" style="font-size:0.7rem;color:var(--accent);">${escapeHtml(m.phase)}</div>
              <p style="font-size:0.84rem;color:var(--text-secondary);margin-top:4px;">${escapeHtml(m.scope)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

export function renderAgentsPage() {
  const initialScenario = TRACE_SCENARIOS[0];
  const initialStep = initialScenario.steps[0];
  const initialSpec = buildAgentSpecReplay(SAMPLE_BRIEFS[0].prompt);

  return `
    <section class="page-header">
      <div class="container">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
          ${renderBadge('Interactive Blueprint', 'research')}
          ${renderBadge('R&D Prototype', 'prototype')}
        </div>
        <h1 class="page-title">AI &amp; Agentic AI Hub</h1>
        <p class="page-lead">
          Architecture R&amp;D and deterministic interactive blueprints illustrating how tool-calling pipelines validate outputs, bound side effects, and run locally without paid API lock-in. These are honest design prototypes, not unverified production deployments.
        </p>
      </div>
    </section>

    <section class="section" id="trace" style="padding-top:20px;">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Trace Inspector</div>
            <h2 class="section-title">Interactive Execution Trace Viewer</h2>
            <p class="section-subtitle">Step through User Goal → Planner → Tool / API Call → Schema Validation → Output / Human Approval.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${TRACE_SCENARIOS.map((s, i) => `
              <button type="button" class="filter-tab ${i === 0 ? 'is-active' : ''}" data-scenario-idx="${i}">
                ${escapeHtml(s.label)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="agent-controls">
          <span class="mono" style="font-size:0.78rem;color:var(--text-muted);" id="trace-subtitle">${escapeHtml(initialScenario.subtitle)}</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="trace-play-btn">${icons.play}<span>Play</span></button>
            <button type="button" class="btn btn-secondary btn-sm" id="trace-step-btn">${icons.stepForward}<span>Step</span></button>
            <button type="button" class="btn btn-secondary btn-sm" id="trace-reset-btn">${icons.reset}<span>Reset</span></button>
          </div>
        </div>

        <div class="agent-layout">
          <div class="step-list" id="trace-step-list" role="tablist" aria-label="Execution trace steps">
            ${initialScenario.steps.map((st, idx) => `
              <button type="button" role="tab" aria-selected="${idx === 0}" class="step-btn ${idx === 0 ? 'is-active' : ''}" data-trace-step="${idx}">
                <span class="step-btn-index">0${idx + 1} / 0${initialScenario.steps.length}</span>
                <span class="step-btn-name">${escapeHtml(st.stage)}</span>
                <span class="step-btn-role">${escapeHtml(st.role)}</span>
              </button>
            `).join('')}
          </div>
          <div id="trace-detail-panel">
            <div class="card" style="margin-bottom:14px;">
              <div class="meta-label">Stage Summary</div>
              <p class="case-prose" style="margin-top:6px;" id="trace-summary">${escapeHtml(initialStep.summary)}</p>
            </div>
            <div id="trace-json-wrap">
              ${renderCodeBlock(`${initialStep.stage} · JSON Payload`, initialStep.payload, { isJson: true })}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="brief-demo">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Offline Replay Demo</div>
            <h2 class="section-title">Client Brief → System Spec</h2>
            <p class="section-subtitle">Pick a sample prompt or enter a brief to generate structured entities, Prisma schema, API routes, and delivery phases. Uses optional /api/agent-demo with instant zero-key fallback.</p>
          </div>
        </div>

        <div class="card">
          <div class="prompt-chip-row">
            ${SAMPLE_BRIEFS.map((b, i) => `
              <button type="button" class="prompt-chip" data-sample-brief="${i}">${escapeHtml(b.label)}</button>
            `).join('')}
          </div>
          <form id="brief-form" style="display:flex;flex-direction:column;gap:12px;">
            <label class="field-label" for="brief-input">Project brief</label>
            <textarea class="field-textarea" id="brief-input" rows="3" maxlength="600" placeholder="Describe the web platform, portal, or automation workflow you want scoped...">${escapeHtml(SAMPLE_BRIEFS[0].prompt)}</textarea>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
              <span class="mono" style="font-size:0.74rem;color:var(--text-muted);">Works offline with deterministic cached replay traces · No paid API keys required</span>
              <button type="submit" class="btn btn-primary btn-sm" id="brief-submit-btn">${icons.sparkles}<span>Generate Blueprint</span></button>
            </div>
          </form>
        </div>

        <div id="brief-output">
          ${renderSpecResult(initialSpec, 'Offline Replay')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Engineering Approach</div>
            <h2 class="section-title">Local-First, Cost-Conscious AI Engineering</h2>
          </div>
        </div>
        <div class="grid-4">
          ${LOCAL_FIRST_PRINCIPLES.map((p) => `
            <div class="card reveal">
              <h3 style="font-size:0.96rem;font-weight:600;color:var(--text-primary);margin-bottom:8px;">${escapeHtml(p.title)}</h3>
              <p style="font-size:0.84rem;color:var(--text-secondary);line-height:1.55;">${escapeHtml(p.description)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function mountAgentsPage(container) {
  let scenarioIdx = 0;
  let stepIdx = 0;
  let timer = null;

  const scenarioBtns = Array.from(container.querySelectorAll('[data-scenario-idx]'));
  const stepListEl = container.querySelector('#trace-step-list');
  const subtitleEl = container.querySelector('#trace-subtitle');
  const summaryEl = container.querySelector('#trace-summary');
  const jsonWrapEl = container.querySelector('#trace-json-wrap');
  const playBtn = container.querySelector('#trace-play-btn');
  const stepBtn = container.querySelector('#trace-step-btn');
  const resetBtn = container.querySelector('#trace-reset-btn');

  function stopPlay() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
    if (playBtn) {
      playBtn.innerHTML = `${icons.play}<span>Play</span>`;
    }
  }

  function renderStepList() {
    const sc = TRACE_SCENARIOS[scenarioIdx];
    stepListEl.innerHTML = sc.steps.map((st, idx) => `
      <button type="button" role="tab" aria-selected="${idx === stepIdx}" class="step-btn ${idx === stepIdx ? 'is-active' : ''}" data-trace-step="${idx}">
        <span class="step-btn-index">0${idx + 1} / 0${sc.steps.length}</span>
        <span class="step-btn-name">${escapeHtml(st.stage)}</span>
        <span class="step-btn-role">${escapeHtml(st.role)}</span>
      </button>
    `).join('');
  }

  function renderActiveStep() {
    const sc = TRACE_SCENARIOS[scenarioIdx];
    const st = sc.steps[stepIdx];
    if (subtitleEl) subtitleEl.textContent = sc.subtitle;
    if (summaryEl) summaryEl.textContent = st.summary;
    if (jsonWrapEl) {
      jsonWrapEl.innerHTML = renderCodeBlock(`${st.stage} · JSON Payload`, st.payload, { isJson: true });
    }
    stepListEl.querySelectorAll('[data-trace-step]').forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === stepIdx);
      btn.setAttribute('aria-selected', String(idx === stepIdx));
    });
  }

  scenarioBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopPlay();
      scenarioIdx = Number(btn.getAttribute('data-scenario-idx'));
      stepIdx = 0;
      scenarioBtns.forEach((b, i) => b.classList.toggle('is-active', i === scenarioIdx));
      renderStepList();
      renderActiveStep();
    });
  });

  stepListEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-trace-step]');
    if (!btn) return;
    stopPlay();
    stepIdx = Number(btn.getAttribute('data-trace-step'));
    renderActiveStep();
  });

  playBtn?.addEventListener('click', () => {
    if (timer) {
      stopPlay();
      return;
    }
    playBtn.innerHTML = `${icons.pause}<span>Pause</span>`;
    timer = window.setInterval(() => {
      const len = TRACE_SCENARIOS[scenarioIdx].steps.length;
      if (stepIdx >= len - 1) {
        stopPlay();
        return;
      }
      stepIdx += 1;
      renderActiveStep();
    }, 1800);
  });

  stepBtn?.addEventListener('click', () => {
    stopPlay();
    const len = TRACE_SCENARIOS[scenarioIdx].steps.length;
    stepIdx = (stepIdx + 1) % len;
    renderActiveStep();
  });

  resetBtn?.addEventListener('click', () => {
    stopPlay();
    stepIdx = 0;
    renderActiveStep();
  });

  const briefInput = container.querySelector('#brief-input');
  const briefForm = container.querySelector('#brief-form');
  const briefOutput = container.querySelector('#brief-output');
  const briefSubmitBtn = container.querySelector('#brief-submit-btn');

  async function runBrief(promptText) {
    const clean = promptText.trim();
    if (!clean || !briefOutput) return;
    if (briefSubmitBtn) briefSubmitBtn.disabled = true;

    try {
      const res = await fetch('/api/agent-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: clean })
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        if (data.ok && data.spec) {
          const badgeText = data.mode === 'ollama-live' ? `Live Ollama (${data.model})` : 'Offline Replay';
          briefOutput.innerHTML = renderSpecResult(data.spec, badgeText);
          return;
        }
      }
    } catch {
      briefOutput.innerHTML = renderSpecResult(buildAgentSpecReplay(clean), 'Offline Replay');
      return;
    } finally {
      if (briefSubmitBtn) briefSubmitBtn.disabled = false;
    }

    briefOutput.innerHTML = renderSpecResult(buildAgentSpecReplay(clean), 'Offline Replay');
  }

  container.querySelectorAll('[data-sample-brief]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const item = SAMPLE_BRIEFS[Number(chip.getAttribute('data-sample-brief'))];
      if (!item || !briefInput) return;
      briefInput.value = item.prompt;
      runBrief(item.prompt);
    });
  });

  briefForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    runBrief(briefInput?.value || '');
  });

  return () => stopPlay();
}
