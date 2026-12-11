// ---------- PWA: Cài ra Màn hình chính trước khi bắt đầu dùng trên điện thoại ----------
const PWA = {
  prompt: null,
  installed: false,
  isStandalone: isStandaloneBoot,
  detect() {
    const ua = navigator.userAgent || '';
    const q = new URLSearchParams(location.search).get('preview');
    if (q === 'ios') return { mobile: true, ios: true, android: false, inApp: false, iosChrome: false, ipad: false };
    if (q === 'ios-chrome') return { mobile: true, ios: true, android: false, inApp: false, iosChrome: true, ipad: false };
    if (q === 'inapp') return { mobile: true, ios: true, android: false, inApp: true, iosChrome: false, ipad: false };
    if (q === 'android') return { mobile: true, ios: false, android: true, inApp: false, iosChrome: false, ipad: false };
    const ipad = /iPad/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
    const ios = /iPhone|iPod/i.test(ua) || ipad;
    const android = /Android/i.test(ua);
    const inApp = /Zalo|FBAN|FBAV|Messenger|Instagram|Line\/|MicroMessenger|Bytedance|TikTok/i.test(ua);
    const iosChrome = ios && /CriOS/i.test(ua);
    return { mobile: ios || android, ios, android, inApp, iosChrome, ipad };
  },
  needsInstall() {
    if (location.search.includes('test')) return false;
    const q = new URLSearchParams(location.search).get('preview');
    if (q && ['ios', 'ios-chrome', 'inapp', 'android'].includes(q)) return true;
    if (location.protocol !== 'https:' || /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\]|192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/i.test(location.hostname)) return false;
    return this.detect().mobile && !this.isStandalone();
  }
};

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  PWA.prompt = e;
  if ($('#insCard')) updateInstallBody();
});
window.addEventListener('appinstalled', () => {
  PWA.prompt = null;
  PWA.installed = true;
  if ($('#insCard')) {
    updateInstallBody();
    spawnGateHearts();
  }
});
window.matchMedia?.('(display-mode: standalone)').addEventListener?.('change', e => {
  if (e.matches && $('#insCard')) {
    stopGateFx();
    $('#insDock')?.remove();
    document.body.classList.remove('ins-pad');
    bootApp();
  }
});

