import { escapeAttr, escapeHtml, isSafeHttpUrl } from '../lib/escape.js';
import { icons } from './icons.js';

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

export function renderProjectCard(project) {
  const liveUrl = project.liveUrl || project.demoUrl || '';
  const caseUrl = project.caseStudyUrl || `/work/${project.slug}`;
  const opensLiveFirst = project.cardPrimaryTarget === 'live' && isSafeHttpUrl(liveUrl);

  const primaryHref = opensLiveFirst ? liveUrl : caseUrl;
  const primaryAttrs = opensLiveFirst
    ? `href="${escapeAttr(primaryHref)}" target="_blank" rel="noopener noreferrer" class="card-primary-link is-external"`
    : `href="${escapeAttr(primaryHref)}" data-link class="card-primary-link is-internal"`;
  const titleArrow = opensLiveFirst
    ? `<span class="card-arrow card-arrow-ext" aria-hidden="true">${icons.arrowUpRight}</span>`
    : `<span class="card-arrow card-arrow-int" aria-hidden="true">${icons.arrowRight}</span>`;

  const footerPrimaryHint = opensLiveFirst
    ? `<span class="inline-link card-affordance" aria-hidden="true">Open live app <span class="card-arrow card-arrow-ext">${icons.arrowUpRight}</span></span>`
    : `<span class="inline-link card-affordance" aria-hidden="true">Case study <span class="card-arrow card-arrow-int">${icons.arrowRight}</span></span>`;

  const secondaryLinks = [];
  if (opensLiveFirst) {
    secondaryLinks.push(`<a class="ext-link card-secondary-link" href="${escapeAttr(caseUrl)}" data-link>Case study ${icons.arrowRight}</a>`);
  } else if (isSafeHttpUrl(liveUrl)) {
    secondaryLinks.push(`<a class="ext-link card-secondary-link" href="${escapeAttr(liveUrl)}" target="_blank" rel="noopener noreferrer">Live App ${icons.arrowUpRight}</a>`);
  }
  if (isSafeHttpUrl(project.repoUrl)) {
    secondaryLinks.push(`<a class="ext-link card-secondary-link" href="${escapeAttr(project.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ${icons.arrowUpRight}</a>`);
  }

  return `
    <article class="card card-interactive project-card project-card-clickable reveal">
      <div>
        <div class="project-card-top">
          ${renderBadge(project.lifecycle, project.lifecycleTone)}
          <span class="project-role">${escapeHtml(project.role)}</span>
        </div>
        <h3 class="project-title">
          <a ${primaryAttrs}><span>${escapeHtml(project.title)}</span>${titleArrow}</a>
        </h3>
        <p class="project-takeaway">${escapeHtml(project.takeaway)}</p>
        ${renderTags(project.cardTags.slice(0, 4))}
      </div>
      <div class="project-card-footer">
        ${footerPrimaryHint}
        ${secondaryLinks.length ? `<div class="project-ext-links">${secondaryLinks.join('')}</div>` : ''}
      </div>
    </article>
  `;
}
