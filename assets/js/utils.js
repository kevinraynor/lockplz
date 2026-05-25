export function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

export function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function initials(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '??';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function firstName(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  return parts[0] || '';
}

// Sanitize a name for use inside a Windows file path. Strips characters
// illegal in NTFS so the fake paths still look plausible.
export function pathSafe(name) {
  return String(name || '').replace(/[<>:"/\\|?*]/g, '').trim() || 'user';
}

export function formatBoss(boss) {
  return String(boss || '').trim() || 'your manager';
}

// Type `text` into `el` one character at a time. Returns a promise.
export function typewriter(el, text, msPerChar = 18) {
  return new Promise((resolve) => {
    let i = 0;
    const step = () => {
      if (i >= text.length) return resolve();
      el.appendChild(document.createTextNode(text[i]));
      i++;
      setTimeout(step, msPerChar);
    };
    step();
  });
}

// Stable hash → 0..max, for deterministic-but-varied things like an avatar color.
export function hashTo(str, max) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return ((h % max) + max) % max;
}

// Pick a stable HSL background colour for an avatar from a name string.
export function avatarColor(name) {
  const h = hashTo(name || 'x', 360);
  return `hsl(${h} 60% 45%)`;
}

// Load a CSS file once, return when ready.
const loadedStylesheets = new Set();
export function loadStylesheet(href) {
  return new Promise((resolve) => {
    if (loadedStylesheets.has(href)) return resolve();
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = () => { loadedStylesheets.add(href); resolve(); };
    link.onerror = () => resolve();
    document.head.appendChild(link);
  });
}
