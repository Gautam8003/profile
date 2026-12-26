import { SITE } from '../config/site.js';
import { ADDITIONAL_BUILDS, PROJECTS } from '../data/projects.js';
import { escapeAttr, escapeHtml, isSafeHttpUrl } from '../lib/escape.js';
import { icons } from './icons.js';

function buildItems() {
  const navItems = [
    { group: 'Navigate', id: 'nav-home', title: 'Home', sub: '/', href: '/' },
    { group: 'Navigate', id: 'nav-work', title: 'Work Showcase', sub: '/work', href: '/work' },
    { group: 'Navigate', id: 'nav-agents', title: 'AI & Agentic AI Hub', sub: '/agents', href: '/agents' },
    { group: 'Navigate', id: 'nav-solutions', title: 'IT Solutions', sub: '/solutions', href: '/solutions' },
    { group: 'Navigate', id: 'nav-lab', title: 'Engineering Lab', sub: '/lab', href: '/lab' },
    { group: 'Navigate', id: 'nav-about', title: 'About & Credentials', sub: '/about', href: '/about' },
    { group: 'Navigate', id: 'nav-resume', title: 'Resume View (Print / PDF)', sub: '/resume', href: '/resume' }
  ];

  const caseItems = PROJECTS.map((p) => ({
    group: 'Case Studies',
    id: `case-${p.slug}`,
    title: p.title,
    sub: p.lifecycle,
    href: p.caseStudyUrl || `/work/${p.slug}`
  }));

  const getHost = (url) => {
    try {
      return new URL(url).host;
    } catch {
      return url;
    }
  };

  const liveItems = [
    ...PROJECTS.filter((p) => isSafeHttpUrl(p.liveUrl || p.demoUrl)).map((p) => ({
      group: 'Live Deployments',
      id: `live-${p.slug}`,
      title: `${p.title} (Live)`,
      sub: getHost(p.liveUrl || p.demoUrl),
      external: p.liveUrl || p.demoUrl
    })),
    ...ADDITIONAL_BUILDS.filter((b) => isSafeHttpUrl(b.liveUrl)).map((b) => ({
      group: 'Live Deployments',
      id: `live-add-${b.title.toLowerCase()}`,
      title: `${b.title} (Live)`,
      sub: getHost(b.liveUrl),
      external: b.liveUrl
    })),
    ...ADDITIONAL_BUILDS.filter((b) => isSafeHttpUrl(b.repoUrl)).map((b) => ({
      group: 'Live Deployments',
      id: `repo-add-${b.title.toLowerCase()}`,
      title: `${b.title} (GitHub)`,
      sub: 'github.com',
      external: b.repoUrl
    }))
  ];

  const agentItems = [
    { group: 'Agent Demos', id: 'agent-trace', title: 'Execution Trace Viewer', sub: '/agents#trace', href: '/agents' },
    { group: 'Agent Demos', id: 'agent-brief', title: 'Client Brief → System Spec Replay', sub: '/agents#brief-demo', href: '/agents#brief-demo' }
  ];

  const actionItems = [
    { group: 'Actions', id: 'act-project', title: 'Start a Project Brief', sub: '/contact?tab=project', href: '/contact?tab=project' },
    { group: 'Actions', id: 'act-hiring', title: 'Hiring / Role Inquiry', sub: '/contact?tab=hiring', href: '/contact?tab=hiring' },
    { group: 'Actions', id: 'act-email', title: 'Copy Contact Email', sub: SITE.contactEmail || 'Set VITE_CONTACT_EMAIL', action: 'copy-email' },
    { group: 'Actions', id: 'act-theme', title: 'Toggle Dark / Light Theme', sub: 'Theme', action: 'toggle-theme' },
    { group: 'Profiles', id: 'ext-github', title: 'GitHub', sub: `@${SITE.githubHandle}`, external: SITE.githubUrl },
    { group: 'Profiles', id: 'ext-linkedin', title: 'LinkedIn', sub: `/in/${SITE.linkedinHandle}`, external: SITE.linkedinUrl }
  ];

  if (SITE.resumePdfUrl) {
    actionItems.splice(2, 0, { group: 'Actions', id: 'act-resume-pdf', title: 'Download Resume PDF', sub: 'PDF', external: SITE.resumePdfUrl });
  }

  return [...navItems, ...liveItems, ...caseItems, ...agentItems, ...actionItems];
}

