import { escapeAttr, escapeHtml, isSafeHttpUrl } from '../lib/escape.js';
import { icons } from './icons.js';
import { renderProjectPreview } from './previews.js';

export function renderBadge(label, tone = 'completed') {
  return `<span class="badge badge-${escapeAttr(tone)}"><span class="badge-dot" aria-hidden="true"></span>${escapeHtml(label)}</span>`;
}

export function renderTags(items) {
  return `<div class="tag-row">${items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join('')}</div>`;
}

export function highlightJson(obj) {
  const raw = typeof obj === 'string' ? obj : JSON.stringify(obj, null, 2);
  const pattern = /("(?:\\.|[^"\\])*"\s*:)|("(?:\\.|[^"\\])*")|\b(true|false)\b|\b(null)\b|(-?\d+(?:\.\d+)?)/g;
  let result = '';
  let lastIndex = 0;
  let match;
  while ((match = pattern.exec(raw)) !== null) {
    result += escapeHtml(raw.slice(lastIndex, match.index));
    const [full, key, str, bool, nul, num] = match;
    if (key) {
      result += `<span class="tok-key">${escapeHtml(key)}</span>`;
    } else if (str) {
      result += `<span class="tok-str">${escapeHtml(str)}</span>`;
    } else if (bool) {
      result += `<span class="tok-bool">${escapeHtml(bool)}</span>`;
    } else if (nul) {
      result += `<span class="tok-null">${escapeHtml(nul)}</span>`;
    } else if (num) {
      result += `<span class="tok-num">${escapeHtml(num)}</span>`;
    } else {
      result += escapeHtml(full);
    }
    lastIndex = pattern.lastIndex;
  }
  result += escapeHtml(raw.slice(lastIndex));
  return result;
}

export function renderCodeBlock(title, content, { isJson = false, copyId = '' } = {}) {
  const rawText = typeof content === 'string' ? content : JSON.stringify(content, null, 2);
  const encoded = encodeURIComponent(rawText);
  const body = isJson ? highlightJson(rawText) : escapeHtml(rawText);
  return `
    <div class="code-block">
      <div class="code-head">
        <span>${escapeHtml(title)}</span>
        <button type="button" class="copy-btn" data-copy-text="${escapeAttr(encoded)}" ${copyId ? `id="${escapeAttr(copyId)}"` : ''}>
          ${icons.copy}<span>Copy</span>
        </button>
      </div>
      <pre class="code-body"><code>${body}</code></pre>
    </div>
  `;
}

export function renderBentoCard(card, spanClass = 'bento-half') {
  const isExternal = card.primaryExternal && isSafeHttpUrl(card.primaryHref);
  const primaryAttrs = isExternal
    ? `href="${escapeAttr(card.primaryHref)}" target="_blank" rel="noopener noreferrer" class="card-primary-link"`
    : `href="${escapeAttr(card.primaryHref)}" data-link class="card-primary-link"`;
  const arrowHtml = isExternal
    ? `<span class="card-arrow card-arrow-ext" aria-hidden="true">${icons.arrowUpRight}</span>`
    : `<span class="card-arrow card-arrow-int" aria-hidden="true">${icons.arrowRight}</span>`;

  const secondaryPill = card.secondaryLabel && isSafeHttpUrl(card.secondaryHref)
    ? card.secondaryExternal
      ? `<a class="card-secondary-pill" href="${escapeAttr(card.secondaryHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(card.secondaryLabel)} ${icons.arrowUpRight}</a>`
      : `<a class="card-secondary-pill" href="${escapeAttr(card.secondaryHref)}" data-link>${escapeHtml(card.secondaryLabel)}</a>`
    : '';

  return `
    <article class="bento-card ${spanClass} reveal" data-spotlight-card>
      <div class="bento-visual">
        ${renderProjectPreview(card.previewKey)}
      </div>
      <div class="bento-body">
        <div class="bento-meta-row">
          <h3 class="bento-title">
            <a ${primaryAttrs}><span>${escapeHtml(card.title)}</span>${arrowHtml}</a>
          </h3>
          ${renderBadge(card.badge, card.badgeTone)}
        </div>
        <p class="bento-desc">${escapeHtml(card.shortLine)}</p>
        <div class="bento-footer">
          <div class="bento-tags">
            ${card.tags.slice(0, 3).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
          </div>
          ${secondaryPill}
        </div>
      </div>
    </article>
  `;
}

export function bindSpotlightCards(root) {
  if (!window.matchMedia('(hover: hover)').matches) return;
  root.querySelectorAll('[data-spotlight-card]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}
