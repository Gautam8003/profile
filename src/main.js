import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/pages.css';
import './styles/print.css';

import { SITE } from './config/site.js';
import { getProjectBySlug } from './data/projects.js';
import { observeReveals, parseRoute, updateDocumentMeta } from './lib/router.js';
import { escapeHtml } from './lib/escape.js';
import { renderFooter, renderHeader, showToast } from './components/shell.js';
import { initCommandPalette } from './components/commandPalette.js';
import { icons } from './components/icons.js';
import { mountHomePage, renderHomePage } from './pages/home.js';
import { mountWorkPage, renderWorkPage } from './pages/work.js';
import { renderCaseStudyPage } from './pages/caseStudy.js';
import { mountAgentsPage, renderAgentsPage } from './pages/agents.js';
import { renderSolutionsPage } from './pages/solutions.js';
import { mountLabPage, renderLabPage } from './pages/lab.js';
import { mountAboutPage, renderAboutPage } from './pages/about.js';
import { mountResumePage, renderResumePage } from './pages/resume.js';
import { mountContactPage, renderContactPage } from './pages/contact.js';

const app = document.getElementById('app');
let cleanupCurrentPage = () => {};
let cmdPalette = null;

function getTheme() {
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'light' ? 'light' : 'dark';
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('gs-theme', theme);
  } catch {
    return;
  }
}

function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  setTheme(next);
  const btn = document.querySelector('[data-toggle-theme]');
  if (btn) {
    btn.innerHTML = next === 'light' ? icons.moon : icons.sun;
    const label = next === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }
  showToast(`Switched to ${next} mode`);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    document.body.removeChild(area);
    showToast(successMsg);
  }
}

function handleCopyEmail() {
  if (!SITE.contactEmail) {
    showToast('Email not configured yet — use the contact form or LinkedIn.');
    navigate('/contact?tab=project');
    return;
  }
  copyText(SITE.contactEmail, `Copied ${SITE.contactEmail}`);
}

function renderRoute(urlLike, { shouldScroll = true } = {}) {
  cleanupCurrentPage();
  cleanupCurrentPage = () => {};

  const { pathname, searchParams, hash } = parseRoute(urlLike);
  const theme = getTheme();

  let html = '';
  let mount = () => () => {};
  let meta = { title: '', description: SITE.subline, path: pathname };

  if (pathname === '/') {
    html = renderHomePage();
    mount = mountHomePage;
    meta = { title: '', description: SITE.subline, path: '/' };
  } else if (pathname === '/work') {
    html = renderWorkPage(searchParams);
    mount = mountWorkPage;
    meta = { title: 'Work & Case Studies', description: 'Full-stack platforms, AI/ML prototypes, IoT systems, and client deliveries.', path: '/work' };
  } else if (pathname.startsWith('/work/')) {
    const slug = pathname.slice('/work/'.length);
    const project = getProjectBySlug(slug);
    html = renderCaseStudyPage(slug);
    meta = project
      ? { title: project.title, description: project.takeaway, path: pathname }
      : { title: 'Case Study Not Found', description: 'Case study route not found.', path: pathname };
  } else if (pathname === '/agents') {
    html = renderAgentsPage();
    mount = mountAgentsPage;
    meta = { title: 'AI & Agentic AI Hub', description: 'Interactive execution trace viewer and offline brief-to-spec blueprint replay.', path: '/agents' };
  } else if (pathname === '/solutions') {
    html = renderSolutionsPage();
    meta = { title: 'IT Solutions', description: 'Custom-quoted web apps, API/deployment rescues, AI pilots, and launch add-ons.', path: '/solutions' };
  } else if (pathname === '/lab') {
    html = renderLabPage(hash);
    mount = mountLabPage;
    meta = { title: 'Engineering Lab', description: 'Read-only API spec inspector and debugging post-mortems.', path: '/lab' };
  } else if (pathname === '/about') {
    html = renderAboutPage();
    mount = mountAboutPage;
    meta = { title: 'About & Credentials', description: 'Background, domain capabilities, education, and certifications.', path: '/about' };
  } else if (pathname === '/resume') {
    html = renderResumePage();
    mount = mountResumePage;
    meta = { title: 'Resume', description: `Print-friendly engineering resume for ${SITE.name}.`, path: '/resume' };
  } else if (pathname === '/contact') {
    html = renderContactPage(searchParams);
    mount = (root) => mountContactPage(root, searchParams);
    meta = { title: 'Contact', description: 'Hiring inquiry and freelance IT project brief forms.', path: '/contact' };
  } else {
    html = `
      <section class="page-header">
        <div class="container">
          <div class="page-eyebrow">404</div>
          <h1 class="page-title">Page not found</h1>
          <p class="page-lead">No route matched <code>${escapeHtml(pathname)}</code>.</p>
          <div style="margin-top:24px;">
            <a class="btn btn-primary" href="/" data-link>Return Home</a>
          </div>
        </div>
      </section>
    `;
    meta = { title: 'Page Not Found', description: SITE.subline, path: pathname };
  }

  app.innerHTML = `${renderHeader(pathname, theme)}<main class="main-content" id="main-content">${html}</main>${renderFooter()}`;
  updateDocumentMeta(meta);

  const mainEl = app.querySelector('#main-content');
  if (mainEl) {
    cleanupCurrentPage = mount(mainEl) || (() => {});
    observeReveals(mainEl);
  }

  bindShellControls();

  if (hash) {
    window.setTimeout(() => {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  } else if (shouldScroll) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

function bindShellControls() {
  app.querySelector('[data-toggle-theme]')?.addEventListener('click', toggleTheme);
  app.querySelector('[data-open-cmd]')?.addEventListener('click', () => cmdPalette?.open());
  app.querySelector('[data-copy-email]')?.addEventListener('click', handleCopyEmail);

  const menuBtn = app.querySelector('[data-toggle-menu]');
  const drawer = app.querySelector('#mobile-drawer');
  menuBtn?.addEventListener('click', () => {
    if (!drawer) return;
    const isOpen = drawer.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.innerHTML = isOpen ? icons.close : icons.menu;
  });
}

function navigate(href) {
  const drawer = document.getElementById('mobile-drawer');
  if (drawer?.classList.contains('is-open')) {
    drawer.classList.remove('is-open');
  }
  const target = new URL(href, window.location.origin);
  const current = window.location.pathname + window.location.search + window.location.hash;
  const next = target.pathname + target.search + target.hash;
  if (current === next) {
    if (target.hash) {
      document.getElementById(target.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    }
    return;
  }
  window.history.pushState({}, '', next);
  renderRoute(next);
}

document.addEventListener('click', (e) => {
  const copyBtn = e.target.closest('[data-copy-text]');
  if (copyBtn) {
    const raw = decodeURIComponent(copyBtn.getAttribute('data-copy-text') || '');
    copyText(raw, 'Copied to clipboard').then(() => {
      const span = copyBtn.querySelector('span');
      if (span) {
        const old = span.textContent;
        span.textContent = 'Copied';
        window.setTimeout(() => {
          span.textContent = old;
        }, 1600);
      }
    });
    return;
  }

  const link = e.target.closest('a[data-link]');
  if (!link) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  const href = link.getAttribute('href');
  if (!href || !href.startsWith('/')) return;
  e.preventDefault();
  navigate(href);
});

window.addEventListener('popstate', () => {
  renderRoute(window.location.href, { shouldScroll: false });
});

cmdPalette = initCommandPalette({
  navigate,
  onToggleTheme: toggleTheme,
  onCopyEmail: handleCopyEmail
});

renderRoute(window.location.href, { shouldScroll: false });
