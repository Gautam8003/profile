export function renderProjectPreview(key, { large = false } = {}) {
  const lg = large ? ' mock-shell-lg' : '';

  if (key === 'velzo') {
    return `
      <div class="mock-shell${lg}" aria-hidden="true">
        <div class="mock-header">
          <span class="mock-brand">VELZO</span>
          <div class="mock-pills">
            <span class="mock-pill is-on">Customer</span>
            <span class="mock-pill">Tailor</span>
            <span class="mock-pill">Seller</span>
          </div>
        </div>
        <div class="mock-grid-3">
          <div class="mock-tile">
            <div class="mock-swatch swatch-velzo-1"></div>
            <div class="mock-title">Linen Suiting</div>
            <div class="mock-sub">₹1,450 · Fabric</div>
          </div>
          <div class="mock-tile">
            <div class="mock-swatch swatch-velzo-2"></div>
            <div class="mock-title">Custom Kurta</div>
            <div class="mock-sub">39″ / 28″ Fit</div>
          </div>
          <div class="mock-tile">
            <div class="mock-swatch swatch-velzo-3"></div>
            <div class="mock-title">Order #8VX9</div>
            <div class="mock-sub">In Stitching</div>
          </div>
        </div>
      </div>
    `;
  }

  if (key === 'rentapp') {
    return `
      <div class="mock-shell${lg}" aria-hidden="true">
        <div class="mock-header">
          <span class="mock-brand">RentApp</span>
          <div class="mock-pills">
            <span class="mock-pill is-on">Rent</span>
            <span class="mock-pill">Buy/Sell</span>
            <span class="mock-pill">Barter</span>
          </div>
        </div>
        <div class="mock-steps">
          <div class="mock-step is-done">01 Item</div>
          <div class="mock-step is-done">02 Price</div>
          <div class="mock-step is-on">03 Swap</div>
          <div class="mock-step">04 Live</div>
        </div>
        <div class="mock-grid-2">
          <div class="mock-tile">
            <div class="mock-swatch swatch-rent-1"></div>
            <div class="mock-title">Sony A7 III Kit</div>
            <div class="mock-sub">₹950/day · Deposit</div>
          </div>
          <div class="mock-tile">
            <div class="mock-swatch swatch-rent-2"></div>
            <div class="mock-title">Barter Offer</div>
            <div class="mock-sub">1:1 Verified Swap</div>
          </div>
        </div>
      </div>
    `;
  }

  if (key === 'clicks') {
    return `
      <div class="mock-shell${lg}" aria-hidden="true">
        <div class="mock-header">
          <span class="mock-brand">Clicks</span>
          <div class="mock-pills">
            <span class="mock-pill is-on">Gallery</span>
            <span class="mock-pill">Firebase</span>
          </div>
        </div>
        <div class="mock-grid-3">
          <div class="mock-tile">
            <div class="mock-swatch swatch-photo-1" style="height:82px;"></div>
            <div class="mock-sub">Golden Hour</div>
          </div>
          <div class="mock-tile">
            <div class="mock-swatch swatch-photo-2" style="height:82px;"></div>
            <div class="mock-sub">Editorial</div>
          </div>
          <div class="mock-tile">
            <div class="mock-swatch swatch-photo-3" style="height:82px;"></div>
            <div class="mock-sub">Reception</div>
          </div>
        </div>
      </div>
    `;
  }

  if (key === 'agent') {
    return `
      <div class="mock-shell${lg}" aria-hidden="true">
        <div class="mock-header">
          <span class="mock-brand">Agentic Pipeline</span>
          <span class="mock-pill is-on">Schema PASS</span>
        </div>
        <div class="mock-steps">
          <div class="mock-step is-done">Goal</div>
          <div class="mock-step is-done">Plan</div>
          <div class="mock-step is-done">Tool Call</div>
          <div class="mock-step is-on">Approve</div>
        </div>
        <div class="mock-tile">
          <div class="mock-title">Deterministic Replay Ready</div>
          <div class="mock-sub">local-ollama-first · validated JSON · human sign-off</div>
        </div>
      </div>
    `;
  }

  if (key === 'warebot') {
    return `
      <div class="mock-shell${lg}" aria-hidden="true">
        <div class="mock-header">
          <span class="mock-brand">WAREBOT Vision</span>
          <span class="mock-pill is-on">ESP32-CAM</span>
        </div>
        <div class="mock-cam">
          <div class="mock-bbox">plastic_bottle · 0.94</div>
        </div>
        <div class="mock-bar-row">
          <span>CH0</span>
          <div class="mock-bar-track"><div class="mock-bar-fill" style="width:68%;"></div></div>
          <span>72°</span>
        </div>
        <div class="mock-bar-row">
          <span>CH1</span>
          <div class="mock-bar-track"><div class="mock-bar-fill" style="width:82%;"></div></div>
          <span>110°</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="mock-shell${lg}" aria-hidden="true">
      <div class="mock-header">
        <span class="mock-brand">${key === 'ai-chef' ? 'AI Chef' : key === 'skin-cancer-recognition' ? 'HAM10000 CNN' : key === 'bank-management-system' ? 'FastAPI Ledger' : 'Client Delivery'}</span>
        <span class="mock-pill is-on">${key === 'ai-chef' ? 'Flask + SQL' : key === 'skin-cancer-recognition' ? 'Research' : key === 'bank-management-system' ? 'REST' : 'Shipped'}</span>
      </div>
      <div class="mock-tile">
        <div class="mock-title">${key === 'ai-chef' ? 'Ingredient → Recipe Match' : key === 'skin-cancer-recognition' ? 'Lesion Class Distribution' : key === 'bank-management-system' ? 'Atomic Debit / Credit' : 'Brand & Launch Assets'}</div>
        <div class="mock-sub">${key === 'ai-chef' ? 'Normalized MySQL joins' : key === 'skin-cancer-recognition' ? 'Not for clinical diagnosis' : key === 'bank-management-system' ? 'SQL CHECK constraints' : '4K vertical & monogram'}</div>
      </div>
    </div>
  `;
}
