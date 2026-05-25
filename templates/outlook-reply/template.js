import { escapeHtml, initials, formatBoss, firstName, randomInt } from '../../assets/js/utils.js';

const BODIES = {
  safe: (name, boss) => `
    <p>Hi there,</p>
    <p>Thanks for your message. I'm currently <strong>away from my desk</strong> because I forgot to lock my screen and a colleague is teaching me a lesson about basic information security.</p>
    <p>If your message is urgent, please reach out to ${escapeHtml(boss)}, who is — based on the Slack messages I am no longer in a position to ignore — already very aware of the situation.</p>
    <p>I'll be back as soon as I've finished re-reading the company security policy. Again.</p>
    <p>Sincerely,<br>${escapeHtml(name)}</p>
    <p style="color:#605e5c;font-size:12px;margin-top:24px">This automatic reply was sent to <strong>everyone in your organization</strong> including the All-Staff distribution list, the Board, and that one external recruiter you keep meaning to unsubscribe from.</p>
  `,
  spicy: (name, boss) => `
    <p>To whom it may concern (i.e. literally everyone in this company now),</p>
    <p>I, ${escapeHtml(name)}, have once again left my laptop unlocked. I am away from my desk being mocked. This message has gone out automatically to every internal distribution list because IT finally got tired of hearing about me.</p>
    <p>I promise ${escapeHtml(boss)} that this is the last time. (It will not be the last time.)</p>
    <p>If you need anything during my absence, please direct your queries to ${escapeHtml(boss)}, who can be reached by walking past their office and looking visibly disappointed in me.</p>
    <p>With deep regret,<br>${escapeHtml(name)}<br><em>Probationary Member, Locked Screens Awareness Group</em></p>
    <p style="color:#605e5c;font-size:12px;margin-top:24px">⚠ This message could not be retracted. Estimated reach: 847 recipients, 12 external partners, 1 board member.</p>
  `,
};

export default {
  id: 'outlook-reply',
  name: 'Outlook Auto-Reply Disaster',
  description: 'Embarrassing auto-reply just got blasted to All Staff.',
  supportsTone: true,

  render({ name, boss, tone }, root) {
    const bossName = formatBoss(boss);
    const t = tone === 'spicy' ? 'spicy' : 'safe';
    const userFirst = firstName(name) || name;
    const userEmail = `${(userFirst || 'user').toLowerCase()}.${(name.split(/\s+/)[1] || 'unlocked').toLowerCase()}@company.com`;
    const recipients = randomInt(800, 1200);

    root.innerHTML = `
      <div class="ol-root">
        <div class="ol-titlebar">Inbox - ${escapeHtml(userEmail)} - Outlook</div>
        <div class="ol-ribbon">
          <div class="tab">File</div>
          <div class="tab active">Home</div>
          <div class="tab">Send / Receive</div>
          <div class="tab">Folder</div>
          <div class="tab">View</div>
          <div class="tab">Help</div>
        </div>
        <div class="ol-body">
          <nav class="ol-nav">
            <h3>Favorites</h3>
            <div class="ol-nav-item"><span class="ic">📥</span>Inbox</div>
            <div class="ol-nav-item active"><span class="ic">📤</span>Sent Items <span style="margin-left:auto;color:#0078d4;font-weight:700">${recipients}</span></div>
            <div class="ol-nav-item"><span class="ic">📁</span>Drafts</div>
            <h3>${escapeHtml(userEmail)}</h3>
            <div class="ol-nav-item"><span class="ic">📥</span>Inbox</div>
            <div class="ol-nav-item"><span class="ic">📤</span>Sent Items</div>
            <div class="ol-nav-item"><span class="ic">🗑</span>Deleted</div>
            <div class="ol-nav-item"><span class="ic">📨</span>Junk Email</div>
            <div class="ol-nav-item"><span class="ic">📂</span>Archive</div>
          </nav>

          <section class="ol-list">
            <div class="ol-list-header">Sent Items</div>
            <div class="ol-list-item active">
              <div class="from">${escapeHtml(name)} <span class="when">just now</span></div>
              <div class="subj">Automatic Reply: I forgot to lock my screen</div>
              <div class="preview">Hi there, Thanks for your message. I'm currently away…</div>
            </div>
            <div class="ol-list-item">
              <div class="from">${escapeHtml(name)} <span class="when">just now</span></div>
              <div class="subj">Automatic Reply: I forgot to lock my screen</div>
              <div class="preview">Hi there, Thanks for your message…</div>
            </div>
            <div class="ol-list-item">
              <div class="from">${escapeHtml(name)} <span class="when">just now</span></div>
              <div class="subj">Automatic Reply: I forgot to lock my screen</div>
              <div class="preview">Hi there, Thanks for your message…</div>
            </div>
            <div class="ol-list-item">
              <div class="from">${escapeHtml(name)} <span class="when">just now</span></div>
              <div class="subj">Automatic Reply: I forgot to lock my screen</div>
              <div class="preview">Hi there, Thanks for your message…</div>
            </div>
            <div class="ol-list-item">
              <div class="from">Mail Delivery System <span class="when">just now</span></div>
              <div class="subj">⚠ Auto-reply loop detected (843 messages)</div>
              <div class="preview">An auto-reply loop has been detected. Please intervene immediately…</div>
            </div>
          </section>

          <section class="ol-reading">
            <div class="ol-reading-head">
              <div class="ol-reading-subj">Automatic Reply: I forgot to lock my screen</div>
              <div class="ol-reading-meta">
                <div class="ol-meta-avatar">${escapeHtml(initials(name))}</div>
                <div class="ol-meta-text">
                  <div class="ol-meta-from">${escapeHtml(name)} &lt;${escapeHtml(userEmail)}&gt;</div>
                  <div class="ol-meta-recipients"><strong>To:</strong> All Staff &lt;all-staff@company.com&gt;; Board &lt;board@company.com&gt;; partners@external.com</div>
                  <div class="ol-meta-recipients"><strong>Cc:</strong> ${escapeHtml(bossName)} &lt;${escapeHtml((firstName(bossName) || 'manager').toLowerCase())}@company.com&gt;</div>
                  <div class="ol-meta-when">Sent: just now · Reach so far: ${recipients} recipients</div>
                </div>
              </div>
            </div>
            <div class="ol-autoreply-banner">
              ⓘ This is an automatic reply. The recipient may not see your reply unless this auto-reply is the very last thing they ever read.
            </div>
            <div class="ol-reading-body">
              ${BODIES[t](name, bossName)}
            </div>
          </section>
        </div>

        <div class="ol-toast">
          <strong>✓ Auto-reply sent</strong>
          Delivered to <strong>${recipients} recipients</strong>. Cannot be recalled (you don't have permission).
        </div>
      </div>
    `;
  },
};
