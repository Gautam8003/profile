import { escapeAttr, escapeHtml } from '../lib/escape.js';

export function renderArchitectureDiagram(architecture) {
  const nodes = architecture?.nodes || [];
  const edges = architecture?.edges || [];
  const width = 800;
  const height = 210;

  const nodeSvg = nodes.map((n) => `
    <g>
      <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)" stroke-width="1.4" />
      <rect x="${n.x}" y="${n.y}" width="${n.w}" height="3" rx="1.5" fill="var(--accent)" opacity="0.85" />
      <text x="${n.x + n.w / 2}" y="${n.y + 30}" text-anchor="middle" fill="var(--text-primary)" font-family="Inter, system-ui, sans-serif" font-size="13" font-weight="600">${escapeHtml(n.label)}</text>
      <text x="${n.x + n.w / 2}" y="${n.y + 50}" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="10.5">${escapeHtml(n.sub)}</text>
    </g>
  `).join('');

  const edgeSvg = edges.map((e) => {
    if (e.curved) {
      const midX = (e.x1 + e.x2) / 2;
      const d = `M ${e.x1} ${e.y1} Q ${midX} ${e.y1 + 54} ${e.x2} ${e.y2}`;
      return `
        <g>
          <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="4 4" marker-end="url(#arch-arrow)" />
          <text x="${midX}" y="${e.y1 + 42}" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10">${escapeHtml(e.label)}</text>
        </g>
      `;
    }
    const midX = (e.x1 + e.x2) / 2;
    return `
      <g>
        <line x1="${e.x1}" y1="${e.y1}" x2="${e.x2 - 3}" y2="${e.y2}" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arch-arrow)" />
        <text x="${midX}" y="${e.y1 - 10}" text-anchor="middle" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="9.5">${escapeHtml(e.label)}</text>
      </g>
    `;
  }).join('');

  return `
    <div class="diagram-wrap">
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeAttr(architecture?.title || 'System architecture diagram')}">
        <defs>
          <marker id="arch-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent)" />
          </marker>
        </defs>
        <text x="24" y="34" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="0.04em">${escapeHtml((architecture?.title || '').toUpperCase())}</text>
        ${edgeSvg}
        ${nodeSvg}
      </svg>
      ${architecture?.notes ? `<p class="case-prose" style="margin-top:12px;font-size:0.86rem;">${escapeHtml(architecture.notes)}</p>` : ''}
    </div>
  `;
}
