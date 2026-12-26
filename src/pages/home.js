import { SITE } from '../config/site.js';
import { buildAgentSpecReplay } from '../lib/agentEngine.js';
import { escapeAttr, escapeHtml } from '../lib/escape.js';
import { icons } from '../components/icons.js';
import { renderProjectPreview } from '../components/previews.js';
import { bindSpotlightCards, renderBentoCard } from '../components/ui.js';

const LENS_COPY = {
  hiring: {
    subtitle: 'Full-Stack, AI/ML & Agentic Engineer building scalable systems.',
    primaryLabel: 'View Work',
    primaryHref: '#selected-work',
    primaryInternal: false,
    secondaryLabel: 'Resume',
    secondaryHref: '/resume',
    secondaryInternal: true
  },
  client: {
    subtitle: 'Custom web apps, AI automation & rapid fixes for growing businesses.',
    primaryLabel: 'Start a Project',
    primaryHref: '/contact?tab=project',
    primaryInternal: true,
    secondaryLabel: 'See Work',
    secondaryHref: '#selected-work',
    secondaryInternal: false
  }
};

const SPOTLIGHT_TABS = [
  {
    id: 'velzo',
    label: 'VELZO',
    url: 'velzo-iota.vercel.app',
    status: 'Live',
    caption: 'Multi-role tailoring, fashion & fabric commerce platform.',
    ctaLabel: 'Open',
    ctaHref: 'https://velzo-iota.vercel.app/',
    external: true
  },
  {
    id: 'rentapp',
    label: 'RentApp',
    url: 'profile-ruddy-ten.vercel.app/work/rentapp',
    status: 'Case Study',
    caption: 'Peer-to-peer rental, buy/sell & barter exchange architecture.',
    ctaLabel: 'Explore',
    ctaHref: '/work/rentapp',
    external: false
  },
  {
    id: 'clicks',
    label: 'Clicks',
    url: 'clicks-new-kappa.vercel.app',
    status: 'Live',
    caption: 'Editorial photography showcase backed by React & Firebase.',
    ctaLabel: 'Open',
    ctaHref: 'https://clicks-new-kappa.vercel.app/',
    external: true
  },
  {
    id: 'agent',
    label: 'AI Agent',
    url: 'profile-ruddy-ten.vercel.app/agents',
    status: 'Blueprint',
    caption: 'Local-first tool calls, schema checks & approval gates.',
    ctaLabel: 'Explore',
    ctaHref: '/agents',
    external: false
  }
];

const FLAGSHIP_CARDS = [
  {
    previewKey: 'velzo',
    title: 'VELZO',
    badge: 'Live',
    badgeTone: 'live',
    shortLine: 'Multi-role fashion & tailoring marketplace.',
    tags: ['Next.js', 'Express', 'Prisma'],
    primaryHref: 'https://velzo-iota.vercel.app/',
    primaryExternal: true,
    secondaryLabel: 'Case Study',
    secondaryHref: '/work/velzo',
    secondaryExternal: false,
    span: 'bento-wide'
  },
  {
    previewKey: 'rentapp',
    title: 'RentApp',
    badge: 'Case Study',
    badgeTone: 'active',
    shortLine: 'Peer-to-peer rental & exchange platform.',
    tags: ['Next.js', 'OAuth', 'Razorpay'],
    primaryHref: '/work/rentapp',
    primaryExternal: false,
    secondaryLabel: 'Live App',
    secondaryHref: 'https://rent-app-lovat.vercel.app',
    secondaryExternal: true,
    span: 'bento-narrow'
  },
  {
    previewKey: 'clicks',
    title: 'Clicks',
    badge: 'Live',
    badgeTone: 'live',
    shortLine: 'Modern photography & portfolio experience.',
    tags: ['React', 'Firebase'],
    primaryHref: 'https://clicks-new-kappa.vercel.app/',
    primaryExternal: true,
    secondaryLabel: 'GitHub',
    secondaryHref: 'https://github.com/Gautam8003/clicks',
    secondaryExternal: true,
    span: 'bento-narrow'
  },
  {
    previewKey: 'warebot',
    title: 'WAREBOT',
    badge: 'Prototype',
    badgeTone: 'prototype',
    shortLine: 'Autonomous humanoid vision robot with OpenCV.',
    tags: ['ESP32', 'OpenCV', 'Flask'],
    primaryHref: '/work/warebot',
    primaryExternal: false,
    secondaryLabel: '',
    secondaryHref: '',
    secondaryExternal: false,
    span: 'bento-wide'
  }
];

