import { escapeHtml, formatBoss, firstName } from '../../assets/js/utils.js';

const LETTERS = {
  safe: (name, boss) => ({
    salutation: `Dear ${boss},`,
    body: `
      <p>It is with mixed emotion that I write this letter. After careful reflection — about thirty seconds of it, spent staring at the unlocked screen on my desk — I have decided to resign from my position, effective immediately.</p>
      <p>Recent events have made it clear that I am not yet ready for the cognitive demands of remembering to press <strong>Win + L</strong>. Rather than continue to be a security liability, I think it best that I step away and pursue opportunities better suited to my abilities. Pet-sitting, perhaps. Possibly a career in light filing.</p>
      <p>I would like to thank you, ${boss}, for your patience, your guidance, and your repeated, increasingly weary reminders about screen-locking policy. I have learned a great deal — chiefly, that I should have listened.</p>
      <p>Please accept my deepest apologies for the inconvenience. My desk drawer is unlocked. So is, apparently, everything else.</p>
    `,
    signoff: 'Warmest regards,',
  }),
  spicy: (name, boss) => ({
    salutation: `${boss},`,
    body: `
      <p>It's been real. It really has. But after today's incident — and the seventeen Slack messages about it I am no longer in any position to deny — I think it's time we both admit this isn't working.</p>
      <p>I quit. Effective immediately. Don't try to stop me, ${boss}, because frankly you've been trying to stop me from leaving my screen unlocked for months and look where that got us.</p>
      <p>I leave you the contents of my work laptop, which, as you may have noticed, you already have. Please water the plant. It has not been watered in nine months and frankly, neither have I.</p>
      <p>This is my final correspondence on company time. Auto-replies will continue to be sent to All Staff for legal reasons I do not understand.</p>
    `,
    signoff: 'With theatrical flair,',
  }),
};

export default {
  id: 'resignation',
  name: 'Dramatic Resignation',
  description: 'Looks like Word just sent a resignation letter to the boss.',
  supportsTone: false,

  render({ name, boss }, root) {
    const bossName = formatBoss(boss);
    const stop = { cancelled: false };

    const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    // Resignation always uses the "safe" copy — the spicy version reads more
    // unhinged than funny, and the safe one already lands as dramatic.
    const letter = LETTERS.safe(name, bossName);

    root.innerHTML = `
      <div class="rs-root">
        <div class="rs-titlebar">
          <span>Resignation_${escapeHtml(firstName(name) || 'user')}.docx — Word</span>
          <span class="sent-pill">Sent to ${escapeHtml(bossName)} <span id="rs-elapsed">a moment ago</span></span>
        </div>

        <div class="rs-ribbon">
          <div class="rs-tabs">
            <div class="tab">File</div>
            <div class="tab active">Home</div>
            <div class="tab">Insert</div>
            <div class="tab">Design</div>
            <div class="tab">Layout</div>
            <div class="tab">References</div>
            <div class="tab">Mailings</div>
            <div class="tab">Review</div>
            <div class="tab">View</div>
            <div class="tab">Help</div>
          </div>
          <div class="rs-tools">
            <div class="rs-tool"><span class="ic">📋</span><span>Paste</span></div>
            <div class="rs-tool"><span class="ic">✂️</span><span>Cut</span></div>
            <div class="rs-tool" style="opacity:0.4"><span class="ic">↶</span><span>Undo</span></div>
            <div class="rs-tool"><span class="ic">𝐁</span><span>Bold</span></div>
            <div class="rs-tool"><span class="ic">𝐼</span><span>Italic</span></div>
            <div class="rs-tool"><span class="ic">≡</span><span>Align</span></div>
            <div class="rs-tool"><span class="ic">🔗</span><span>Link</span></div>
            <div class="rs-tool" style="margin-left:auto"><span class="ic">📤</span><span style="color:#16a34a;font-weight:600">Sent ✓</span></div>
          </div>
        </div>

        <div class="rs-page-area">
          <div class="rs-page">
            <div class="date">${escapeHtml(date)}</div>
            <div class="salutation">${escapeHtml(letter.salutation)}</div>
            ${letter.body}
            <div class="signoff">${escapeHtml(letter.signoff)}</div>
            <svg class="signature" viewBox="0 0 200 44" xmlns="http://www.w3.org/2000/svg" aria-label="signature">
              <!-- Main flowing stroke. Mixes curves with sharp zigzags, varying
                   amplitude, baseline drift, and a mid-signature ascender so
                   it looks like a real hand rather than a sine wave. -->
              <path class="ink" d="
                M 5 32
                C 0 12, 16 0, 26 10
                C 33 17, 25 27, 14 32
                C 8 36, 12 40, 24 37
                L 30 32
                L 34 26
                L 38 33
                L 42 27
                L 46 34
                C 50 32, 53 30, 55 33
                C 57 36, 60 33, 60 29
                C 63 18, 73 4, 82 14
                C 87 21, 80 29, 74 32
                L 84 30
                C 88 27, 92 31, 93 34
                L 99 29
                L 103 33
                C 108 30, 113 33, 114 36
                C 116 39, 121 34, 119 30
                L 128 31
                C 134 29, 137 35, 144 31
                L 150 27
                L 156 32
                C 162 35, 170 30, 175 33
                C 181 36, 188 30, 198 27
              "/>
              <!-- Secondary stroke: tight extra flourish midway, like a pen
                   re-engagement. Thinner & offset to feel like a second pass. -->
              <path class="mark" d="
                M 64 24
                C 68 21, 72 23, 71 26
                L 76 22
              "/>
              <!-- Long horizontal cross-through: one confident sweep over the
                   first half of the signature, like crossing several t's at
                   once. Slight upward drift to look hand-drawn. -->
              <path class="ink" d="M 22 16 Q 60 13, 96 14"/>
              <!-- Diagonal cross-through over the middle, like a slash through
                   the name. -->
              <path class="mark" d="M 70 8 L 120 24"/>
              <!-- Short secondary t-cross over the second half -->
              <path class="mark" d="M 128 20 Q 150 17, 168 19"/>
              <!-- i-dot, off-center to look hand-placed -->
              <circle class="dot" cx="92" cy="18" r="1.3"/>
              <!-- Stray short tick (looks like a starting/correction mark) -->
              <path class="mark" d="M 110 22 L 116 20"/>
              <!-- Tail flourish: loops back and crosses under the signature -->
              <path class="mark" d="M 198 30 Q 188 38, 140 40 T 30 39"/>
            </svg>
            <div class="printed-name">${escapeHtml(name)}</div>
          </div>
        </div>

        <div class="rs-statusbar">
          <span>Page 1 of 1</span>
          <span class="wc" id="rs-wc">238 words</span>
          <span>English (US)</span>
          <span class="grow"></span>
          <span>100%</span>
        </div>
      </div>
    `;

    // Tick the "sent X seconds ago" timer.
    const sentAt = Date.now();
    const elapsedEl = root.querySelector('#rs-elapsed');
    const wcEl = root.querySelector('#rs-wc');
    let wordCount = 238;
    const iv = setInterval(() => {
      if (stop.cancelled) return;
      const s = Math.floor((Date.now() - sentAt) / 1000);
      elapsedEl.textContent = s < 5 ? 'a moment ago' : `${s} seconds ago`;
      // Mild word-count fluctuation to look like a live document.
      wordCount += Math.random() < 0.5 ? 0 : (Math.random() < 0.5 ? -1 : 1);
      wcEl.textContent = `${wordCount} words`;
    }, 1000);

    return () => { stop.cancelled = true; clearInterval(iv); };
  },
};