function buildInstallContent() {
  const env = PWA.detect();
  const shareSvg = '<span class="ins-k" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg></span>';
  const plusSvg = '<span class="ins-k" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg></span>';
  const moreHSvg = '<span class="ins-k" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg></span>';
  const pageMenuSvg = '<span class="ins-k" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h11"/></svg></span>';
  const dotsSvg = '<span class="ins-k" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.5" fill="currentColor" stroke="none"/></svg></span>';
  const compassSvg = '<span class="ins-k" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/></svg></span>';
  const dlSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>';
  const copySvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  const checkSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  const appRow = `<div class="ins-app">
    <div class="ins-ico"><img src="img/apple-touch-icon.png" alt="Sổ tay cưới"></div>
    <div class="ins-meta"><b>Sổ tay cưới</b><span>Ứng dụng toàn màn hình · Không thanh trình duyệt</span></div>
  </div>`;

  // Trường hợp 1: Mở trong trình duyệt nhúng (Zalo, Messenger, Facebook, TikTok...)
  if (env.inApp) {
    const br = env.ios ? 'Safari' : 'Chrome';
    return {
      mood: 'think',
      bubble: `Mở link này bằng ${br} trước để thêm sổ cưới ra Màn hình chính nha!`,
      dock: false,
      html: `${appRow}
        <div class="ins-steps">
          <div class="ins-step"><span class="ins-num">1</span><div>Bấm nút <strong>⋯</strong> hoặc biểu tượng ${compassSvg} ở góc màn hình.</div></div>
          <div class="ins-step"><span class="ins-num">2</span><div>Chọn <strong>Mở bằng ${br}</strong> (trình duyệt trong Zalo/Messenger chưa hỗ trợ cài app).</div></div>
          <div class="ins-step"><span class="ins-num">3</span><div>Thêm vào <strong>Màn hình chính</strong> từ ${br} rồi mở biểu tượng <strong>Sổ tay cưới</strong> để nhập mật mã.</div></div>
        </div>
        <button type="button" class="gt-submit ready" id="insCopyBtn">${copySvg}<span>Sao chép link để mở bằng ${br}</span></button>`
    };
  }

  // Trường hợp 2: Android đã bấm cài xong
  if (env.android && PWA.installed) {
    return {
      mood: 'wave',
      bubble: 'Cài xong rồi nè! Giờ thoát trình duyệt và mở biểu tượng Sổ tay cưới ngoài Màn hình chính nha ♥',
      dock: false,
      html: `${appRow}
        <div class="ins-ok">${checkSvg}<span>Đã thêm vào Màn hình chính</span></div>
        <p class="ins-note">Hãy về <b>Màn hình chính</b> và bấm biểu tượng <b>Sổ tay cưới</b> để bắt đầu nhập mật mã và dùng toàn màn hình.</p>`
    };
  }

  // Trường hợp 3: Android có sẵn hộp thoại cài 1 chạm (beforeinstallprompt)
  if (env.android && PWA.prompt) {
    return {
      mood: 'wave',
      bubble: 'Cài sổ cưới vào Màn hình chính trước để mở toàn màn hình mượt như app thật nhé!',
      dock: false,
      html: `${appRow}
        <button type="button" class="gt-submit ready" id="insAndroidBtn">${dlSvg}<span>Cài ứng dụng vào Màn hình chính</span></button>
        <p class="ins-note">Cài xong chỉ cần mở biểu tượng <b>Sổ tay cưới</b> ngoài Màn hình chính để bắt đầu nhập mật mã — miễn phí, làm đúng 1 lần ♥</p>`
    };
  }

  // Trường hợp 4: Android nhưng chưa có sự kiện cài tự động (hoặc máy đã cài sẵn rồi)
  if (env.android) {
    return {
      mood: 'wave',
      bubble: 'Thêm sổ cưới ra Màn hình chính trước khi dùng để có giao diện toàn màn hình đẹp nhất nha!',
      dock: false,
      html: `${appRow}
        <div class="ins-steps">
          <div class="ins-step"><span class="ins-num">1</span><div>Bấm nút ${dotsSvg} ở <strong>góc trên bên phải</strong> trình duyệt.</div></div>
          <div class="ins-step"><span class="ins-num">2</span><div>Chọn <strong>Thêm vào Màn hình chính</strong> → bấm <strong>Cài đặt</strong>.</div></div>
          <div class="ins-step"><span class="ins-num">3</span><div>Về Màn hình chính, mở biểu tượng <strong>Sổ tay cưới</strong> để bắt đầu nhập mật mã.</div></div>
        </div>
        <p class="ins-note">Nếu máy đã cài sẵn rồi, chỉ cần về <b>Màn hình chính</b> và mở biểu tượng <b>Sổ tay cưới</b> là dùng được ngay ♥</p>`
    };
  }

  // Trường hợp 5: iPhone / iPad (Safari mới nhất iOS 26/27 & iOS 18, hoặc Chrome iOS)
  const showDock = !env.iosChrome && !env.ipad;
  const step1 = env.iosChrome
    ? `Chạm biểu tượng <strong>Chia sẻ</strong> ${shareSvg} ở <strong>góc trên bên phải thanh địa chỉ</strong>.`
    : env.ipad
      ? `Chạm biểu tượng <strong>Chia sẻ</strong> ${shareSvg} ở <strong>góc trên bên phải</strong> Safari.`
      : `Chạm nút ${moreHSvg} hoặc ${pageMenuSvg} ở <strong>thanh dưới cùng</strong> → chọn <strong>Chia sẻ</strong> ${shareSvg} <small style="color:#7d6f67">(hoặc chạm thẳng ${shareSvg} nếu đang hiện sẵn)</small>.`;
  return {
    mood: 'wave',
    bubble: 'Thêm sổ cưới ra Màn hình chính trước để dùng toàn màn hình thật đẹp, không bị vướng thanh Safari nha!',
    dock: showDock,
    html: `${appRow}
      <div class="ins-steps">
        <div class="ins-step"><span class="ins-num">1</span><div>${step1}</div></div>
        <div class="ins-step"><span class="ins-num">2</span><div>Cuộn xuống <small style="color:#7d6f67">(hoặc chạm <b>Xem thêm</b>)</small> → chọn <strong>Thêm vào Màn hình chính</strong> ${plusSvg}.</div></div>
        <div class="ins-step"><span class="ins-num">3</span><div>Bật <strong>Mở dưới dạng ứng dụng web</strong> <small style="color:#7d6f67">(nếu có)</small> → chạm <strong>Thêm</strong> ở góc trên phải, rồi mở biểu tượng <strong>Sổ tay cưới</strong> ngoài Màn hình chính.</div></div>
      </div>
      <p class="ins-note">Nếu không thấy mục này, cuộn cuối danh sách → chạm <b>Sửa tác vụ</b> → chọn <b>Thêm vào Màn hình chính</b>. Chỉ làm 1 lần&nbsp;♥</p>`
  };
}