const SCOPE_PRESETS = [
  { label: 'Salon Booking', prompt: 'Salon booking portal with stylist schedules and appointment reminders' },
  { label: 'Clinic Tracker', prompt: 'Clinic appointment tracker with queue tokens and follow-ups' },
  { label: 'Store Dashboard', prompt: 'Store inventory dashboard with low-stock alerts and CSV exports' }
];

function formatScopeCards(prompt) {
  const spec = buildAgentSpecReplay(prompt);
  const stack = spec.id === 'salon-booking'
    ? 'Next.js · Node · Prisma · PostgreSQL'
    : spec.id === 'clinic-tracker'
      ? 'Next.js · FastAPI · PostgreSQL · RBAC'
      : spec.id === 'inventory-dashboard'
        ? 'Next.js · Express · Prisma · CSV Jobs'
        : 'Next.js · TypeScript · Prisma · Postgres';
  const duration = spec.id === 'salon-booking'
    ? '2–3 weeks · 3 staging milestones'
    : spec.id === 'clinic-tracker'
      ? '3–4 weeks · auth + queue console'
      : spec.id === 'inventory-dashboard'
        ? '2–3 weeks · ledger + alert engine'
        : '2–4 weeks · scoped after discovery';

  return [
    { label: 'Core Flow', value: spec.title },
    { label: 'Data / API', value: `${spec.entities.slice(0, 4).join(', ')} · ${spec.routes.length} versioned routes` },
    { label: 'Tech Stack', value: stack },
    { label: 'Est. MVP Scope', value: duration }
  ];
}

function renderScopeGrid(cards) {
  return cards.map((c) => `
    <div class="scope-mini">
      <div class="scope-mini-label">${escapeHtml(c.label)}</div>
      <div class="scope-mini-value">${escapeHtml(c.value)}</div>
    </div>
  `).join('');
}

