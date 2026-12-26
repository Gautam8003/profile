import { escapeAttr, escapeHtml, isSafeHttpUrl } from '../lib/escape.js';
import { icons } from '../components/icons.js';
import { bindSpotlightCards, renderBadge, renderBentoCard } from '../components/ui.js';

const FILTER_OPTIONS = ['All', 'Full-Stack', 'AI / ML', 'Systems', 'Client Work'];

const ALL_BENTO_ITEMS = [
  {
    previewKey: 'velzo',
    title: 'VELZO',
    badge: 'Live',
    badgeTone: 'live',
    category: 'Full-Stack',
    shortLine: 'Multi-role fashion & tailoring marketplace.',
    tags: ['Next.js', 'Express', 'Prisma'],
    primaryHref: 'https://velzo-iota.vercel.app/',
    primaryExternal: true,
    secondaryLabel: 'Case Study',
    secondaryHref: '/work/velzo',
    secondaryExternal: false
  },
  {
    previewKey: 'rentapp',
    title: 'RentApp',
    badge: 'Case Study',
    badgeTone: 'active',
    category: 'Full-Stack',
    shortLine: 'Peer-to-peer rental & exchange platform.',
    tags: ['Next.js', 'OAuth', 'Razorpay'],
    primaryHref: '/work/rentapp',
    primaryExternal: false,
    secondaryLabel: 'Live App',
    secondaryHref: 'https://rent-app-lovat.vercel.app',
    secondaryExternal: true
  },
  {
    previewKey: 'clicks',
    title: 'Clicks',
    badge: 'Live',
    badgeTone: 'live',
    category: 'Full-Stack',
    shortLine: 'Modern photography & portfolio experience.',
    tags: ['React', 'Firebase'],
    primaryHref: 'https://clicks-new-kappa.vercel.app/',
    primaryExternal: true,
    secondaryLabel: 'GitHub',
    secondaryHref: 'https://github.com/Gautam8003/clicks',
    secondaryExternal: true
  },
  {
    previewKey: 'warebot',
    title: 'WAREBOT',
    badge: 'Prototype',
    badgeTone: 'prototype',
    category: 'Systems',
    shortLine: 'Autonomous humanoid vision robot with OpenCV.',
    tags: ['ESP32', 'OpenCV', 'Flask'],
    primaryHref: '/work/warebot',
    primaryExternal: false,
    secondaryLabel: '',
    secondaryHref: '',
    secondaryExternal: false
  }
];

const SHELF_ITEMS = [
  {
    title: 'AI Chef',
    category: 'AI / ML',
    badge: 'Prototype',
    badgeTone: 'prototype',
    summary: 'Identifies food ingredients from uploaded photos and recommends matching MySQL recipes.',
    tags: ['Python', 'Flask', 'MySQL'],
    primaryHref: '/work/ai-chef',
    external: false
  },
  {
    title: 'Skin Cancer Recognition System',
    category: 'AI / ML',
    badge: 'Academic Research Prototype',
    badgeTone: 'research',
    summary: 'HAM10000 CNN image classifier built for academic research — not a medical diagnostic tool.',
    tags: ['TensorFlow', 'Keras', 'OpenCV'],
    primaryHref: '/work/skin-cancer-recognition',
    external: false
  },
  {
    title: 'Bank Management System',
    category: 'Full-Stack',
    badge: 'Completed',
    badgeTone: 'completed',
    summary: 'Three-tier FastAPI banking architecture with REST validation and atomic SQL ledger.',
    tags: ['FastAPI', 'SQL', 'REST API'],
    primaryHref: '/work/bank-management-system',
    external: false
  },
  {
    title: 'Cashflow',
    category: 'Full-Stack',
    badge: 'Utility Build',
    badgeTone: 'completed',
    summary: '10-member rotational financial pooling web app tracking contributions and payouts.',
    tags: ['JavaScript', 'Web App'],
    primaryHref: '',
    external: false
  },
  {
    title: 'SDS – Saravana Digital Studio',
    category: 'Client Work',
    badge: 'Client Delivery',
    badgeTone: 'client',
    summary: 'Geometric monogram logo and 20-second vertical 4K brand introduction film.',
    tags: ['Identity', '4K Video'],
    primaryHref: '/work/saravana-digital-studio',
    external: false
  },
  {
    title: 'KV Travels',
    category: 'Client Work',
    badge: 'Client Delivery',
    badgeTone: 'client',
    summary: 'Promotional brand video and cohesive visual assets for a local cab service.',
    tags: ['Brand Video', 'Assets'],
    primaryHref: '/work/kv-travels',
    external: false
  }
];

function matchCategory(itemCat, selected) {
  if (selected === 'All') return true;
  if (selected === 'Systems') return itemCat === 'Systems' || itemCat === 'Systems & IoT';
  return itemCat === selected;
}