function bindInstallActions() {
  const copyBtn = $('#insCopyBtn');
  if (copyBtn) {
    copyBtn.onclick = () => {
      const br = PWA.detect().ios ? 'Safari' : 'Chrome';
      copyText(location.origin + location.pathname, `Đã sao chép link — dán vào ${br} nhé ♥`, 'Link sổ cưới');
    };
  }
  const androidBtn = $('#insAndroidBtn');
  if (androidBtn) {
    androidBtn.onclick = async () => {
      if (!PWA.prompt) return;
      androidBtn.disabled = true;
      try {
        await PWA.prompt.prompt();
        const choice = await PWA.prompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          PWA.prompt = null;
          PWA.installed = true;
          updateInstallBody();
          spawnGateHearts();
        } else {
          androidBtn.disabled = false;
        }
      } catch (_) {
        androidBtn.disabled = false;
      }
    };
  }
}

function updateInstallBody() {
  const body = $('#insBody');
  if (!body) return;
  const c = buildInstallContent();
  body.innerHTML = c.html;
  setGateMood(c.mood, c.bubble, PWA.installed ? 'ok' : '');
  const oldDock = $('#insDock');
  if (oldDock) oldDock.remove();
  document.body.classList.toggle('ins-pad', !!c.dock);
  if (c.dock) {
    const dock = document.createElement('div');
    dock.className = 'ins-dock';
    dock.id = 'insDock';
    dock.innerHTML = '<span>Chạm nút ⋯ / Chia sẻ ở thanh dưới</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></svg>';
    document.body.appendChild(dock);
  }
  bindInstallActions();
}

function renderInstallGate() {
  document.body.classList.add('gate');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#fcf9f4');
  $('#nav').innerHTML = '';
  const sprigSvg = '<svg viewBox="0 0 160 160" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 10C38 42 58 78 72 138"/><path d="M36 42C56 32 76 34 90 46C72 52 54 52 36 42Z"/><path d="M48 64C28 62 16 74 14 90C30 88 42 78 48 64Z"/><path d="M58 84C78 74 98 78 112 92C92 98 74 96 58 84Z"/><path d="M65 108C46 108 34 120 32 136C48 134 60 122 65 108Z"/><circle cx="98" cy="34" r="3.5"/><circle cx="118" cy="64" r="2.2"/><circle cx="24" cy="112" r="2.4"/></svg>';
  const c = buildInstallContent();

  $('#app').innerHTML = `
  <div class="gt-grain" aria-hidden="true"></div>
  <canvas class="gt-canvas" id="gtCanvas" aria-hidden="true"></canvas>
  <div class="gt-botanical tl" aria-hidden="true">${sprigSvg}</div>
  <div class="gt-botanical br" aria-hidden="true">${sprigSvg}</div>
  <div class="gt-wrap" id="gtWrap">
    <div class="gt-head gt-anim" style="--d:40ms">
      <svg class="gt-emblem" viewBox="0 0 36 22" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <circle cx="13.5" cy="12" r="7.5"/><circle cx="22.5" cy="12" r="7.5"/>
        <path d="M18 2.2 19.6 4.4 18 6.6 16.4 4.4Z" fill="currentColor" stroke="none"/>
      </svg>
      <div class="gt-eyebrow"><i></i>Bước đầu tiên<i></i></div>
      <h1 class="gt-title">Cài ứng dụng <em>Sổ tay cưới</em></h1>
      <p class="gt-sub">Thêm vào Màn hình chính để dùng toàn màn hình như ứng dụng riêng của hai vợ chồng</p>
    </div>

    <div class="gt-card gt-anim" id="insCard" style="--d:150ms">
      <div class="gt-mascot-wrap">
        <button type="button" class="gt-mascot" id="gtMascot" aria-label="Chạm vào hoa hồng">
          <span class="gt-mascot-ring" aria-hidden="true"></span>
          <img src="${IMG('mascot/' + c.mood)}" alt="">
        </button>
      </div>

      <div class="gt-note"><p id="gtBubble">${esc(c.bubble)}</p></div>
      <div class="gt-sep" aria-hidden="true"><i></i><svg viewBox="0 0 12 12" fill="currentColor"><path d="M6 0 7.6 4.4 12 6 7.6 7.6 6 12 4.4 7.6 0 6 4.4 4.4Z"/></svg><i></i></div>

      <div id="insBody">${c.html}</div>
    </div>

    <div class="gt-foot gt-anim" style="--d:260ms">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.5s-7.4-4.7-9.4-8.9C1.1 8.4 3 4.8 6.6 4.5c2-.2 3.8.9 5.4 2.8 1.6-1.9 3.4-3 5.4-2.8 3.6.3 5.5 3.9 4 7.1-2 4.2-9.4 8.9-9.4 8.9Z"/></svg>
      <span>Dành riêng cho hai vợ chồng mình</span>
    </div>
  </div>`;

  startGateFx($('#gtCanvas'));
  const oldDock = $('#insDock');
  if (oldDock) oldDock.remove();
  document.body.classList.toggle('ins-pad', !!c.dock);
  if (c.dock) {
    const dock = document.createElement('div');
    dock.className = 'ins-dock';
    dock.id = 'insDock';
    dock.innerHTML = '<span>Chạm nút ⋯ / Chia sẻ ở thanh dưới</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></svg>';
    document.body.appendChild(dock);
  }
  bindInstallActions();

  const mascot = $('#gtMascot');
  if (mascot) {
    mascot.onclick = () => {
      const r = mascot.getBoundingClientRect();
      GATE.fx?.burst(r.left + r.width / 2, r.top + r.height / 2, 'tap');
      setGateMood('wave', 'Thêm ra Màn hình chính xong là mở được cửa bước vào sổ cưới liền nha ♥', 'ok');
    };
  }
}

