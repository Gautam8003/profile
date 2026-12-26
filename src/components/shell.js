import { SITE } from '../config/site.js';
import { escapeAttr, escapeHtml } from '../lib/escape.js';
import { icons } from './icons.js';

const NAV_LINKS = [
  { href: '/work', label: 'Work', match: (p) => p === '/work' || p.startsWith('/work/') },
  { href: '/agents', label: 'AI & Agents', match: (p) => p === '/agents' },
  { href: '/solutions', label: 'Solutions', match: (p) => p === '/solutions' },
  { href: '/lab', label: 'Lab', match: (p) => p === '/lab' },
  { href: '/about', label: 'About', match: (p) => p === '/about' || p === '/resume' }
];

export function renderHeader(currentPath, theme) {
  const navHtml = NAV_LINKS.map((item) => {
    const active = item.match(currentPath) ? 'is-active' : '';
    return `<a class="nav-link ${active}" href="${item.href}" data-link>${escapeHtml(item.label)}</a>`;
  }).join('');

  const themeIcon = theme === 'light' ? icons.moon : icons.sun;
  const themeLabel = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';

  return `
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand-link" href="/" data-link aria-label="${escapeAttr(SITE.name)} Home">
          <span class="brand-mark" aria-hidden="true">${escapeHtml(SITE.initials)}</span>
          <span>${escapeHtml(SITE.name)}</span>
        </a>
        <nav class="nav-desktop" aria-label="Primary navigation">
          ${navHtml}
        </nav>
        <div class="header-actions">
          <a class="nav-cta-pill desktop-only" href="/contact?tab=project" data-link>Start a Project</a>
          <button type="button" class="cmd-trigger" data-open-cmd aria-label="Open command palette">
            ${icons.search}
            <span class="cmd-trigger-label">Search</span>
            <kbd class="kbd">Ctrl+K</kbd>
          </button>
          <button type="button" class="icon-btn" data-toggle-theme aria-label="${escapeAttr(themeLabel)}" title="${escapeAttr(themeLabel)}">
            ${themeIcon}
          </button>
          <button type="button" class="icon-btn mobile-menu-btn" data-toggle-menu aria-label="Toggle navigation menu" aria-expanded="false">
            ${icons.menu}
          </button>
        </div>
      </div>
    </header>
    <div class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation">
      ${navHtml}
      <a class="nav-link ${currentPath === '/resume' ? 'is-active' : ''}" href="/resume" data-link>Resume</a>
      <a class="nav-link ${currentPath === '/contact' ? 'is-active' : ''}" href="/contact?tab=hiring" data-link>Hiring Inquiry</a>
      <a class="nav-cta-pill" href="/contact?tab=project" data-link>Start a Project</a>
    </div>
  `;
}

export function renderFooter() {
  const emailAction = SITE.contactEmail
    ? `<button type="button" data-copy-email>Copy email</button>`
    : `<a href="/contact?tab=project" data-link>Contact form</a>`;

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-inner">
          <div class="footer-meta">
            <div class="footer-brand">${escapeHtml(SITE.name)}</div>
            <p class="footer-copy">${escapeHtml(SITE.subline)}</p>
          </div>
          <div class="footer-links">
            <div class="footer-col">
              <div class="footer-col-title">Platform</div>
              <a href="/work" data-link>Work</a>
              <a href="/agents" data-link>AI &amp; Agents</a>
              <a href="/solutions" data-link>Solutions</a>
              <a href="/lab" data-link>Lab</a>
            </div>
            <div class="footer-col">
              <div class="footer-col-title">Credentials</div>
              <a href="/about" data-link>About</a>
              <a href="/resume" data-link>Resume</a>
              <a href="/contact?tab=hiring" data-link>Hiring Inquiry</a>
              <a href="/contact?tab=project" data-link>Start a Project</a>
            </div>
            <div class="footer-col">
              <div class="footer-col-title">Connect</div>
              <a href="${escapeAttr(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="${escapeAttr(SITE.linkedinUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              ${emailAction}
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>${escapeHtml(SITE.location)} · ${escapeHtml(SITE.timezone)}</span>
          <span>© 2026 ${escapeHtml(SITE.name)}</span>
        </div>
      </div>
    </footer>
  `;
}

let toastTimer = null;

export function showToast(message) {
  let el = document.getElementById('portfolio-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'portfolio-toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('is-open');
  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    el.classList.remove('is-open');
  }, 2600);
}
