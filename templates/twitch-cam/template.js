import { escapeHtml, randomFrom, randomInt, formatBoss, firstName } from '../../assets/js/utils.js';

const CHAT_LINES = [
  (n, b) => `omg so THAT'S what you guys actually do all day`,
  (n) => `LMAO ${n} just minimized slack`,
  () => `wait is this the real deal? like for real?`,
  (n, b) => `${b} is gonna be SO mad lol`,
  () => `Kappa Kappa Kappa`,
  () => `i've been here since the start. so worth it.`,
  (n) => `${n} doesn't even know we're watching does he`,
  () => `mods? MODS? this can't be allowed`,
  (n, b) => `the look on ${b}'s face when they find out 💀`,
  () => `chat we are ALL witnesses`,
  (n) => `${n} clicked through 3 personal emails already PauseChamp`,
  () => `thanks for the prime sub @${'screenleaks'}`,
  () => `47k people watching and counting`,
  (n) => `bro just ALT-TABBED to a job site i'm DYING`,
  () => `someone clip that immediately`,
  (n, b) => `${b} probably already screenshotted this`,
  () => `this is better than reality tv ngl`,
  () => `LITERALLY behind the scenes. love this for us.`,
  (n) => `${n} hasn't moved in 2 minutes. is he okay`,
  () => `oh look, an unread email from HR. open it open it open it`,
];

const CHAT_USERS = [
  ['xX_corporate_spy_Xx', '#ff7f50'],
  ['ScreenSnitch99', '#9146ff'],
  ['compliance_chad', '#1e90ff'],
  ['HR_lurker', '#ff69b4'],
  ['monday_morning_doom', '#ffd700'],
  ['kappapride_42', '#00ced1'],
  ['just_a_dev_2014', '#7cfc00'],
  ['theboss_alt', '#dc143c'],
  ['anon_intern', '#ba55d3'],
  ['stream_sniper_pro', '#ff8c00'],
  ['SmoothBrain', '#48d1cc'],
  ['xQcViewer', '#ffa500'],
  ['lock_your_pc_bro', '#32cd32'],
];

function pickChatMsg(name, boss) {
  return randomFrom(CHAT_LINES)(name, boss);
}

export default {
  id: 'twitch-cam',
  name: 'Live Twitch Stream',
  description: 'Webcam goes "live" to thousands of strangers.',
  supportsTone: false,

  render({ name, boss }, root) {
    const bossName = formatBoss(boss);
    const channel = `${(firstName(name) || 'unlocked').toLowerCase()}_unlocked`;
    const stop = { cancelled: false };
    let stream = null;
    const intervals = [];
    const startedAt = Date.now() - randomInt(8 * 60, 47 * 60) * 1000;
    let viewers = randomInt(1200, 4800);

    root.innerHTML = `
      <div class="tw-root">
        <aside class="tw-sidebar">
          <div class="tw-logo">T</div>
          <div class="tw-mini"></div>
          <div class="tw-mini" style="background:linear-gradient(135deg,#ec4899,#f59e0b)"></div>
          <div class="tw-mini" style="background:linear-gradient(135deg,#10b981,#3b82f6)"></div>
          <div class="tw-mini" style="background:linear-gradient(135deg,#f43f5e,#8b5cf6)"></div>
        </aside>

        <main class="tw-main">
          <div class="tw-video" id="tw-video">
            <div class="tw-novideo" id="tw-novideo">
              <div>
                <h2>📷 Requesting webcam…</h2>
                <p>Click <strong>Allow</strong> to start the stream. Don't worry, ${escapeHtml(name)} — only ${viewers.toLocaleString()} people are watching.</p>
              </div>
            </div>
            <div class="tw-live-badge"><span class="tw-live-dot"></span>LIVE</div>
            <div class="tw-viewers" id="tw-viewers">${viewers.toLocaleString()}</div>
            <div class="tw-streamtime" id="tw-time">00:00:00</div>
          </div>
          <div class="tw-info">
            <div class="tw-streamer-avatar">${escapeHtml((firstName(name)[0] || '?').toUpperCase())}</div>
            <div class="tw-info-text">
              <div class="tw-streamer-name">${escapeHtml(channel)}</div>
              <div class="tw-stream-title">${escapeHtml(`Didn't lock my screen yo — watch ${name} work in real time`)}</div>
              <div class="tw-stream-cat">Just Chatting</div>
              <div class="tw-stream-tags">
                <span class="tw-tag">English</span>
                <span class="tw-tag">Unlocked</span>
                <span class="tw-tag">IRL</span>
                <span class="tw-tag">Office</span>
                <span class="tw-tag">Drama</span>
              </div>
            </div>
            <button class="tw-follow">Follow</button>
          </div>
        </main>

        <aside class="tw-chat">
          <div class="tw-chat-header">Stream Chat</div>
          <div class="tw-chat-messages" id="tw-chat"></div>
          <div class="tw-chat-input"><div class="box">Send a message</div></div>
        </aside>
      </div>
    `;

    const videoBox = root.querySelector('#tw-video');
    const noVideo = root.querySelector('#tw-novideo');
    const chatEl = root.querySelector('#tw-chat');
    const viewersEl = root.querySelector('#tw-viewers');
    const timeEl = root.querySelector('#tw-time');

    // Try webcam.
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        if (stop.cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        const video = document.createElement('video');
        video.autoplay = true;
        video.muted = true;
        video.playsInline = true;
        video.srcObject = stream;
        noVideo.replaceWith(video);
      } catch (err) {
        noVideo.innerHTML = `
          <div>
            <h2>🔴 Stream tech issues</h2>
            <p>The viewers couldn't see the camera after all… but they did see the first ${randomInt(30, 90)} seconds. ${escapeHtml(bossName)} has been asking around about you, ${escapeHtml(name)}.</p>
          </div>`;
      }
    })();

    // Stream clock.
    intervals.push(setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      const h = String(Math.floor(elapsed / 3600)).padStart(2, '0');
      const m = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
      const s = String(elapsed % 60).padStart(2, '0');
      timeEl.textContent = `${h}:${m}:${s}`;
    }, 1000));

    // Viewer count drift.
    intervals.push(setInterval(() => {
      viewers += randomInt(-12, 38);
      if (viewers < 800) viewers = 800;
      viewersEl.textContent = viewers.toLocaleString();
    }, 1500));

    // Chat firehose.
    const addChat = () => {
      const [user, color] = randomFrom(CHAT_USERS);
      const msg = pickChatMsg(name, bossName);
      const isMod = Math.random() < 0.08;
      const div = document.createElement('div');
      div.className = 'tw-chat-msg';
      div.innerHTML = `<span class="tw-chat-user ${isMod ? 'tw-chat-mod' : ''}" style="color:${color}">${escapeHtml(user)}</span>: ${escapeHtml(msg)}`;
      chatEl.appendChild(div);
      while (chatEl.childElementCount > 28) chatEl.removeChild(chatEl.firstChild);
    };
    for (let i = 0; i < 10; i++) addChat();
    intervals.push(setInterval(addChat, randomInt(700, 1400)));
    intervals.push(setInterval(addChat, randomInt(800, 1600)));

    return () => {
      stop.cancelled = true;
      intervals.forEach(clearInterval);
      if (stream) stream.getTracks().forEach((t) => t.stop());
    };
  },
};