export function renderHomePage() {
  const lens = LENS_COPY.hiring;
  const activeTab = SPOTLIGHT_TABS[0];
  const initialScope = formatScopeCards(SCOPE_PRESETS[0].prompt);

  return `
    <section class="hero-section">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="container">
        <div class="hero-content">
          <div class="lens-toggle" id="lens-toggle" data-lens="hiring" role="tablist" aria-label="Audience lens">
            <span class="lens-thumb" aria-hidden="true"></span>
            <button type="button" role="tab" aria-selected="true" class="lens-btn is-active" data-lens-btn="hiring">For Hiring Teams</button>
            <button type="button" role="tab" aria-selected="false" class="lens-btn" data-lens-btn="client">For Clients</button>
          </div>
          <h1 class="hero-name">${escapeHtml(SITE.name)}</h1>
          <p class="hero-tagline">Software. AI. Shipped.</p>
          <p class="hero-subtitle" id="hero-subtitle">${escapeHtml(lens.subtitle)}</p>
          <div class="hero-actions" id="hero-actions">
            <a class="btn btn-primary" href="${lens.primaryHref}">${escapeHtml(lens.primaryLabel)}</a>
            <a class="btn btn-secondary" href="${lens.secondaryHref}" data-link>${escapeHtml(lens.secondaryLabel)}</a>
          </div>
        </div>

        <div class="spotlight-wrap">
          <div class="spotlight-tabs" role="tablist" aria-label="Spotlight previews">
            ${SPOTLIGHT_TABS.map((tab, i) => `
              <button type="button" role="tab" aria-selected="${i === 0}" class="spotlight-tab ${i === 0 ? 'is-active' : ''}" data-spotlight-tab="${tab.id}">
                ${escapeHtml(tab.label)}
              </button>
            `).join('')}
          </div>
          <div class="spotlight-window">
            <div class="browser-chrome">
              <div class="chrome-dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <div class="chrome-url" id="spotlight-url">${escapeHtml(activeTab.url)}</div>
              <span class="chrome-status" id="spotlight-status">${escapeHtml(activeTab.status)}</span>
            </div>
            <div class="spotlight-stage" id="spotlight-stage">
              ${renderProjectPreview(activeTab.id, { large: true })}
            </div>
            <div class="spotlight-footer">
              <span class="spotlight-caption" id="spotlight-caption">${escapeHtml(activeTab.caption)}</span>
              <a id="spotlight-cta" class="btn btn-secondary btn-sm" href="${escapeAttr(activeTab.ctaHref)}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(activeTab.ctaLabel)} ${icons.arrowUpRight}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="selected-work">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">Selected Work</div>
            <h2 class="section-title">Flagship Builds</h2>
          </div>
        </div>
        <div class="bento-grid">
          ${FLAGSHIP_CARDS.map((card) => renderBentoCard(card, card.span)).join('')}
        </div>
        <div class="bento-more-wrap">
          <a class="inline-link" href="/work" data-link>
            View All Projects (AI Chef, Bank API, Cashflow &amp; More) ${icons.arrowRight}
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="scope-card reveal">
          <div class="page-eyebrow">Interactive Preview</div>
          <h2 class="section-title">See how I turn ideas into software.</h2>
          <div class="scope-chips">
            ${SCOPE_PRESETS.map((p, i) => `
              <button type="button" class="scope-chip ${i === 0 ? 'is-active' : ''}" data-scope-preset="${i}">${escapeHtml(p.label)}</button>
            `).join('')}
          </div>
          <form class="scope-input-row" id="scope-form">
            <label class="sr-only" for="scope-input">Describe a software idea</label>
            <input class="scope-input" id="scope-input" type="text" maxlength="280" placeholder="Describe a portal, workflow, or tool..." value="${escapeAttr(SCOPE_PRESETS[0].prompt)}" />
            <button type="submit" class="btn btn-primary">Preview Blueprint</button>
          </form>
          <div class="scope-grid" id="scope-grid" aria-live="polite">
            ${renderScopeGrid(initialScope)}
          </div>
          <div style="margin-top:24px;">
            <a class="inline-link" href="/contact?tab=project" data-link>Build something like this ${icons.arrowRight}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container">
        <div class="capabilities-grid">
          <div class="cap-item reveal">
            <h2 class="cap-title">Web &amp; Full-Stack</h2>
            <p class="cap-desc">Marketplaces, dashboards, APIs &amp; cloud deployments.</p>
          </div>
          <div class="cap-item reveal">
            <h2 class="cap-title">AI / ML &amp; Agents</h2>
            <p class="cap-desc">Computer vision, LLM workflows &amp; local automation.</p>
          </div>
          <div class="cap-item reveal">
            <h2 class="cap-title">IT Fixes &amp; Launch</h2>
            <p class="cap-desc">Auth, payments, databases, SEO &amp; rescue builds.</p>
          </div>
        </div>
        <div style="margin-top:32px;">
          <a class="inline-link" href="/solutions" data-link>How I work &amp; freelance scopes ${icons.arrowRight}</a>
        </div>
      </div>
    </section>

    <section class="closing-cta">
      <div class="container">
        <h2 class="closing-title">Let’s build something sharp.</h2>
        <div class="closing-actions">
          <a class="btn btn-primary" href="/contact?tab=project" data-link>Start a Project</a>
          <a class="btn btn-secondary" href="/resume" data-link>Hiring? View Resume</a>
        </div>
        <div class="closing-links">
          <a class="social-link" href="${escapeAttr(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">${icons.github}<span>GitHub</span></a>
          <a class="social-link" href="${escapeAttr(SITE.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${icons.linkedin}<span>LinkedIn</span></a>
          ${SITE.contactEmail
            ? `<a class="social-link" href="mailto:${escapeAttr(SITE.contactEmail)}">${icons.mail}<span>${escapeHtml(SITE.contactEmail)}</span></a>`
            : ''}
        </div>
      </div>
    </section>
  `;
}

