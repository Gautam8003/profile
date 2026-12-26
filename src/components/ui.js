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
  const repoLink = isSafeHttpUrl(project.repoUrl)
    ? `<a class="ext-link" href="${escapeAttr(project.repoUrl)}" target="_blank" rel="noopener noreferrer">Repo ${icons.arrowUpRight}</a>`
    : '';
  const demoLink = isSafeHttpUrl(project.demoUrl)
    ? `<a class="ext-link" href="${escapeAttr(project.demoUrl)}" target="_blank" rel="noopener noreferrer">Demo ${icons.arrowUpRight}</a>`
    : '';

  return `
    <article class="card card-interactive project-card reveal">
      <div>
        <div class="project-card-top">
          ${renderBadge(project.lifecycle, project.lifecycleTone)}
          <span class="project-role">${escapeHtml(project.role)}</span>
        </div>
        <h3 class="project-title">
          <a href="/work/${escapeAttr(project.slug)}" data-link>${escapeHtml(project.title)}</a>
        </h3>
        <p class="project-takeaway">${escapeHtml(project.takeaway)}</p>
        ${renderTags(project.cardTags.slice(0, 4))}
      </div>
      <div class="project-card-footer">
        <a class="inline-link" href="/work/${escapeAttr(project.slug)}" data-link>
          Case study ${icons.arrowRight}
        </a>
        <div class="project-ext-links">${repoLink}${demoLink}</div>
      </div>
    </article>
  `;
}
