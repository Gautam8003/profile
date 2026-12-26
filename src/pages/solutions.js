import { DELIVERY_PROCESS, SOLUTION_TRACKS } from '../data/solutions.js';
import { escapeHtml } from '../lib/escape.js';
import { icons } from '../components/icons.js';

export function renderSolutionsPage() {
  return `
    <section class="page-header">
      <div class="container">
        <div class="page-eyebrow">IT Solutions</div>
        <h1 class="page-title">Scoped Engineering &amp; Delivery</h1>
        <p class="page-lead">
          Quiet, consultative technical help for founders and local businesses — custom-quoted after a short discovery call rather than rigid SaaS pricing tiers.
        </p>
      </div>
    </section>

    <section class="section" style="padding-top:0;border-top:none;">
      <div class="container">
        <div class="grid-2">
          ${SOLUTION_TRACKS.map((track) => `
            <article class="card reveal" style="display:flex;flex-direction:column;justify-content:space-between;gap:18px;">
              <div>
                <div class="mono" style="font-size:0.74rem;color:var(--accent);margin-bottom:8px;">Track ${track.index} · Custom-Quoted</div>
                <h2 style="font-size:1.2rem;font-weight:600;color:var(--text-primary);margin-bottom:10px;">${escapeHtml(track.title)}</h2>
                <p style="font-size:0.93rem;color:var(--text-secondary);line-height:1.6;">${escapeHtml(track.description)}</p>
                <p style="margin-top:12px;font-size:0.84rem;color:var(--text-muted);">${escapeHtml(track.idealFor)}</p>
              </div>
              <div>
                <a class="inline-link" href="/contact?tab=project&track=${encodeURIComponent(track.inquiryTrack)}" data-link>
                  Discuss this track ${icons.arrowRight}
                </a>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="page-eyebrow">How Work Flows</div>
            <h2 class="section-title">3-Step Delivery Process</h2>
          </div>
        </div>
        <div class="process-grid">
          ${DELIVERY_PROCESS.map((item) => `
            <div class="card reveal">
              <div class="process-num">${item.step}</div>
              <h3 style="font-size:1rem;font-weight:600;color:var(--text-primary);margin-bottom:8px;">${escapeHtml(item.title)}</h3>
              <p style="font-size:0.875rem;color:var(--text-secondary);line-height:1.6;">${escapeHtml(item.description)}</p>
            </div>
          `).join('')}
        </div>

        <div class="notice notice-accent" style="margin-top:28px;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
          <div style="max-width:68ch;">
            <strong style="color:var(--text-primary);">Best-Fit Scope:</strong>
            Focusing on MVPs, targeted features, automation pilots, and bug or architecture rescues — not large multi-team enterprise retainers.
          </div>
          <a class="btn btn-primary btn-sm" href="/contact?tab=project" data-link>Start a Project Brief ${icons.arrowRight}</a>
        </div>
      </div>
    </section>
  `;
}