function setup(err) {
  $('#insDock')?.remove();
  document.body.classList.remove('ins-pad');
  document.body.classList.add('gate');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#fcf9f4');
  $('#nav').innerHTML = '';

  const questActive = isBrideQuestPending();
  const isWrongKey = err && /sai mã/i.test(err);
  GATE.busy = false;
  GATE.step = 0;
  GATE.hint = 0;
  GATE.pendingKey = '';
  GATE.pendingData = null;
  if (isWrongKey) { localStorage.removeItem('wd_key'); GATE.fails++; }
  else GATE.fails = 0;

  const firstStep = GATE_QUEST_STEPS[0];
  const initMood = err ? 'alert' : 'wave';
  const initBubble = isWrongKey
    ? GATE_FAILS[Math.min(GATE.fails - 1, GATE_FAILS.length - 1)]
    : err
      ? 'Mạng đang hơi chập chờn, vợ thử bấm mở lại chút nha.'
      : firstStep.bubble;

  const eyeSvg = show => show
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const ringsBtnSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9.2" cy="13.2" r="5.3"/><circle cx="14.8" cy="13.2" r="5.3"/><path d="M12.6 6.2 14.8 4l2.2 2.2-2.2 2.2Z"/></svg>';
  const keyHintSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="m10.85 12.15 8.65-8.65"/><path d="m16 7 2 2"/><path d="m18.5 4.5 2 2"/></svg>';
  const sprigSvg = '<svg viewBox="0 0 160 160" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 10C38 42 58 78 72 138"/><path d="M36 42C56 32 76 34 90 46C72 52 54 52 36 42Z"/><path d="M48 64C28 62 16 74 14 90C30 88 42 78 48 64Z"/><path d="M58 84C78 74 98 78 112 92C92 98 74 96 58 84Z"/><path d="M65 108C46 108 34 120 32 136C48 134 60 122 65 108Z"/><circle cx="98" cy="34" r="3.5"/><circle cx="118" cy="64" r="2.2"/><circle cx="24" cy="112" r="2.4"/></svg>';

  const pinBoxes = (start, count, title, show, ph) => `<div class="gt-grp"><div class="gt-grp-lbl">${title}</div><div class="gt-boxes${count === 2 ? ' b2' : ''}">${
    Array.from({ length: count }, (_, i) => `<input class="gt-box" size="1" type="${show ? 'text' : 'password'}" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="${title} số ${i + 1}" data-idx="${start + i}" placeholder="${ph}">`).join('')
  }</div></div>`;

  const buildPinHtml = (step, show) => step.mode === 'date'
    ? `<div class="gt-pin date" id="gtPin">
        ${pinBoxes(0, 2, 'Ngày', show, '·')}
        <div class="gt-slash" data-slash="0" aria-hidden="true">/</div>
        ${pinBoxes(2, 2, 'Tháng', show, '·')}
        <div class="gt-slash" data-slash="1" aria-hidden="true">/</div>
        ${pinBoxes(4, 4, 'Năm', show, '·')}
      </div>`
    : `<div class="gt-pin" id="gtPin">
        ${pinBoxes(0, 4, 'Vợ', show, '·')}
        <div class="gt-heart" id="gtHeart" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <defs><linearGradient id="gtHeartHalf" x1="0" x2="1" y1="0" y2="0"><stop offset="50%" stop-color="#d95b77"/><stop offset="50%" stop-color="transparent"/></linearGradient></defs>
            <path class="h-fill" d="M12 20.5s-7.4-4.7-9.4-8.9C1.1 8.4 3 4.8 6.6 4.5c2-.2 3.8.9 5.4 2.8 1.6-1.9 3.4-3 5.4-2.8 3.6.3 5.5 3.9 4 7.1-2 4.2-9.4 8.9-9.4 8.9Z"/>
          </svg>
        </div>
        ${pinBoxes(4, 4, 'Chồng', show, '·')}
      </div>`;

  const buildStageHtml = (step, show, initErr) => {
    const promptHtml = step.prompt ? `
      <div class="gt-prompt">
        <div class="gt-prompt-tag${step.isFinal ? ' final' : ''}"><i></i><span>${esc(step.promptTag)}</span><i></i></div>
        <p class="gt-prompt-q">${esc(step.prompt)}</p>
      </div>` : '';
    return `${promptHtml}
      <div class="gt-card-top">
        <b${step.isFinal ? ' class="final"' : ''}>${esc(step.title)}</b>
        <button type="button" class="gt-eye${show ? ' on' : ''}" id="gtEye">
          <span class="gt-eye-ic">${eyeSvg(show)}</span>
          <span class="gt-eye-tx">${show ? 'Ẩn số' : 'Hiện số'}</span>
        </button>
      </div>
      <div class="gt-prog" aria-hidden="true"><i id="gtProg"></i></div>
      ${buildPinHtml(step, show)}
      <div class="gt-err" id="gtErr" ${initErr ? '' : 'hidden'}>${initErr ? esc(initErr) : ''}</div>
      <button type="submit" class="gt-submit" id="gtBtn">${ringsBtnSvg}<span>${esc(step.btnLabel)}</span></button>
      <div class="gt-tools">
        <button type="button" class="gt-hint-btn" id="gtHintBtn"></button>
      </div>
      <div class="gt-hint" id="gtHint" hidden></div>`;
  };

  $('#app').innerHTML = `
  <div class="gt-grain" aria-hidden="true"></div>
  <canvas class="gt-canvas" id="gtCanvas" aria-hidden="true"></canvas>
  <div class="gt-botanical tl" aria-hidden="true">${sprigSvg}</div>
  <div class="gt-botanical br" aria-hidden="true">${sprigSvg}</div>
  <div class="gt-wrap" id="gtWrap">
    <div class="gt-head gt-anim" style="--d:40ms">
      <svg class="gt-emblem" viewBox="0 0 36 22" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <circle cx="13.5" cy="12" r="7.5"/><circle cx="22.5" cy="12" r="7.5"/>
        <path d="M18 2.2 19.6 4.4 18 6.6 16.4 4.4Z" fill="currentColor" stroke="none"/>
      </svg>
      <div class="gt-eyebrow"><i></i>Sổ tay cưới<i></i></div>
      <h1 class="gt-title">Hành trình về <em>chung một nhà</em></h1>
      <p class="gt-sub">Nơi lưu giữ từng kế hoạch nhỏ cho ngày trọng đại của tụi mình</p>
    </div>

    <form class="gt-card gt-anim" id="setup" style="--d:150ms" autocomplete="off">
      <div class="gt-mascot-wrap">
        <button type="button" class="gt-mascot" id="gtMascot" aria-label="Chạm vào hoa hồng">
          <span class="gt-mascot-ring" aria-hidden="true"></span>
          <img src="${IMG('mascot/' + initMood)}" alt="">
        </button>
      </div>

      <div class="gt-note"><p id="gtBubble">${esc(initBubble)}</p></div>
      <div class="gt-sep" aria-hidden="true"><i></i><svg viewBox="0 0 12 12" fill="currentColor"><path d="M6 0 7.6 4.4 12 6 7.6 7.6 6 12 4.4 7.6 0 6 4.4 4.4Z"/></svg><i></i></div>

      <div class="gt-stage" id="gtStage"></div>
    </form>

    <div class="gt-foot gt-anim" style="--d:260ms">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.5s-7.4-4.7-9.4-8.9C1.1 8.4 3 4.8 6.6 4.5c2-.2 3.8.9 5.4 2.8 1.6-1.9 3.4-3 5.4-2.8 3.6.3 5.5 3.9 4 7.1-2 4.2-9.4 8.9-9.4 8.9Z"/></svg>
      <span>Dành riêng cho hai vợ chồng mình</span>
    </div>
  </div>`;

  startGateFx($('#gtCanvas'));

  const cardEl = $('#setup'), stageEl = $('#gtStage');
  const wait = ms => new Promise(res => setTimeout(res, ms));
  let submitCurrent = () => {};

  // Ánh sáng lụa nhẹ theo con trỏ trên tấm thiệp
  cardEl.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = cardEl.getBoundingClientRect();
    cardEl.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    cardEl.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    cardEl.style.setProperty('--sh', '1');
  });
  cardEl.addEventListener('pointerleave', () => cardEl.style.setProperty('--sh', '0'));

  $('#gtMascot').onclick = e => {
    if (GATE.busy) return;
    const taps = GATE_QUEST_STEPS[GATE.step]?.taps || GATE_TAPS;
    const msg = taps[GATE.tap++ % taps.length];
    setGateMood(GATE.tap % 2 ? 'wave' : 'idle', msg);
    const r = e.currentTarget.getBoundingClientRect();
    GATE.fx?.burst(r.left + r.width / 2, r.top + r.height / 2, 'tap');
  };

  const buzz = pat => { if (navigator.vibrate) try { navigator.vibrate(pat); } catch {} };

  const fireCardBurst = mode => {
    const r = cardEl.getBoundingClientRect();
    GATE.fx?.burst(r.left + r.width / 2, r.top + r.height * 0.42, mode);
  };

  // Step 1: Hiệu ứng sóng vàng hồng qua 8 ô số + thiệp chúc mừng kỷ niệm giữa các bước
  async function playStepSuccess(boxes, step, isGrand) {
    boxes.forEach((b, i) => {
      b.style.setProperty('--wd', `${i * 42}ms`);
      b.classList.add('win');
    });
    cardEl.classList.add('ok-glow');
    setGateMood('wave', step.winBubble);
    fireCardBurst(isGrand ? 'unlock' : 'step');
    buzz(isGrand ? [15, 28, 15, 28, 45] : [15, 30, 22]);
    if (isGrand) {
      spawnGateHearts();
      setTimeout(() => fireCardBurst('unlock'), 260);
    }
    await wait(660);

    stageEl.classList.add('leaving');
    await wait(300);
    stageEl.classList.remove('leaving', 'entering');
    stageEl.innerHTML = `
      <div class="gt-reveal" style="--rd:${step.reveal.delay}ms">
        <div class="gt-rev-ic${step.reveal.tone ? ' ' + step.reveal.tone : ''}"><img src="${IMG(step.reveal.img)}" alt=""></div>
        <div class="gt-rev-k">${esc(step.reveal.kicker)}</div>
        <div class="gt-rev-title${step.reveal.isDate ? ' date' : ''}">${esc(step.reveal.title)}</div>
        <div class="gt-rev-rule" aria-hidden="true"><i></i><span>✦</span><i></i></div>
        <p class="gt-rev-msg">${esc(step.reveal.msg)}</p>
        <div class="gt-rev-bar" aria-hidden="true"><i></i></div>
        <p class="gt-rev-cap">${esc(step.reveal.next)}</p>
      </div>`;
    if (isGrand) spawnGateHearts();
    await wait(step.reveal.delay);
  }

  async function enterApp(key, data) {
    localStorage.wd_key = key;
    if (questActive) localStorage.setItem(BRIDE_QUEST_KEY, '1');
    $('#gtWrap')?.classList.add('out');
    await wait(340);
    D = normD(data); persist(); render();
    toast('Chào mừng vợ yêu ♥');
  }

  // Step 2: Dựng từng vòng thử thách mật mã và gắn tương tác mượt mà
  function mountStage(stepIdx, { animate = false, initErr = '' } = {}) {
    const step = GATE_QUEST_STEPS[stepIdx];
    GATE.step = stepIdx;
    GATE.hint = 0;
    GATE.fails = stepIdx === 0 && isWrongKey ? GATE.fails : 0;
    GATE.show = Boolean(step.defaultShow);
    cardEl.classList.remove('ok-glow');

    stageEl.classList.remove('leaving', 'entering');
    stageEl.innerHTML = buildStageHtml(step, GATE.show, initErr);
    if (animate) {
      void stageEl.offsetWidth;
      stageEl.classList.add('entering');
      setGateMood(step.isFinal ? 'wave' : 'think', step.bubble);
    }

    const boxes = [...stageEl.querySelectorAll('.gt-box')];
    const pinEl = $('#gtPin'), heartEl = $('#gtHeart'), progEl = $('#gtProg'), errEl = $('#gtErr'), btnEl = $('#gtBtn'), hintBtn = $('#gtHintBtn'), hintEl = $('#gtHint');
    const slashes = [...stageEl.querySelectorAll('.gt-slash')];
    const getCode = () => boxes.map(b => b.value).join('');
    let prevLen = 0;

    const pulseCenter = () => {
      if (heartEl) {
        heartEl.classList.remove('pulse');
        void heartEl.offsetWidth;
        heartEl.classList.add('pulse');
        const r = heartEl.getBoundingClientRect();
        GATE.fx?.burst(r.left + r.width / 2, r.top + r.height / 2, 'tap');
      } else {
        const r = pinEl.getBoundingClientRect();
        GATE.fx?.burst(r.left + r.width / 2, r.top + r.height / 2, 'tap');
      }
    };

    const syncPinUI = () => {
      boxes.forEach(b => b.classList.toggle('fill', !!b.value));
      const n = getCode().length;
      if (progEl) progEl.style.width = (n / 8 * 100) + '%';
      if (heartEl) {
        heartEl.classList.toggle('half', n >= 4 && n < 8);
        heartEl.classList.toggle('full', n === 8);
      }
      if (slashes.length) {
        slashes[0]?.classList.toggle('lit', n >= 2);
        slashes[1]?.classList.toggle('lit', n >= 4);
      }
      btnEl.classList.toggle('ready', n === 8);
      if ((prevLen < 4 && n >= 4) || (prevLen < 8 && n === 8)) pulseCenter();
      prevLen = n;
      pinEl.classList.remove('err');
    };

    boxes.forEach((box, idx) => {
      box.addEventListener('focus', () => box.select());
      box.addEventListener('input', () => {
        const digits = box.value.replace(/\D/g, '');
        if (!digits) { box.value = ''; syncPinUI(); return; }
        let next = Math.min(idx + 1, boxes.length - 1);
        if (digits.length >= 3) {
          for (let k = 0; k < digits.length && idx + k < boxes.length; k++) boxes[idx + k].value = digits[k];
          next = Math.min(idx + digits.length, boxes.length - 1);
        } else {
          // Nếu ô đã có số cũ và vợ gõ đè số mới trên mobile, lấy chữ số mới nhất
          box.value = digits.slice(-1);
        }
        syncPinUI();
        errEl.hidden = true;
        const code = getCode();
        if (step.mode === 'couple') {
          if (code.length === 4 && idx < 4) setGateMood('think', 'Xong phần của vợ rồi — tới phần của chồng nha.');
          else if (code.length < 8) setGateMood('think', 'Đang kiểm tra trí nhớ của vợ yêu nè…');
        } else {
          if (code.length === 4 && idx < 4) setGateMood('think', 'Xong ngày tháng rồi — thêm 4 số năm nữa nha vợ.');
          else if (code.length < 8) setGateMood('think', step.isFinal ? 'Sắp mở được sổ cưới rồi đó vợ yêu…' : 'Cố lên vợ ơi, nhớ lại kỷ niệm ngày đó nè…');
        }
        if (code.length === 8) { box.blur(); setTimeout(() => verifyStep(code), 180); }
        else boxes[next]?.focus();
      });
      box.addEventListener('keydown', e => {
        if (e.key === 'Backspace' && !box.value && idx > 0) {
          boxes[idx - 1].value = '';
          syncPinUI();
          boxes[idx - 1].focus();
        } else if (e.key === 'ArrowLeft' && idx > 0) { e.preventDefault(); boxes[idx - 1].focus(); }
        else if (e.key === 'ArrowRight' && idx < boxes.length - 1) { e.preventDefault(); boxes[idx + 1].focus(); }
      });
      box.addEventListener('paste', e => {
        const text = (e.clipboardData?.getData('text') || '').replace(/\D/g, '');
        if (!text) return;
        e.preventDefault();
        for (let k = 0; k < boxes.length; k++) boxes[k].value = text[k] || '';
        syncPinUI();
        const code = getCode();
        if (code.length === 8) setTimeout(() => verifyStep(code), 180);
        else boxes[Math.min(code.length, boxes.length - 1)]?.focus();
      });
    });

    const eyeBtn = $('#gtEye');
    eyeBtn.onclick = () => {
      GATE.show = !GATE.show;
      boxes.forEach(b => b.type = GATE.show ? 'text' : 'password');
      eyeBtn.classList.toggle('on', GATE.show);
      eyeBtn.querySelector('.gt-eye-ic').innerHTML = eyeSvg(GATE.show);
      eyeBtn.querySelector('.gt-eye-tx').textContent = GATE.show ? 'Ẩn số' : 'Hiện số';
    };

    const updateHintBtn = () => {
      const label = GATE.hint === 0
        ? (step.mode === 'date' ? 'Cần chồng gợi ý chút không vợ?' : 'Quên mật mã rồi hả vợ?')
        : GATE.hint < step.hints.length
          ? 'Gợi ý thêm chút nữa đi chồng'
          : 'Đọc lại gợi ý cuối nè';
      hintBtn.innerHTML = `${keyHintSvg}<span>${label}</span>`;
    };
    updateHintBtn();
    hintBtn.onclick = () => {
      GATE.hint = GATE.hint < step.hints.length ? GATE.hint + 1 : 1;
      hintEl.innerHTML = step.hints[GATE.hint - 1];
      hintEl.hidden = false;
      hintEl.style.animation = 'none'; void hintEl.offsetWidth; hintEl.style.animation = '';
      updateHintBtn();
      setGateMood(GATE.hint === 2 ? 'idle' : 'think', GATE.hint === 2 ? 'Gợi ý rõ vậy rồi, vợ nhớ ra ngay mà đúng không?' : 'Chồng mở gợi ý nhỏ cho vợ yêu rồi nè.');
    };

    const handleWrongCode = () => {
      GATE.fails++;
      boxes.forEach(b => b.value = '');
      syncPinUI();
      pinEl.classList.remove('err'); void pinEl.offsetWidth; pinEl.classList.add('err');
      const msg = step.fails[Math.min(GATE.fails - 1, step.fails.length - 1)];
      setGateMood('alert', msg);
      errEl.textContent = step.wrongErr;
      errEl.hidden = false;
      buzz([20, 40, 20]);
      if (GATE.fails >= 2 && GATE.hint === 0) {
        GATE.hint = 1;
        hintEl.innerHTML = step.hints[0];
        hintEl.hidden = false;
        updateHintBtn();
      }
      boxes[0]?.focus();
    };

    // Step 3: Xác thực vòng hiện tại — vòng 1 kiểm tra Apps Script (key chính), 2 vòng sau kiểm tra cục bộ
    async function verifyStep(code) {
      if (GATE.busy) return;
      if (code.length < 8) {
        errEl.textContent = step.shortErr;
        errEl.hidden = false;
        pinEl.classList.remove('err'); void pinEl.offsetWidth; pinEl.classList.add('err');
        setGateMood('alert', 'Còn thiếu vài số nữa đó vợ yêu ơi!');
        (boxes.find(b => !b.value) || boxes[0]).focus();
        return;
      }

      GATE.busy = true;
      errEl.hidden = true;
      boxes.forEach(b => b.disabled = true);
      btnEl.disabled = true;

      if (step.id === 'key') {
        btnEl.innerHTML = '<span class="gt-spin"></span><span>Đang kiểm tra mật mã…</span>';
        setGateMood('think', 'Chờ chút nha, đang kiểm tra mật mã của tụi mình…');
        try {
          const data = await api({ action: 'all' }, code);
          GATE.fails = 0; GATE.hint = 0;
          if (!questActive) {
            setGateMood('wave', 'Đúng chuẩn luôn! Chào mừng vợ yêu vào sổ cưới của tụi mình.');
            btnEl.innerHTML = '<span>Mở khóa thành công</span>';
            boxes.forEach((b, i) => { b.style.setProperty('--wd', `${i * 36}ms`); b.classList.add('win'); });
            cardEl.classList.add('ok-glow');
            fireCardBurst('unlock');
            await wait(860);
            await enterApp(code, data);
            return;
          }
          // Giữ tạm key và dữ liệu trong bộ nhớ, chỉ lưu chính thức sau khi vượt qua đủ 3 lần nhập
          GATE.pendingKey = code;
          GATE.pendingData = data;
          btnEl.innerHTML = '<span>Đúng chuẩn luôn ♥</span>';
          await playStepSuccess(boxes, step, false);
          stageEl.classList.add('leaving');
          await wait(300);
          GATE.busy = false;
          mountStage(1, { animate: true });
        } catch (e) {
          GATE.busy = false;
          boxes.forEach(b => b.disabled = false);
          btnEl.disabled = false;
          btnEl.innerHTML = `${ringsBtnSvg}<span>${esc(step.btnLabel)}</span>`;
          if (/sai mã/i.test(e.message)) {
            handleWrongCode();
          } else {
            setGateMood('sleep', 'Mạng đang hơi chập chờn, vợ bấm thử lại chút nha.');
            errEl.textContent = 'Không kết nối được: ' + e.message;
            errEl.hidden = false;
          }
        }
        return;
      }

      // Vòng 2 & Vòng cuối: tạo nhịp chờ hồi hộp ~1 giây rồi kiểm tra mã kỷ niệm cục bộ (không lưu vào key)
      btnEl.innerHTML = `<span class="gt-spin"></span><span>${step.isFinal ? 'Đang kiểm tra câu cuối…' : 'Đang kiểm tra đáp án…'}</span>`;
      setGateMood('think', step.isFinal ? 'Hồi hộp quá, để chồng kiểm tra đáp án câu cuối nha…' : 'Hồi hộp quá, để chồng xem vợ nhớ chuẩn không nha…');
      await wait(1000);

      if (_hk(code) !== step.hash) {
        GATE.busy = false;
        boxes.forEach(b => b.disabled = false);
        btnEl.disabled = false;
        btnEl.innerHTML = `${ringsBtnSvg}<span>${esc(step.btnLabel)}</span>`;
        handleWrongCode();
        return;
      }

      GATE.fails = 0; GATE.hint = 0;
      const isLast = stepIdx === GATE_QUEST_STEPS.length - 1;
      btnEl.innerHTML = isLast ? '<span>Mở sổ cưới thành công ♥</span>' : '<span>Đúng chuẩn luôn ♥</span>';
      await playStepSuccess(boxes, step, isLast);

      if (!isLast) {
        stageEl.classList.add('leaving');
        await wait(300);
        GATE.busy = false;
        mountStage(stepIdx + 1, { animate: true });
      } else {
        await enterApp(GATE.pendingKey, GATE.pendingData);
      }
    }

    submitCurrent = () => verifyStep(getCode());
    if (!initErr) setTimeout(() => boxes[0]?.focus(), animate ? 260 : 220);
  }

  cardEl.onsubmit = e => { e.preventDefault(); submitCurrent(); };
  mountStage(0, {
    animate: false,
    initErr: err ? (isWrongKey ? 'Mật mã chưa khớp rồi vợ ơi, thử lại hoặc xem gợi ý bên dưới nhé.' : err) : '',
  });
}