function renderPrimaryGrid(selected) {
  const list = ALL_BENTO_ITEMS.filter((i) => matchCategory(i.category, selected));
  if (!list.length) {
    return `<p class="page-lead" style="grid-column:1 / -1;">Filtered builds appear below in Additional Builds.</p>`;
  }
  return list.map((item, idx) => renderBentoCard(item, idx === 0 && list.length > 2 ? 'bento-wide' : idx === 1 && list.length > 2 ? 'bento-narrow' : 'bento-half')).join('');
}

function renderShelf(selected) {
  const list = SHELF_ITEMS.filter((i) => matchCategory(i.category, selected));
  if (!list.length) {
    return `<p style="color:var(--text-muted);font-size:0.95rem;">No secondary builds in this filter.</p>`;
  }
  return list.map((item) => {
    const hasLink = Boolean(item.primaryHref) && isSafeHttpUrl(item.primaryHref);
    const titleHtml = hasLink
      ? `<a class="card-primary-link" href="${escapeAttr(item.primaryHref)}" data-link><span>${escapeHtml(item.title)}</span><span class="card-arrow card-arrow-int" aria-hidden="true">${icons.arrowRight}</span></a>`
      : escapeHtml(item.title);
    return `
      <article class="shelf-card ${hasLink ? 'is-clickable' : ''}">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
            <h3 class="shelf-title">${titleHtml}</h3>
            ${renderBadge(item.badge, item.badgeTone)}
          </div>
          <p style="font-size:0.94rem;color:var(--text-secondary);line-height:1.55;">${escapeHtml(item.summary)}</p>
        </div>
        <div class="shelf-footer">
          <div class="bento-tags">${item.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>
          ${hasLink ? `<span class="inline-link" aria-hidden="true">Details ${icons.arrowRight}</span>` : ''}
        </div>
      </article>
    `;
  }).join('');
}

export function renderWorkPage(searchParams) {
  const rawCat = searchParams.get('category') || 'All';
  const normalized = rawCat === 'Systems & IoT' ? 'Systems' : rawCat;
  const active = FILTER_OPTIONS.includes(normalized) ? normalized : 'All';

  return `
    <section class="page-header">
      <div class="container">
        <div class="page-eyebrow">Work Archive</div>
        <h1 class="page-title">Selected Work &amp; Builds</h1>
        <p class="page-lead">Production deployments, case studies, hardware prototypes, and client deliveries.</p>
        <div style="margin-top:20px;display:flex;gap:18px;flex-wrap:wrap;">
          <a class="inline-link" href="/agents" data-link>AI &amp; Agents Hub ${icons.arrowRight}</a>
          <a class="inline-link" href="/lab" data-link>Engineering Lab &amp; API Specs ${icons.arrowRight}</a>
        </div>
      </div>
    </section>

    <section class="section-tight section-no-border" style="padding-top:0;">
      <div class="container">
        <div class="filter-bar" role="tablist" aria-label="Filter projects">
          ${FILTER_OPTIONS.map((cat) => `
            <button type="button" role="tab" aria-selected="${cat === active}" class="filter-tab ${cat === active ? 'is-active' : ''}" data-filter-cat="${escapeAttr(cat)}">${escapeHtml(cat)}</button>
          `).join('')}
        </div>

        <h2 class="sr-only">Flagship Projects</h2>
        <div class="bento-grid" id="work-primary-grid" aria-live="polite">
          ${renderPrimaryGrid(active)}
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container">
        <div class="section-head" style="margin-bottom:28px;">
          <div>
            <div class="page-eyebrow">More Projects</div>
            <h2 class="section-title">Additional Builds</h2>
          </div>
        </div>
        <div class="shelf-grid" id="work-shelf-grid" aria-live="polite">
          ${renderShelf(active)}
        </div>
      </div>
    </section>
  `;
}

export function mountWorkPage(container) {
  bindSpotlightCards(container);
  const tabs = Array.from(container.querySelectorAll('[data-filter-cat]'));
  const primaryGrid = container.querySelector('#work-primary-grid');
  const shelfGrid = container.querySelector('#work-shelf-grid');
  if (!tabs.length || !primaryGrid || !shelfGrid) return () => {};

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-filter-cat') || 'All';
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      primaryGrid.innerHTML = renderPrimaryGrid(cat);
      shelfGrid.innerHTML = renderShelf(cat);
      primaryGrid.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      bindSpotlightCards(primaryGrid);
      const nextUrl = cat === 'All' ? '/work' : `/work?category=${encodeURIComponent(cat)}`;
      window.history.replaceState({}, '', nextUrl);
    });
  });

  return () => {};
}
