import { escapeHtml, initials, avatarColor, formatBoss, firstName, randomFrom } from '../../assets/js/utils.js';

const SLACK_LINES = {
  safe: [
    (n, b) => `okay so ${n} did it AGAIN`,
    (n) => `walked past their desk just now — screen unlocked, slack open, the works`,
    () => `third time this month 😩`,
    (n) => `we literally did the security training together`,
    (n, b) => `do you want to bring it up in the 1:1 or should I?`,
    () => `i swear if compliance catches this we are *both* in trouble`,
    () => `i'm sending the policy reminder to the whole channel again. fml`,
  ],
  spicy: [
    (n) => `you have GOT to be kidding me. ${n}'s screen is wide open AGAIN`,
    () => `i'm at the desk right now. inbox open. half-written PR.`,
    () => `honestly considering writing this up formally this time`,
    (n) => `${n} is going to be a case study in the next security all-hands`,
    () => `if i see one more unlocked laptop i'm physically locking it WITH A PADLOCK`,
    (n, b) => `idk how to keep covering for ${n} man`,
  ],
};

const HR_REPLIES = {
  safe: [
    (n) => `oh no, not again`,
    () => `i'll add it to the file. just keep documenting.`,
    () => `let's loop in IT, this is the third incident`,
    () => `🙃 i'll draft something gentle`,
  ],
  spicy: [
    () => `that's a write-up. send me the times.`,
    (n) => `okay i'm done being gentle about ${n}`,
    () => `we'll talk Monday. bring the screenshots.`,
  ],
};

const LI_LINES = {
  safe: [
    (n, b) => `Hi ${n} — got a sec? Saw your screen unlocked again this afternoon. Can we chat tomorrow?`,
    (n, b) => `Quick note: please don't leave your laptop unlocked when you step away. I'd rather not escalate this.`,
    (n, b) => `Also — recruiter at [redacted] just messaged me asking if you're "open to opportunities". Slack open to anyone, eh?`,
  ],
  spicy: [
    (n, b) => `${n}, this is the THIRD time. We need to talk first thing Monday.`,
    (n, b) => `Your laptop has been sitting unlocked at your desk for 22 minutes. I counted.`,
    (n, b) => `I'm forwarding this to HR. I tried.`,
  ],
};

function pickLine(arr, tone, ...args) {
  const list = arr[tone] || arr.safe;
  const fn = randomFrom(list);
  return fn(...args);
}

export default {
  id: 'boss-dms',
  name: 'Boss & HR DMs',
  description: 'Fake Slack + LinkedIn DM screenshots from your boss.',
  supportsTone: true,

  render({ name, boss, tone }, root) {
    const bossName = formatBoss(boss);
    const t = tone === 'spicy' ? 'spicy' : 'safe';

    const slackMsgs = [];
    const used = new Set();
    for (let i = 0; i < 4; i++) {
      let m;
      let safety = 0;
      do { m = pickLine(SLACK_LINES, t, name, bossName); safety++; }
      while (used.has(m) && safety < 12);
      used.add(m);
      slackMsgs.push(m);
    }
    const hrReply = pickLine(HR_REPLIES, t, name, bossName);

    const liMsgs = [];
    const liUsed = new Set();
    for (let i = 0; i < 3; i++) {
      let m;
      let safety = 0;
      do { m = pickLine(LI_LINES, t, name, bossName); safety++; }
      while (liUsed.has(m) && safety < 12);
      liUsed.add(m);
      liMsgs.push(m);
    }

    const bossInits = initials(bossName);
    const bossColor = avatarColor(bossName);
    const hrName = 'Sarah Patel';
    const hrInits = initials(hrName);
    const hrColor = avatarColor(hrName);

    const slackBubble = (who, color, inits, time, text) => `
      <div class="bd-msg">
        <div class="bd-avatar" style="background:${color}">${escapeHtml(inits)}</div>
        <div class="bd-msg-bubble">
          <div class="bd-row1">
            <span class="bd-name">${escapeHtml(who)}</span>
            <span class="bd-time">${escapeHtml(time)}</span>
          </div>
          <div class="bd-body">${escapeHtml(text)}</div>
        </div>
      </div>`;

    const winctl = `
      <div class="bd-winctl">
        <button title="Minimize">&#xE921;</button>
        <button title="Maximize">&#xE922;</button>
        <button class="close" title="Close">&#xE8BB;</button>
      </div>`;

    root.innerHTML = `
      <div class="bd-root">
        <section class="bd-window bd-slack">
          <div class="bd-titlebar">
            <div class="bd-title">Slack — leadership-vent</div>
            ${winctl}
          </div>
          <div class="bd-header">leadership-vent</div>
          <div class="bd-messages">
            ${slackBubble(bossName, bossColor, bossInits, '2:14 PM', slackMsgs[0])}
            ${slackBubble(bossName, bossColor, bossInits, '2:14 PM', slackMsgs[1])}
            ${slackBubble(hrName, hrColor, hrInits, '2:15 PM', hrReply)}
            ${slackBubble(bossName, bossColor, bossInits, '2:16 PM', slackMsgs[2])}
            ${slackBubble(bossName, bossColor, bossInits, '2:17 PM', slackMsgs[3])}
            <div class="bd-typing">${escapeHtml(hrName)} is typing…</div>
          </div>
          <div class="bd-input">Message #leadership-vent</div>
        </section>

        <section class="bd-window bd-linkedin">
          <div class="bd-titlebar">
            <div class="bd-title">LinkedIn — Messaging</div>
            ${winctl}
          </div>
          <div class="bd-header">
            <div class="bd-li-logo">in</div>
            <div class="bd-header-info">
              <div class="bd-header-name">${escapeHtml(bossName)}</div>
              <div class="bd-header-sub">Senior Manager · 2nd ·  Active now</div>
            </div>
          </div>
          <div class="bd-li-conversation">
            <div class="bd-li-meta">Today · 2:18 PM</div>
            <div class="bd-li-msg">${escapeHtml(liMsgs[0])}</div>
            <div class="bd-li-msg">${escapeHtml(liMsgs[1])}</div>
            <div class="bd-li-msg me">read.</div>
            <div class="bd-li-msg">${escapeHtml(liMsgs[2])}</div>
          </div>
          <div class="bd-input">Write a message…</div>
        </section>
      </div>
    `;
  },
};
