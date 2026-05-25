import { escapeHtml, formatBoss, hashTo, firstName } from '../../assets/js/utils.js';

// Generate a stable 21x21 cell pattern that looks QR-like. Not a real QR code.
function qrCells(seed) {
  const cells = [];
  for (let i = 0; i < 21 * 21; i++) {
    const h = hashTo(seed + ':' + i, 100);
    cells.push(h < 48 ? '<div class="c"></div>' : '<div></div>');
  }
  // Force the three finder patterns in the corners so it reads as a QR code at a glance.
  const finder = (r, c) => {
    for (let dr = 0; dr < 7; dr++) {
      for (let dc = 0; dc < 7; dc++) {
        const onEdge = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        const idx = (r + dr) * 21 + (c + dc);
        cells[idx] = (onEdge || inCore) ? '<div class="c"></div>' : '<div></div>';
      }
    }
  };
  finder(0, 0); finder(0, 14); finder(14, 0);
  return cells.join('');
}

export default {
  id: 'bsod',
  name: 'Blue Screen of Death',
  description: 'Personalized Windows BSOD.',
  supportsTone: false,

  render({ name, boss }, root) {
    const bossName = formatBoss(boss);
    const stop = { cancelled: false };

    root.innerHTML = `
      <div class="bs-root">
        <div class="bs-inner">
          <div class="bs-face">:(</div>
          <p class="bs-msg">Your PC ran into a problem and needs to restart. We're just collecting some error info, and then we'll restart for you.</p>
          <p class="bs-progress"><span class="bs-progress-num" id="bs-pct">0</span>% complete</p>
          <div class="bs-detail">
            <div class="bs-qr" aria-hidden="true">${qrCells(name + bossName)}</div>
            <div class="bs-detail-text">
              <div>For more information about this issue and possible fixes, visit&nbsp;<strong>https://lockyourscreen.local/${escapeHtml((firstName(name) || 'user').toLowerCase())}</strong></div>
              <div style="margin-top:14px">If you call a support person, give them this info:</div>
              <span class="stop">Stop code: UNLOCKED_SCREEN_EXCEPTION</span>
              <span class="stop">Faulting user: ${escapeHtml(name)}</span>
              <span class="stop">Notifying: ${escapeHtml(bossName)}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const pctEl = root.querySelector('#bs-pct');
    let pct = 0;
    const iv = setInterval(() => {
      if (stop.cancelled) return;
      // Crawl up to 73 then stop (the classic "stuck" feeling).
      if (pct < 73) {
        pct += Math.random() < 0.6 ? 1 : 0;
        pctEl.textContent = String(pct);
      }
    }, 2000);

    return () => { stop.cancelled = true; clearInterval(iv); };
  },
};
