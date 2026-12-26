import { SITE } from '../config/site.js';
import { escapeAttr, escapeHtml } from '../lib/escape.js';
import { icons } from './icons.js';

const NAV_LINKS = [
  { href: '/work', label: 'Work', match: (p) => p === '/work' || p.startsWith('/work/') || p === '/agents' || p === '/lab' },
  { href: '/solutions', label: 'Services', match: (p) => p === '/solutions' },
  { href: '/about', label: 'About', match: (p) => p === '/about' || p === '/resume' },
  { href: '/contact', label: 'Contact', match: (p) => p === '/contact' }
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
          <button type="button" class="icon-btn" data-open-cmd aria-label="Open command palette (Ctrl+K)" title="Command Palette (Ctrl+K)">
            ${icons.search}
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
      <a class="nav-link" href="/agents" data-link>AI &amp; Agents</a>
      <a class="nav-link" href="/lab" data-link>Engineering Lab</a>
      <a class="nav-link" href="/resume" data-link>Resume</a>
      <a class="nav-cta-pill" href="/contact?tab=project" data-link>Start a Project</a>
    </div>
  `;
}

export function renderFooter() {
  const emailAction = SITE.contactEmail
    ? `<button type="button" data-copy-email>Email</button>`
    : '';

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-inner">
          <div>
            <div class="footer-brand">${escapeHtml(SITE.name)}</div>
            <p class="footer-copy">${escapeHtml(SITE.subline)}</p>
          </div>
          <nav class="footer-links" aria-label="Footer navigation">
            <a href="/work" data-link>Work</a>
            <a href="/agents" data-link>AI &amp; Agents</a>
            <a href="/lab" data-link>Engineering Lab</a>
            <a href="/solutions" data-link>Solutions</a>
            <a href="/about" data-link>About</a>
            <a href="/resume" data-link>Resume</a>
            <a href="/contact" data-link>Contact</a>
            ${emailAction}
          </nav>
        </div>
        <div class="footer-bottom">
          <span>Ulundurpet, India • IST</span>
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