export function initCommandPalette({ navigate, onToggleTheme, onCopyEmail }) {
  let isOpen = false;
  let selectedIndex = 0;
  let filtered = [];
  let lastFocused = null;
  const allItems = buildItems();

  const backdrop = document.createElement('div');
  backdrop.className = 'cmd-backdrop';
  backdrop.id = 'cmd-palette';
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.innerHTML = `
    <div class="cmd-dialog" role="dialog" aria-modal="true" aria-label="Command palette">
      <div class="cmd-input-row">
        ${icons.search}
        <input class="cmd-input" id="cmd-input" type="text" placeholder="Jump to a case study, agent demo, page, or action..." autocomplete="off" aria-label="Search commands" />
        <kbd class="kbd">Esc</kbd>
      </div>
      <div class="cmd-list" id="cmd-list" role="listbox"></div>
      <div class="cmd-footer">
        <span>↑ ↓ navigate · Enter open</span>
        <span>Ctrl+K / Cmd+K</span>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const input = backdrop.querySelector('#cmd-input');
  const list = backdrop.querySelector('#cmd-list');

  function renderList() {
    if (!filtered.length) {
      list.innerHTML = `<div class="cmd-empty">No matching pages, case studies, or actions.</div>`;
      return;
    }
    const groups = new Map();
    filtered.forEach((item, idx) => {
      if (!groups.has(item.group)) {
        groups.set(item.group, []);
      }
      groups.get(item.group).push({ item, idx });
    });

    let html = '';
    groups.forEach((entries, groupName) => {
      html += `<div class="cmd-group-label">${escapeHtml(groupName)}</div>`;
      html += entries.map(({ item, idx }) => `
        <button type="button" role="option" aria-selected="${idx === selectedIndex}" class="cmd-item ${idx === selectedIndex ? 'is-selected' : ''}" data-cmd-idx="${idx}">
          <span class="cmd-item-left"><span class="cmd-item-title">${escapeHtml(item.title)}</span></span>
          <span class="cmd-item-sub">${escapeHtml(item.sub)}</span>
        </button>
      `).join('');
    });
    list.innerHTML = html;

    const activeEl = list.querySelector('.cmd-item.is-selected');
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }

  function applyFilter(query) {
    const q = query.trim().toLowerCase();
    filtered = q
      ? allItems.filter((item) => `${item.title} ${item.sub} ${item.group}`.toLowerCase().includes(q))
      : allItems;
    selectedIndex = 0;
    renderList();
  }

  function executeItem(item) {
    if (!item) return;
    close();
    if (item.action === 'copy-email') {
      onCopyEmail();
      return;
    }
    if (item.action === 'toggle-theme') {
      onToggleTheme();
      return;
    }
    if (item.external) {
      window.open(item.external, '_blank', 'noopener,noreferrer');
      return;
    }
    if (item.href) {
      navigate(item.href);
    }
  }

  function open() {
    if (isOpen) return;
    lastFocused = document.activeElement;
    isOpen = true;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    input.value = '';
    applyFilter('');
    setTimeout(() => input.focus(), 10);
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  input.addEventListener('input', () => applyFilter(input.value));

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length) {
        selectedIndex = (selectedIndex + 1) % filtered.length;
        renderList();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length) {
        selectedIndex = (selectedIndex - 1 + filtered.length) % filtered.length;
        renderList();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeItem(filtered[selectedIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
  });

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cmd-idx]');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-cmd-idx'));
    executeItem(filtered[idx]);
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      close();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isOpen) {
        close();
      } else {
        open();
      }
    } else if (e.key === 'Escape' && isOpen) {
      close();
    }
  });

  return { open, close };
}
