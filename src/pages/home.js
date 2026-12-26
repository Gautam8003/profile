import { SITE } from '../config/site.js';
import { getFeaturedProjects } from '../data/projects.js';
import { SOLUTION_TRACKS } from '../data/solutions.js';
import { POST_MORTEMS } from '../data/lab.js';
import { TRACE_SCENARIOS } from '../data/agents.js';
import { escapeAttr, escapeHtml } from '../lib/escape.js';
import { icons } from '../components/icons.js';
import { highlightJson, renderBadge, renderProjectCard } from '../components/ui.js';

const MINI_STAGES = [
  { key: 'Goal', idx: 0 },
  { key: 'Plan', idx: 1 },
  { key: 'Tool Call', idx: 2 },
  { key: 'Validate', idx: 3 },
  { key: 'Output', idx: 4 }
];

export function renderHomePage() {
  const featured = getFeaturedProjects();
  const demoScenario = TRACE_SCENARIOS[0];
  const initialStep = demoScenario.steps[0];

  const pillars = [
    { index: '01', title: 'Full-Stack Platforms', desc: 'Next.js, Express, Prisma, Postgres', href: '/work?category=Full-Stack' },
    { index: '02', title: 'AI / ML & CV', desc: 'TensorFlow, Keras, OpenCV, Flask', href: '/work?category=AI+%2F+ML' },
    { index: '03', title: 'Agentic Workflows', desc: 'Tool calls, schemas, local LLMs', href: '/agents' },
    { index: '04', title: 'Freelance IT Solutions', desc: 'MVPs, API fixes, launches', href: '/solutions' }
  ];

  return `
    <section class="hero">
      <div class="container">
        <div class="availability-pill">
          <span class="status-dot-live" aria-hidden="true"></span>
          <span>${escapeHtml(SITE.availability)}</span>
        </div>
        <h1 class="hero-name">${escapeHtml(SITE.name)}</h1>
        <p class="hero-role">${escapeHtml(SITE.headline)}</p>
        <p class="hero-summary">
          ${escapeHtml(SITE.subline)} Focused on resilient full-stack architecture, practical computer vision, and local-first agentic workflows.
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="/work" data-link>
            Explore Case Studies ${icons.arrowRight}
          </a>
          <a class="btn btn-secondary" href="/solutions" data-link>
            IT Solutions &amp; Inquiry
          </a>
          <div class="hero-socials" aria-label="External links and resume">
            <a class="hero-social-link" href="${escapeAttr(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              ${icons.github}<span>GitHub</span>
            </a>
            <a class="hero-social-link" href="${escapeAttr(SITE.linkedinUrl)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              ${icons.linkedin}<span>LinkedIn</span>
            </a>
            <a class="hero-social-link" href="/resume" data-link aria-label="View resume">
              ${icons.fileText}<span>Resume</span>
            </a>
          </div>
        </div>
        <div class="pillar-bar" role="navigation" aria-label="Core engineering pillars">
          ${pillars.map((p) => `
            <a class="pillar-item" href="${p.href}" data-link>
              <span class="pillar-index">${p.index}</span>
              <span class="pillar-title">${escapeHtml(p.title)}</span>
              <span class="pillar-desc">${escapeHtml(p.desc)}</span>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Selected Builds</div>
            <h2 class="section-title">Featured Engineering Work</h2>
          </div>
          <a class="inline-link" href="/work" data-link>View all work ${icons.arrowRight}</a>
        </div>
        <div class="grid-2">
          ${featured.map(renderProjectCard).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">R&amp;D Blueprint Preview</div>
            <h2 class="section-title">Agentic AI Execution Pipeline</h2>
            <p class="section-subtitle">Interactive walkthrough illustrating structured tool calling, schema validation, and human-in-the-loop approval.</p>
          </div>
          <a class="inline-link" href="/agents" data-link>Open AI &amp; Agents Hub ${icons.arrowRight}</a>
        </div>
        <div class="mini-trace-card reveal">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            ${renderBadge('Interactive Blueprint', 'research')}
            <span class="mono" style="font-size:0.74rem;color:var(--text-muted);" id="mini-trace-caption">Step 1 of 5 · ${escapeHtml(initialStep.stage)}</span>
          </div>
          <div class="trace-pipeline" role="tablist" aria-label="Agent pipeline preview steps">
            ${MINI_STAGES.map((stage, i) => `
              <button type="button" role="tab" aria-selected="${i === 0}" class="trace-step-pill ${i === 0 ? 'is-active' : ''}" data-mini-step="${stage.idx}">
                <span class="mono" style="opacity:0.7;">0${i + 1}</span>
                <span>${escapeHtml(stage.key)}</span>
              </button>
              ${i < MINI_STAGES.length - 1 ? '<span class="trace-arrow" aria-hidden="true">→</span>' : ''}
            `).join('')}
          </div>
          <div class="code-block">
            <div class="code-head">
              <span id="mini-trace-stage">${escapeHtml(initialStep.stage)} — ${escapeHtml(initialStep.summary)}</span>
            </div>
            <pre class="code-body"><code id="mini-trace-json">${highlightJson(initialStep.payload)}</code></pre>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Select Engagements</div>
            <h2 class="section-title">IT Solutions</h2>
            <p class="section-subtitle">Calm, custom-scoped delivery for MVPs, integration rescues, automation pilots, and launch readiness.</p>
          </div>
          <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;">
            <a class="inline-link" href="/solutions" data-link>Process &amp; scope ${icons.arrowRight}</a>
            <a class="btn btn-secondary btn-sm" href="/contact?tab=project" data-link>Start a Project</a>
          </div>
        </div>
        <div class="grid-4">
          ${SOLUTION_TRACKS.map((track) => `
            <a class="card card-interactive reveal" href="/contact?tab=project&track=${encodeURIComponent(track.inquiryTrack)}" data-link>
              <div class="mono" style="font-size:0.72rem;color:var(--accent);margin-bottom:10px;">${track.index}</div>
              <h3 style="font-size:0.98rem;font-weight:600;color:var(--text-primary);margin-bottom:8px;">${escapeHtml(track.title)}</h3>
              <p style="font-size:0.84rem;color:var(--text-secondary);line-height:1.55;">${escapeHtml(track.description)}</p>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Engineering Lab</div>
            <h2 class="section-title">Latest Debugging Post-Mortems</h2>
          </div>
          <a class="inline-link" href="/lab" data-link>Open Lab &amp; API Specs ${icons.arrowRight}</a>
        </div>
        <div class="lab-preview-list reveal">
          ${POST_MORTEMS.map((pm) => `
            <a class="lab-preview-row" href="/lab#${escapeAttr(pm.id)}" data-link>
              <div>
                <div class="lab-row-title">${escapeHtml(pm.title)}</div>
                <div style="margin-top:4px;font-size:0.83rem;color:var(--text-muted);">${escapeHtml(pm.tags.join(' · '))}</div>
              </div>
              <span class="lab-row-meta">${escapeHtml(pm.area)} →</span>
            </a>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function mountHomePage(container) {
  const steps = TRACE_SCENARIOS[0].steps;
  const buttons = Array.from(container.querySelectorAll('[data-mini-step]'));
  const captionEl = container.querySelector('#mini-trace-caption');
  const stageEl = container.querySelector('#mini-trace-stage');
  const jsonEl = container.querySelector('#mini-trace-json');
  if (!buttons.length || !jsonEl) return () => {};

  let active = 0;
  let paused = false;

  function selectStep(idx) {
    active = idx;
    const step = steps[idx];
    buttons.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === idx);
      btn.classList.toggle('is-complete', i < idx);
      btn.setAttribute('aria-selected', String(i === idx));
    });
    if (captionEl) captionEl.textContent = `Step ${idx + 1} of ${steps.length} · ${step.stage}`;
    if (stageEl) stageEl.textContent = `${step.stage} — ${step.summary}`;
    jsonEl.innerHTML = highlightJson(step.payload);
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      paused = true;
      selectStep(Number(btn.getAttribute('data-mini-step')));
    });
  });

  const interval = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? null
    : window.setInterval(() => {
        if (!paused) {
          selectStep((active + 1) % steps.length);
        }
      }, 2800);

  return () => {
    if (interval) {
      window.clearInterval(interval);
    }
  };
}
