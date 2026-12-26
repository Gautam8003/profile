import { DELIVERY_PROCESS, SOLUTION_TRACKS } from '../data/solutions.js';
import { escapeHtml } from '../lib/escape.js';
import { icons } from '../components/icons.js';

export function renderSolutionsPage() {
  return `
    <section class="page-header">
      <div class="container measure">
        <div class="page-eyebrow">Services</div>
        <h1 class="page-title">Scoped Engineering &amp; Delivery</h1>
        <p class="page-lead">Custom-quoted engineering help for founders and growing businesses — focused on MVPs, targeted features, automation pilots, and deployment rescues.</p>
      </div>
    </section>

    <section class="section-tight section-no-border" style="padding-top:0;">
      <div class="container measure">
        <div style="display:flex;flex-direction:column;gap:18px;">
          ${SOLUTION_TRACKS.map((track) => `
            <article class="card reveal">
              <div class="mono" style="font-size:0.75rem;color:var(--accent);margin-bottom:8px;">${track.index} · Custom-Quoted</div>
              <h2 style="font-size:1.3rem;font-weight:700;color:var(--text-primary);margin-bottom:8px;">${escapeHtml(track.title)}</h2>
              <p style="font-size:1rem;color:var(--text-secondary);line-height:1.6;">${escapeHtml(track.description)}</p>
              <div style="margin-top:16px;">
                <a class="inline-link" href="/contact?tab=project&track=${encodeURIComponent(track.inquiryTrack)}" data-link>
                  Discuss this track ${icons.arrowRight}
                </a>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container measure">
        <div class="page-eyebrow">Process</div>
        <h2 class="section-title" style="margin-bottom:28px;">How Delivery Works</h2>
        <div class="capabilities-grid">
          ${DELIVERY_PROCESS.map((item) => `
            <div class="cap-item">
              <div class="mono" style="font-size:0.75rem;color:var(--accent);margin-bottom:6px;">${item.step}</div>
              <h3 style="font-size:1.08rem;font-weight:700;color:var(--text-primary);margin-bottom:8px;">${escapeHtml(item.title)}</h3>
              <p style="font-size:0.95rem;color:var(--text-secondary);line-height:1.58;">${escapeHtml(item.description)}</p>
            </div>
          `).join('')}
        </div>
        <div style="margin-top:40px;">
          <a class="btn btn-primary" href="/contact?tab=project" data-link>Start a Project Brief</a>
        </div>
      </div>
    </section>
  `;
}