export function mountHomePage(container) {
  bindSpotlightCards(container);

  const lensToggle = container.querySelector('#lens-toggle');
  const subtitleEl = container.querySelector('#hero-subtitle');
  const actionsEl = container.querySelector('#hero-actions');
  container.querySelectorAll('[data-lens-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-lens-btn') === 'client' ? 'client' : 'hiring';
      const copy = LENS_COPY[mode];
      lensToggle?.setAttribute('data-lens', mode);
      container.querySelectorAll('[data-lens-btn]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (subtitleEl) subtitleEl.textContent = copy.subtitle;
      if (actionsEl) {
        const pAttrs = copy.primaryInternal ? 'data-link' : '';
        const sAttrs = copy.secondaryInternal ? 'data-link' : '';
        actionsEl.innerHTML = `
          <a class="btn btn-primary" href="${copy.primaryHref}" ${pAttrs}>${escapeHtml(copy.primaryLabel)}</a>
          <a class="btn btn-secondary" href="${copy.secondaryHref}" ${sAttrs}>${escapeHtml(copy.secondaryLabel)}</a>
        `;
      }
    });
  });

  const urlEl = container.querySelector('#spotlight-url');
  const statusEl = container.querySelector('#spotlight-status');
  const stageEl = container.querySelector('#spotlight-stage');
  const captionEl = container.querySelector('#spotlight-caption');
  const ctaEl = container.querySelector('#spotlight-cta');
  const tabBtns = Array.from(container.querySelectorAll('[data-spotlight-tab]'));

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-spotlight-tab');
      const tab = SPOTLIGHT_TABS.find((t) => t.id === id);
      if (!tab || !stageEl) return;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      stageEl.classList.add('is-swapping');
      window.setTimeout(() => {
        if (urlEl) urlEl.textContent = tab.url;
        if (statusEl) statusEl.textContent = tab.status;
        if (captionEl) captionEl.textContent = tab.caption;
        stageEl.innerHTML = renderProjectPreview(tab.id, { large: true });
        if (ctaEl) {
          ctaEl.setAttribute('href', tab.ctaHref);
          if (tab.external) {
            ctaEl.setAttribute('target', '_blank');
            ctaEl.setAttribute('rel', 'noopener noreferrer');
            ctaEl.removeAttribute('data-link');
            ctaEl.innerHTML = `${escapeHtml(tab.ctaLabel)} ${icons.arrowUpRight}`;
          } else {
            ctaEl.removeAttribute('target');
            ctaEl.removeAttribute('rel');
            ctaEl.setAttribute('data-link', '');
            ctaEl.innerHTML = `${escapeHtml(tab.ctaLabel)} ${icons.arrowRight}`;
          }
        }
        stageEl.classList.remove('is-swapping');
      }, 120);
    });
  });

  const scopeForm = container.querySelector('#scope-form');
  const scopeInput = container.querySelector('#scope-input');
  const scopeGrid = container.querySelector('#scope-grid');
  const presetBtns = Array.from(container.querySelectorAll('[data-scope-preset]'));

  function updateScope(text) {
    if (!scopeGrid) return;
    scopeGrid.innerHTML = renderScopeGrid(formatScopeCards(text || SCOPE_PRESETS[0].prompt));
  }

  presetBtns.forEach((chip) => {
    chip.addEventListener('click', () => {
      const idx = Number(chip.getAttribute('data-scope-preset'));
      const preset = SCOPE_PRESETS[idx];
      if (!preset) return;
      presetBtns.forEach((c) => c.classList.toggle('is-active', c === chip));
      if (scopeInput) scopeInput.value = preset.prompt;
      updateScope(preset.prompt);
    });
  });

  scopeForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    presetBtns.forEach((c) => c.classList.remove('is-active'));
    updateScope(scopeInput?.value || '');
  });

  return () => {};
}
