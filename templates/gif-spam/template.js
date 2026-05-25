import { escapeHtml, randomFrom, randomInt } from '../../assets/js/utils.js';

// The gif pool is generated offline by scripts/refresh_gifs.py — it scrapes
// Giphy's search HTML for themed terms, dedupes, and writes ~400+ stable
// CDN URLs to gifs.json. No API key needed at runtime; the Giphy CDN serves
// each gif directly.
//
// To refresh the pool (e.g. some have died, or you want new content):
//   python scripts/refresh_gifs.py
//
// If gifs.json is missing or the fetch fails, we silently fall back to
// emoji-only chaos — which is always 100% reliable.

const EMOJI = [
  '🚨', '😱', '🤡', '🔥', '💀', '🙈', '🚓', '📣', '⚠️', '😬',
  '🤯', '🚔', '🆘', '🎺', '👀', '🥴', '🫠', '🥶', '😵‍💫', '🦹',
  '🔓', '💩', '🪤', '🛑', '📸', '💣',
];

// Known Giphy placeholder dimensions — defence-in-depth in case a scraped ID
// has gone dead since the pool was generated.
const PLACEHOLDER_SIZES = new Set(['480x270', '200x200', '320x180']);
const dimsKey = (img) => `${img.naturalWidth}x${img.naturalHeight}`;

async function loadGifPool() {
  try {
    const res = await fetch('templates/gif-spam/gifs.json');
    if (!res.ok) return [];
    const json = await res.json();
    const urls = Array.isArray(json.urls) ? json.urls.slice() : [];
    // Shuffle so different sessions see different gifs first.
    for (let i = urls.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [urls[i], urls[j]] = [urls[j], urls[i]];
    }
    return urls;
  } catch (_) {
    return [];
  }
}

export default {
  id: 'gif-spam',
  name: 'GIF Spam Chaos',
  description: 'Pure visual chaos. Lots of gifs, big emoji, no organisation.',
  supportsTone: false,

  render({ name }, root) {
    const stop = { cancelled: false };

    root.innerHTML = `
      <div class="gs-root" id="gs-root">
        <div class="gs-marquee top"><span>${escapeHtml(name.toUpperCase())} DIDN'T LOCK THEIR SCREEN  ·  YOU'D BETTER LEARN  ·  </span></div>
        <div class="gs-banner">
          LOCK<br>YOUR<br>SCREEN<br><small>(seriously, ${escapeHtml(name)})</small>
        </div>
        <div class="gs-marquee bottom"><span>NOT LOCKING YOUR SCREEN IS A CRIME  ·  ${escapeHtml(name.toUpperCase())} STRIKES AGAIN  ·  </span></div>
      </div>
    `;

    const container = root.querySelector('#gs-root');
    const items = [];
    const MAX = 30;
    const w = () => window.innerWidth;
    const h = () => window.innerHeight;

    // GIF pool, populated async. Spawns before it arrives are emoji-only,
    // which is what we want — instant chaos while the pool warms up.
    let gifPool = [];
    loadGifPool().then((p) => { if (!stop.cancelled) gifPool = p; });

    const spawnEmoji = () => {
      const el = document.createElement('div');
      el.className = 'gs-item emoji';
      el.textContent = randomFrom(EMOJI);
      return el;
    };

    const spawnGif = () => {
      if (gifPool.length === 0) return spawnEmoji();
      const url = randomFrom(gifPool);
      const img = document.createElement('img');
      img.className = 'gs-item';
      img.referrerPolicy = 'no-referrer';
      img.src = url;
      img.alt = '';
      img.style.opacity = '0';
      img.addEventListener('load', () => {
        if (PLACEHOLDER_SIZES.has(dimsKey(img))) {
          gifPool = gifPool.filter((u) => u !== url);
          const fb = spawnEmoji();
          fb.style.cssText = img.style.cssText;
          fb.style.opacity = '1';
          img.replaceWith(fb);
          const idx = items.indexOf(img);
          if (idx >= 0) items[idx] = fb;
        } else {
          img.style.opacity = '1';
        }
      });
      img.addEventListener('error', () => {
        gifPool = gifPool.filter((u) => u !== url);
        const fb = spawnEmoji();
        fb.style.cssText = img.style.cssText;
        fb.style.opacity = '1';
        img.replaceWith(fb);
        const idx = items.indexOf(img);
        if (idx >= 0) items[idx] = fb;
      });
      return img;
    };

    const spawn = () => {
      if (stop.cancelled) return;
      if (items.length >= MAX) {
        const oldest = items.shift();
        oldest?.remove();
      }

      // ~65% gif when the pool has loaded, else emoji-only.
      const wantGif = gifPool.length > 0 && Math.random() < 0.65;
      const el = wantGif ? spawnGif() : spawnEmoji();

      const rot = randomInt(-22, 22);
      const itemW = randomInt(240, 460);
      const left = randomInt(0, Math.max(0, w() - itemW));
      const top = randomInt(70, Math.max(70, h() - 220));
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
      el.style.setProperty('--rot', `${rot}deg`);
      el.style.zIndex = String(randomInt(1, 4));
      if (el.tagName === 'IMG') el.style.width = `${itemW}px`;

      container.appendChild(el);
      items.push(el);
    };

    // Initial burst of emoji so the screen is immediately busy while the
    // JSON request is in flight.
    for (let i = 0; i < 14; i++) spawn();
    const iv = setInterval(spawn, 380);

    return () => {
      stop.cancelled = true;
      clearInterval(iv);
    };
  },
};
