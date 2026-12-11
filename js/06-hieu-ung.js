// ---------- Hiệu ứng tương tác, âm thanh dịu, rung nhẹ & không khí sống động ----------
const FX = {
  audio: null,
  heroRaf: 0,
  heroResize: null,
  palRaf: 0,
  palBase: null,
  lastView: '',
  countDone: new Set(),
  justDoneId: '',
  justCycleKey: '',
  justVoteKey: '',
  justOpenGrp: '',
};
const prefersReduced = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
const isSfxOn = () => localStorage.wd_sfx !== '0';
function setSfxOn(on) { localStorage.wd_sfx = on ? '1' : '0'; }
function haptic(pattern = 10) {
  if (navigator.vibrate) try { navigator.vibrate(pattern); } catch {}
}
function getAudioCtx() {
  if (!isSfxOn()) return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!FX.audio) { try { FX.audio = new AC(); } catch { return null; } }
  if (FX.audio.state === 'suspended') FX.audio.resume().catch(() => {});
  return FX.audio;
}
function playSfx(kind = 'tick') {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const tone = (freq, dur, vol = 0.045, type = 'sine', delay = 0, endFreq = null) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, now + delay);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, now + delay + dur);
    g.gain.setValueAtTime(0.0001, now + delay);
    g.gain.exponentialRampToValueAtTime(vol, now + delay + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(now + delay); o.stop(now + delay + dur + 0.02);
  };
  if (kind === 'tick') {
    tone(520, 0.11, 0.042, 'sine', 0, 840);
    tone(1040, 0.09, 0.02, 'triangle', 0.035);
  } else if (kind === 'heart') {
    tone(587.3, 0.14, 0.04, 'sine', 0);
    tone(880, 0.22, 0.045, 'sine', 0.075);
  } else if (kind === 'chime') {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.34, 0.038 - i * 0.004, 'sine', i * 0.065));
  } else if (kind === 'paper') {
    const len = Math.floor(ctx.sampleRate * 0.12);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const flt = ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = 1800; flt.Q.value = 1.4;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.045, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    src.connect(flt); flt.connect(g); g.connect(ctx.destination);
    src.start(now);
  } else if (kind === 'tap') {
    tone(660, 0.07, 0.026, 'sine', 0, 740);
  }
}
function pointFromEvt(e, el) {
  if (e && typeof e.clientX === 'number' && (e.clientX || e.clientY)) return { x: e.clientX, y: e.clientY };
  const r = el?.getBoundingClientRect?.();
  if (r && (r.width || r.height)) return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  return { x: window.innerWidth / 2, y: window.innerHeight * 0.45 };
}
function spawnSparkBurst(x, y, mode = 'heart') {
  if (prefersReduced()) return;
  const host = document.createElement('div');
  host.className = 'tap-fx';
  const presets = {
    check: { chars: ['✦', '♥', '•', '✧'], colors: ['#2f7d4e', '#4da36d', '#d4aa75', '#be2646'], n: 9, dist: [28, 62] },
    heart: { chars: ['♥', '♥', '✦', '♡'], colors: ['#be2646', '#e04f70', '#efb4c3', '#d4aa75'], n: 10, dist: [30, 70] },
    gold: { chars: ['✦', '✧', '♥', '•'], colors: ['#c99c63', '#e5c185', '#be2646', '#f4d6a4'], n: 11, dist: [32, 74] },
    mascot: { chars: ['♥', '✦', '♥', '❀'], colors: ['#fff4f6', '#ffd2dc', '#fbe1b6', '#ff8fa8'], n: 12, dist: [38, 86] },
  };
  const cfgP = presets[mode] || presets.heart;
  for (let i = 0; i < cfgP.n; i++) {
    const p = document.createElement('span');
    p.className = 'tap-p';
    const ang = (Math.PI * 2 * i) / cfgP.n + (Math.random() - 0.5) * 0.45;
    const d = cfgP.dist[0] + Math.random() * (cfgP.dist[1] - cfgP.dist[0]);
    p.textContent = cfgP.chars[i % cfgP.chars.length];
    p.style.color = cfgP.colors[i % cfgP.colors.length];
    p.style.fontSize = (10 + Math.random() * 6).toFixed(1) + 'px';
    p.style.setProperty('--x', Math.round(x) + 'px');
    p.style.setProperty('--y', Math.round(y) + 'px');
    p.style.setProperty('--dx', Math.round(Math.cos(ang) * d) + 'px');
    p.style.setProperty('--dy', Math.round(Math.sin(ang) * d - 20) + 'px');
    p.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 160) + 'deg');
    p.style.setProperty('--dur', (0.56 + Math.random() * 0.24).toFixed(2) + 's');
    host.appendChild(p);
  }
  document.body.appendChild(host);
  setTimeout(() => host.remove(), 860);
}
function stopHeroAmbient() {
  if (FX.heroRaf) { cancelAnimationFrame(FX.heroRaf); FX.heroRaf = 0; }
  if (FX.heroResize) { window.removeEventListener('resize', FX.heroResize); FX.heroResize = null; }
}
function startHeroAmbient(cv, festive = false) {
  stopHeroAmbient();
  if (!cv || prefersReduced()) return;
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  let w = 0, h = 0, dpr = 1;
  const resize = () => {
    const r = cv.parentElement?.getBoundingClientRect();
    if (!r || !r.width || !r.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  FX.heroResize = resize;
  window.addEventListener('resize', resize);
  const motes = Array.from({ length: 14 }, () => ({
    x: Math.random() * (w || 340), y: Math.random() * (h || 240),
    r: 0.9 + Math.random() * 1.6, vy: -0.12 - Math.random() * 0.2,
    ph: Math.random() * Math.PI * 2, sp: 0.02 + Math.random() * 0.02,
  }));
  const petals = festive ? Array.from({ length: 9 }, () => ({
    x: Math.random() * (w || 340), y: Math.random() * (h || 240),
    s: 4.5 + Math.random() * 4, vy: 0.24 + Math.random() * 0.32,
    ph: Math.random() * Math.PI * 2, sp: 0.015 + Math.random() * 0.015,
    rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 0.02,
  })) : [];
  let last = 0;
  const tick = ts => {
    FX.heroRaf = requestAnimationFrame(tick);
    if (ts - last < 33 || !w || !h) return;
    last = ts;
    ctx.clearRect(0, 0, w, h);
    for (const m of motes) {
      m.y += m.vy; m.ph += m.sp;
      if (m.y < -6) { m.y = h + 6; m.x = Math.random() * w; }
      const a = 0.14 + (Math.sin(m.ph) * 0.5 + 0.5) * 0.36;
      ctx.fillStyle = `rgba(255,238,205,${a.toFixed(2)})`;
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
    }
    for (const p of petals) {
      p.y += p.vy; p.ph += p.sp; p.x += Math.sin(p.ph) * 0.35; p.rot += p.vr;
      if (p.y > h + 14) { p.y = -12; p.x = Math.random() * w; }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = 'rgba(255,228,234,0.34)';
      ctx.beginPath();
      ctx.moveTo(0, -p.s); ctx.bezierCurveTo(p.s * 0.85, -p.s * 0.5, p.s * 0.8, p.s * 0.5, 0, p.s);
      ctx.bezierCurveTo(-p.s * 0.8, p.s * 0.5, -p.s * 0.85, -p.s * 0.5, 0, -p.s);
      ctx.fill(); ctx.restore();
    }
  };
  FX.heroRaf = requestAnimationFrame(tick);
}
function stopPalCandleFx() {
  if (FX.palRaf) { cancelAnimationFrame(FX.palRaf); FX.palRaf = 0; }
}
function startPalCandleFx(cv, scene) {
  stopPalCandleFx();
  if (!cv || prefersReduced() || !cv._fx) return;
  const base = document.createElement('canvas');
  base.width = cv.width; base.height = cv.height;
  base.getContext('2d').drawImage(cv, 0, 0);
  FX.palBase = base;
  FX.palBursts = FX.palBursts || [];
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  const { flames = [], lights = [], shimmers = [], incense = [], petals = false } = cv._fx;
  const pal = getPalDraft();
  const c0 = pal.colors[0]?.hex || '#FAF7F2';
  const c1 = pal.colors[1]?.hex || '#BE2646';
  const c2 = pal.colors[2]?.hex || '#B89364';
  const pCols = [mixHex(c1, '#FFF5F7', 0.25), mixHex(c2, '#FFF5CC', 0.35), '#FFF9EB', c0];
  // Hạt bokeh ánh vàng & cánh hoa bay nhẹ nhàng tự nhiên
  const motes = petals ? Array.from({ length: 18 }, (_, i) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.42) * 0.55,
    vy: i % 3 === 0 ? -0.32 - Math.random() * 0.35 : 0.28 + Math.random() * 0.52,
    s: 3 + Math.random() * 5,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.055,
    ph: Math.random() * Math.PI * 2,
    col: pCols[i % pCols.length],
    kind: i % 2 === 0 ? 'bokeh' : 'petal',
  })) : [];
  let last = 0;
  const tick = ts => {
    if (!document.body.contains(cv)) { stopPalCandleFx(); return; }
    FX.palRaf = requestAnimationFrame(tick);
    if (ts - last < 36) return;
    last = ts;
    const t = ts * 0.0028;
    ctx.drawImage(base, 0, 0);

    // 1. Ánh nến chập chờn ấm áp
    flames.forEach(([fx, fy, sc], i) => {
      const flk = 0.86 + Math.sin(t * 2.9 + i * 1.9) * 0.1 + Math.cos(t * 4.7 + i * 3.1) * 0.06;
      const sway = Math.sin(t * 2.2 + i * 2.3) * 1.6 * sc;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(fx + sway, fy - 4 * sc, 2, fx + sway, fy - 4 * sc, 64 * sc * flk);
      g.addColorStop(0, `rgba(255,236,174,${(0.32 * flk).toFixed(2)})`);
      g.addColorStop(0.5, `rgba(255,188,92,${(0.13 * flk).toFixed(2)})`);
      g.addColorStop(1, 'rgba(255,176,72,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(fx + sway, fy - 4 * sc, 64 * sc * flk, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });

    // 2. Đèn pha lê / đèn lồng / dây đèn lấp lánh ngôi sao 4 cánh
    lights.forEach(([lx, ly, rad], i) => {
      const tw = 0.45 + 0.55 * Math.sin(t * 1.8 + i * 1.35);
      const r = (rad || 22) * (0.85 + tw * 0.45);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(lx, ly, 1, lx, ly, r);
      g.addColorStop(0, `rgba(255,250,220,${(0.32 * tw).toFixed(2)})`);
      g.addColorStop(1, 'rgba(255,212,132,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(lx, ly, r, 0, Math.PI * 2); ctx.fill();
      if (tw > 0.78) drawSpark(ctx, lx, ly, 5 + (tw - 0.78) * 32, 'rgba(255,252,232,0.85)');
      ctx.restore();
    });

    // 3. Khói nhang trầm / hơi trà ấm bay uốn lượn nhẹ nhàng
    incense.forEach(([ix, iy], idx) => {
      ctx.save();
      for (let w = 0; w < 3; w++) {
        const prog = ((t * 0.24 + w * 0.33 + idx * 0.17) % 1);
        const sy = iy - prog * 78;
        const sx = ix + Math.sin(prog * 5.2 + idx + w * 2) * (8 + prog * 12);
        const alpha = Math.sin(prog * Math.PI) * 0.22;
        const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, 14 + prog * 18);
        sg.addColorStop(0, `rgba(255,250,240,${alpha.toFixed(3)})`);
        sg.addColorStop(1, 'rgba(255,250,240,0)');
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, 14 + prog * 18, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    });

    // 4. Ánh kim ép vàng quét lướt định kỳ qua chữ 囍 / khung vòm / nhẫn cưới
    shimmers.forEach(([x1, y1, x2, y2], si) => {
      const cycle = ((t * 0.32 + si * 0.45) % 2.4);
      if (cycle > 1) return;
      const px = x1 + (x2 - x1) * cycle, py = y1 + (y2 - y1) * cycle;
      const a = Math.sin(cycle * Math.PI);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      drawSpark(ctx, px, py, 10 + a * 12, `rgba(255,248,214,${(0.65 * a).toFixed(2)})`);
      ctx.restore();
    });

    // 5. Hạt bokeh, cánh hoa & kim tuyến bay theo chế độ ánh sáng
    for (const m of motes) {
      m.x += m.vx + Math.sin(t + m.ph) * 0.35;
      m.y += m.vy;
      m.rot += m.vr;
      if (m.y > H + 18) { m.y = -14; m.x = Math.random() * W; }
      if (m.y < -18) { m.y = H + 14; m.x = Math.random() * W; }
      if (m.x < -18) m.x = W + 14;
      if (m.x > W + 18) m.x = -14;
      ctx.save();
      ctx.translate(m.x, m.y);
      if (m.kind === 'bokeh') {
        const al = 0.16 + 0.16 * Math.sin(t * 1.4 + m.ph);
        ctx.globalCompositeOperation = 'lighter';
        const bg = ctx.createRadialGradient(0, 0, 1, 0, 0, m.s * 2.2);
        bg.addColorStop(0, `rgba(255,242,196,${al.toFixed(2)})`);
        bg.addColorStop(1, 'rgba(255,220,140,0)');
        ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, 0, m.s * 2.2, 0, Math.PI * 2); ctx.fill();
      } else if (m.kind === 'star') {
        const al = 0.4 + 0.5 * Math.sin(t * 3 + m.ph);
        ctx.globalCompositeOperation = 'lighter';
        drawSpark(ctx, 0, 0, m.s * 1.15, rgbaHex(m.col, al));
      } else if (m.kind === 'confetti') {
        ctx.rotate(m.rot);
        ctx.fillStyle = rgbaHex(m.col, 0.78);
        ctx.fillRect(-m.s * 0.65, -m.s * 0.35, m.s * 1.3, m.s * 0.7);
      } else {
        ctx.rotate(m.rot);
        ctx.fillStyle = rgbaHex(m.col, 0.44);
        ctx.beginPath();
        ctx.moveTo(0, -m.s); ctx.bezierCurveTo(m.s * 0.85, -m.s * 0.45, m.s * 0.8, m.s * 0.45, 0, m.s);
        ctx.bezierCurveTo(-m.s * 0.8, m.s * 0.45, -m.s * 0.85, -m.s * 0.45, 0, -m.s);
        ctx.fill();
      }
      ctx.restore();
    }

    // 6. Bung hoa & kim tuyến tương tác nhẹ nhàng ngay vị trí vừa chạm vào ảnh
    if (FX.palBursts.length) {
      for (let i = FX.palBursts.length - 1; i >= 0; i--) {
        const b = FX.palBursts[i];
        b.x += b.vx; b.y += b.vy; b.vy += 0.11; b.rot += b.vr; b.life -= 0.026;
        if (b.life <= 0) { FX.palBursts.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.min(1, b.life * 1.4);
        ctx.translate(b.x, b.y);
        if (b.kind === 'spark') {
          ctx.globalCompositeOperation = 'lighter';
          drawSpark(ctx, 0, 0, b.r * 1.6, b.col);
        } else if (b.kind === 'heart') {
          drawHeart(ctx, 0, 0, b.r * 1.1, b.col);
        } else {
          ctx.rotate(b.rot);
          ctx.fillStyle = b.col;
          ctx.beginPath(); ctx.ellipse(0, 0, b.r * 1.15, b.r * 0.62, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }
  };
  FX.palRaf = requestAnimationFrame(tick);
}
function runCountUps(viewKey) {
  if (prefersReduced() || FX.countDone.has(viewKey)) return;
  FX.countDone.add(viewKey);
  document.querySelectorAll('#app [data-cu]').forEach(el => {
    const target = Number(el.dataset.cu);
    if (!Number.isFinite(target) || target <= 0) return;
    const suf = el.dataset.cuSuf || '';
    const dur = 480, t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * ease) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function render(listOnly = false) {
  if (!D) return;
  if (document.body.classList.contains('gate')) {
    stopGateFx();
    $('#insDock')?.remove();
    document.body.classList.remove('gate', 'ins-pad');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#fcfaf6');
  }
  if (listOnly && $('#list') && LIST[S.tab]) {
    $('#list').innerHTML = LIST[S.tab]();
    FX.justDoneId = ''; FX.justCycleKey = ''; FX.justVoteKey = ''; FX.justOpenGrp = '';
    return;
  }
  stopHeroAmbient();
  stopPalCandleFx();
  const viewKey = `${S.tab}|${S.csub}|${S.ksub}|${S.lsub}|${S.msub}`;
  const viewChanged = FX.lastView && FX.lastView !== viewKey;
  FX.lastView = viewKey;
  $('#nav').innerHTML = TABS.map(([k, l]) => `<button data-tab="${k}" class="${S.tab === k ? 'on' : ''}">${icon(k)}${l}</button>`).join('');
  $('#hdrHeart')?.classList.toggle('on', S.tab === 'kyniem');
  const hdot = $('#hdrHeartDot');
  if (hdot) hdot.hidden = !(hasUnreadMail() || (typeof hasCoupleAttention === 'function' && hasCoupleAttention()));
  $('#ttl').textContent = S.tab === 'kyniem' ? 'Kỷ niệm & Gu cưới' : (TABS.find(t => t[0] === S.tab)?.[1] || 'Đám cưới');
  const app = $('#app');
  const prevPalQScroll = $('#palQStrip')?.scrollLeft;
  app.innerHTML = { home, viec, chi, khach, lich, kyniem }[S.tab]();
  // Đưa nút .fab ra ngoài #app để animation transform trên #app không làm mất position:fixed
  const fabSlot = $('#fabSlot');
  if (fabSlot) {
    fabSlot.innerHTML = '';
    app.querySelectorAll('.fab').forEach(el => fabSlot.appendChild(el));
  }
  if (viewChanged && !prefersReduced()) {
    app.classList.remove('view-in');
    void app.offsetWidth;
    app.classList.add('view-in');
    const clearViewIn = e => { if (e.target === app && e.animationName === 'viewIn') { app.classList.remove('view-in'); app.removeEventListener('animationend', clearViewIn); } };
    app.addEventListener('animationend', clearViewIn);
  }
  if (S.tab === 'home') {
    const hcv = $('#hdAmbient');
    if (hcv) startHeroAmbient(hcv, hcv.dataset.festive === '1');
  }
  if (S.tab === 'kyniem' && S.msub === 'Bảng màu') {
    const qs = $('#palQStrip');
    if (qs) {
      if (typeof prevPalQScroll === 'number') qs.scrollLeft = prevPalQScroll;
      qs.querySelector('.pal-qchip.on')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: typeof prevPalQScroll === 'number' ? 'smooth' : 'auto' });
    }
    autoGrowPalNote($('[data-pal-note]'));
    const cv = $('#palSceneCv');
    if (cv) {
      const sc = S.palScene || 'stage';
      drawPalSceneCanvas(cv, getPalDraft(), sc, curPalTpl(sc));
      startPalCandleFx(cv, sc);
      document.fonts?.ready.then(() => {
        const c = $('#palSceneCv');
        if (c) { const s2 = S.palScene || 'stage'; drawPalSceneCanvas(c, getPalDraft(), s2, curPalTpl(s2)); startPalCandleFx(c, s2); drawStageThumbs(); }
      });
      bindStageSwipe();
      drawStageThumbs();
    }
  }
  runCountUps(viewKey);
  FX.justDoneId = ''; FX.justCycleKey = ''; FX.justVoteKey = ''; FX.justOpenGrp = '';
}

function weddingMilestone(days) {
  if (days === null) return null;
  if (days === 0) return { special: true, text: 'Hôm nay là ngày cưới! Chúc mừng hai vợ chồng về chung một nhà ♥' };
  if (days < 0) return { special: Math.abs(days) % 100 === 0 || Math.abs(days) === 365, text: `Kỷ niệm ${Math.abs(days)} ngày về chung một nhà ♥` };
  const exact = {
    365: 'Cột mốc tròn 1 năm! Hành trình về chung một nhà bắt đầu ♥',
    300: 'Cột mốc 300 ngày! Từng bước chuẩn bị thật chill nhé vợ chồng mình ♥',
    200: 'Cột mốc 200 ngày! Mọi thứ đang dần thành hình rồi nè ♥',
    150: 'Cột mốc 150 ngày! Chưa đầy 5 tháng nữa thôi ♥',
    100: 'Cột mốc 100 ngày! Đếm ngược hai chữ số sắp tới rồi ♥',
    50: 'Cột mốc 50 ngày! Chặng nước rút thật rạng rỡ nhé cô dâu ♥',
    30: 'Cột mốc 30 ngày! Chỉ còn đúng 1 tháng nữa thôi ♥',
    14: 'Cột mốc 2 tuần cuối! Giữ sức khỏe và thật xinh đẹp nhé vợ ♥',
    7: 'Cột mốc 7 ngày cuối! Tuần lễ hạnh phúc nhất đang tới ♥',
  };
  if (exact[days]) return { special: true, text: exact[days] };
  if (days < 7) return { special: true, text: `Chỉ còn ${days} ngày nữa là rước dâu rồi! Hồi hộp quá ♥` };
  const marks = [365, 300, 200, 100, 50, 30, 14, 7];
  const next = marks.find(m => m < days);
  return { special: false, text: next ? `${days - next} ngày nữa tới mốc ${next} ♥` : 'Hành trình tuyệt đẹp đang chờ hai vợ chồng phía trước ♥' };
}

function home() {
  const ck = D.Checklist, done = ck.filter(r => r.trang_thai === 'Đã xong').length, pct = ck.length ? Math.round(done * 100 / ck.length) : 0;
  const wdDate = parseDate(cfg('ngay_cuoi'));
  const days = wdDate ? Math.ceil((wdDate - new Date().setHours(0, 0, 0, 0)) / 864e5) : null;
  const ms = weddingMilestone(days);
  const m = money(), gt = guests('Nhà trai'), gg = guests('Nhà gái'), now = nowIdx();
  const due = sortByDeadline(ck.filter(r => r.trang_thai !== 'Đã xong' && (isLate(r.deadline) || dl(r.deadline) <= now + 1)));
  const lateN = due.filter(r => isLate(r.deadline)).length;
  const mung = sum(D.SoMung, r => num(r.so_tien));

  // Chi phí: tổng ước tính & tỉ lệ đã thanh toán
  const totalEst = m.vcEst + m.bm || m.dk;
  const payPct = totalEst > 0 ? Math.min(100, Math.round(m.tra * 100 / totalEst)) : 0;
  const budgetPill = m.budget
    ? `<span class="hm-badge ${m.left >= 0 ? 'ok' : 'over'}">${m.left >= 0 ? 'Còn dư ' : 'Vượt '}${tr(Math.abs(m.left))}</span><div class="hm-subnote">Ngân sách 2 VC: ${tr(m.budget)}</div>`
    : `<button type="button" class="hm-badge set" data-act="settings">+ Đặt ngân sách ›</button>`;

  // Vendor & Moodboard: gom tối đa 4 ảnh thực tế (ưu tiên Cả hai mê > Đã chốt > Ưng nhất)
  const vds = D.Vendor, vdFav = vds.filter(r => r.trang_thai === 'Ưng nhất').length, vdBoth = vds.filter(r => voteOf(r.id).both).length, vdOk = vds.filter(r => r.trang_thai === 'Đã chốt').length, vdImgs = sum(vds, r => parseImgs(r.anh).length);
  const vdRank = r => (voteOf(r.id).both ? 4 : 0) + (r.trang_thai === 'Đã chốt' ? 3 : r.trang_thai === 'Ưng nhất' ? 2 : 0);
  const shots = [];
  for (const r of [...vds].sort((a, b) => vdRank(b) - vdRank(a))) {
    const imgs = parseImgs(r.anh), vt = voteOf(r.id);
    const tag = vt.both ? { t: '♥ Cả hai mê', c: 'both' } : r.trang_thai === 'Đã chốt' ? { t: 'Đã chốt', c: 'ok' } : r.trang_thai === 'Ưng nhất' ? { t: 'Ưng nhất', c: '' } : null;
    for (let i = 0; i < imgs.length && shots.length < 4; i++) {
      shots.push({ id: r.id, idx: i, url: imgs[i], name: r.ten || r.hang_muc || 'Mẫu lưu', tag: i === 0 ? tag : null });
    }
    if (shots.length >= 4) break;
  }
  const extraImgs = Math.max(0, vdImgs - shots.length);
  const mbHtml = shots.length
    ? `<div class="hm-mb c${shots.length}">${shots.map((s, i) => `<button type="button" class="hm-shot" data-lb="Vendor|${esc(s.id)}|${s.idx}" aria-label="Xem ảnh ${esc(s.name)}">
        ${imgTag(s.url)}
        ${s.tag ? `<span class="hm-shot-tag ${s.tag.c}">${s.tag.t}</span>` : ''}
        ${i === shots.length - 1 && extraImgs ? `<span class="hm-shot-more">+${extraImgs} ảnh</span>` : ''}
        <span class="hm-shot-cap">${esc(s.name)}</span>
      </button>`).join('')}</div>`
    : `<div class="hm-mb-empty">${icon('img')}<span>Chưa có ảnh mẫu — lưu thêm ảnh váy cưới, hoa, địa điểm để hai vợ chồng cùng thả tim nhé.</span></div>`;

  // Khách mời: tổng khách, tổng mâm & tỉ lệ Nhà trai – Nhà gái
  const totP = gt.people + gg.people, totT = gt.tables + gg.tables, totCards = gt.cards + gg.cards;
  const totRows = gt.rows.length + gg.rows.length, totInv = gt.invited + gg.invited;
  const traiPct = totP > 0 ? Math.max(gt.people ? 8 : 0, Math.min(gg.people ? 92 : 100, Math.round(gt.people * 100 / totP))) : 50;
  const gaiPct = totP > 0 ? 100 - traiPct : 50;
  const sparkSvg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4-6.4-2.1 6.4-2.1Z"/></svg>';
  const envSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
  const giftSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8"/><path d="M2 7h20v5H2z"/><path d="M12 21V7"/><path d="M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7Z"/><path d="M12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7Z"/></svg>';
  const td = new Date();
  const diary = getDiary(), diaryImgs = sum(diary, r => parseImgs(r.anh).length);
  const diaryShots = [];
  for (const r of diary) {
    const imgs = parseImgs(r.anh);
    for (let i = 0; i < imgs.length && diaryShots.length < 3; i++) {
      diaryShots.push({ id: r.id, idx: i, url: imgs[i], title: r.tieu_de || r.moc || 'Kỷ niệm', tag: i === 0 ? (r.moc || '') : '' });
    }
    if (diaryShots.length >= 3) break;
  }
  const pal = getPalette(), songs = getMusic(), favSongs = songs.filter(s => s.fav).length;
  const heroMail = getHeroMail(td), loveNotes = getLoveNotes(), capsules = getCapsules();
  const mailPillSub = heroMail.unread ? 'Có thư mới ♥' : (loveNotes.length + capsules.length ? `${loveNotes.length + capsules.length} lá thư` : 'Gửi vợ yêu');
  const hr = td.getHours();
  const hdTone = hr >= 5 && hr < 11 ? 'hd-morning' : hr >= 11 && hr < 17 ? 'hd-afternoon' : hr >= 17 && hr < 22 ? 'hd-evening' : 'hd-night';
  const isFestive = Boolean(ms?.special || getSpecialOccasionLetter(td));
  const mMood = homeMascotMood(td, days, lateN, heroMail);

  return `<div class="today hm-in" style="--d:0ms" data-go="lich|lsub|Lịch">${icon('lich')}Hôm nay: ${wdLong(td)}, ${dmy(td)} · ${alStr(td)}<span>›</span></div>
  <div class="card hero hd-card ${hdTone} hm-in" style="--d:40ms"><canvas class="hd-ambient" id="hdAmbient" data-festive="${isFestive ? '1' : '0'}" aria-hidden="true"></canvas>${homeRoseMascotHtml(mMood, td)}
    <div class="top">${days === null ? `<span class="hd-eye">Đến ngày chung đôi</span><div class="big"><em>Chưa đặt ngày</em></div><button class="btn o sm" style="margin-top:10px" data-act="settings">Đặt ngày cưới</button>`
      : `<span class="hd-eye">${days > 0 ? 'Còn đến ngày cưới' : days === 0 ? 'Ngày trọng đại' : 'Đã về chung một nhà'}</span><div class="big"${days === 0 ? '' : ` data-cu="${Math.abs(days)}" data-cu-suf=" ngày"`}>${days === 0 ? '<em>Hôm nay ♥</em>' : Math.abs(days) + ' ngày'}</div><div class="hd-date">${wdDate.toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' })}</div><div class="hd-lunar">${alStr(wdDate)} · năm ${yearName(lunar(wdDate).y)}</div>`}</div>
    ${wdDate ? `<div class="hd-ribbon ${ms?.special ? 'special' : ''}">
      <span class="hd-ms">${sparkSvg}<span>${esc(ms?.text || 'Hành trình về chung một nhà ♥')}</span></span>
      <button type="button" class="hd-save" data-act="story">${icon('cam', 'i xs')}Lưu ảnh</button>
    </div>` : ''}
    <button type="button" class="hd-mail ${heroMail.unread ? 'unread' : ''} ${heroMail.special ? 'is-special' : ''}" data-ml-hero aria-label="Mở Hộp thư nhỏ">
      <span class="hd-mail-ic"><img src="${IMG(heroMail.kind === 'capsule' ? 'ring' : heroMail.kind === 'note' ? 'heart' : 'invitation')}" alt="">${heroMail.unread ? '<i class="hd-mail-dot"></i>' : ''}</span>
      <span class="hd-mail-txt"><span class="hd-mail-k">${esc(heroMail.kicker)}</span><span class="hd-mail-t">${esc(heroMail.title)}</span></span>
      <span class="hd-mail-chev">${icon('next')}</span>
    </button>
    <div class="hd-prog">
      <div class="row"><small class="sp">Tiến độ chuẩn bị · ${done}/${ck.length} việc</small><b>${pct}%</b></div>
      <div class="ck-j-track"><i class="ck-j-fill" style="width:${pct}%"></i><span class="ck-j-pin" style="left:calc(13px + (100% - 26px) * ${pct / 100})" title="${esc(brideJourneyStage(pct).label)}"><img src="${IMG(brideJourneyStage(pct).img)}" alt=""></span></div>
    </div>
  </div>
  <div class="card qg hm-in" style="--d:80ms">${QG.map(([ic, l, ...go]) => `<button data-go="${go.join('|')}"><span><img src="${IMG(ic)}" alt=""></span>${l}</button>`).join('')}</div>
  ${typeof homeQaCardHtml === 'function' ? homeQaCardHtml(td) : ''}

  <h2 class="hm-sec hm-in" style="--d:110ms">${tile('calendar')} Cần làm ngay <span class="sp">· ${due.length} việc${lateN ? ` (<b style="color:var(--red)">${lateN} quá hạn</b>)` : ''}</span></h2>
  <div class="hm-in" style="--d:130ms">${due.length ? `<div class="ck-sheet">${due.slice(0, 6).map(viecItem).join('')}</div>` + (due.length > 6 ? `<button class="btn o w" data-tab="viec">Xem tất cả (${due.length})</button>` : '') : empty('Không có việc đến hạn')}</div>

  <h2 class="hm-sec hm-in" style="--d:160ms;cursor:pointer" data-go="chi|csub|Chi phí">${tile('coin')} Chi phí <span class="go">Chi tiết ›</span></h2>
  <div class="hm-card hm-in" style="--d:180ms" data-go="chi|csub|Chi phí">
    <div class="hm-top">
      <div>
        <div class="hm-lbl">Tổng dự kiến</div>
        <div class="hm-big">${tr(totalEst)}</div>
      </div>
      <div style="text-align:right">${budgetPill}</div>
    </div>
    <div class="hm-bar-wrap">
      <div class="hm-bar-row"><span>Đã thanh toán <b>${payPct}%</b></span><span>${totalEst ? `${tr(m.tra)} / ${tr(totalEst)}` : 'Chưa có khoản chi'}</span></div>
      <div class="hm-track"><i class="hm-fill" style="width:${payPct}%"></i></div>
    </div>
    <div class="hm-metrics">
      <div class="hm-m"><span>Đã thanh toán</span><b class="${m.tra ? 'g' : ''}">${tr(m.tra)}</b></div>
      <div class="hm-m"><span>Còn phải trả</span><b class="${m.con ? 'a' : ''}">${tr(m.con)}</b></div>
      <div class="hm-m"><span>${m.bm ? 'Bố mẹ lo' : '2 VC lo'}</span><b>${tr(m.bm || m.vcEst)}</b></div>
    </div>
  </div>

  <h2 class="hm-sec hm-in" style="--d:210ms;cursor:pointer" data-go="chi|csub|Vendor & Mẫu">${tile('bouquet')} Vendor & Moodboard <span class="go">Xem kho ›</span></h2>
  <div class="hm-card hm-in" style="--d:230ms" data-go="chi|csub|Vendor & Mẫu">
    ${mbHtml}
    <div class="hm-metrics">
      <div class="hm-m"><span>Đã lưu</span><b>${vds.length} mẫu</b></div>
      <div class="hm-m"><span>Đã chốt</span><b class="${vdOk ? 'g' : ''}">${vdOk} vendor</b></div>
      <div class="hm-m"><span>${vdBoth ? '♥ Cả hai mê' : 'Ưng nhất'}</span><b class="${(vdBoth || vdFav) ? 'r' : ''}">${vdBoth ? vdBoth + ' mẫu' : vdFav + ' mục'}</b></div>
    </div>
  </div>

  <h2 class="hm-sec hm-in" style="--d:240ms;cursor:pointer" data-go="kyniem|msub|Nhật ký">${tile('heart')} Kỷ niệm & Gu cưới <span class="go">Mở góc riêng ›</span></h2>
  <div class="hm-card hm-in" style="--d:255ms;cursor:default">
    ${diaryShots.length
      ? `<div class="hm-mb c${diaryShots.length}">${diaryShots.map(s => `<button type="button" class="hm-shot" data-lb="Diary|${esc(s.id)}|${s.idx}" aria-label="Xem ảnh ${esc(s.title)}">
          ${imgTag(s.url)}
          ${s.tag ? `<span class="hm-shot-tag">${esc(s.tag)}</span>` : ''}
          <span class="hm-shot-cap">${esc(s.title)}</span>
        </button>`).join('')}</div>`
      : `<div class="hm-mb-empty" style="cursor:pointer" data-go="kyniem|msub|Nhật ký">${icon('heart')}<span>Lưu ảnh hôm đi chọn nhẫn, thử váy, gặp mặt hai nhà… để hành trình chuẩn bị cưới thành cuốn nhật ký ngọt ngào nhé ♥</span></div>`}
    <div class="hm-pal-row" style="cursor:pointer" data-go="kyniem|msub|Bảng màu">
      <span class="hm-pal-dots">${pal.colors.slice(0, 5).map(c => `<i style="background:${esc(c.hex)}"></i>`).join('')}</span>
      <div class="sp" style="min-width:0"><b style="display:block;font-size:13px;color:#271f1c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(pal.name)}</b><small style="font-size:11.5px;color:var(--ink3)">Bảng màu chủ đạo ngày cưới</small></div>
      <span style="font-size:12px;font-weight:600;color:var(--red-d)">Đổi ›</span>
    </div>
    <div class="hm-mem-pills">
      <button type="button" class="hm-mem-pill" data-go="kyniem|msub|Hộp thư">${heroMail.unread ? '<i class="ml-pdot"></i>' : ''}<img src="${IMG('invitation')}" alt="">Hộp thư<small>${esc(mailPillSub)}</small></button>
      <button type="button" class="hm-mem-pill" data-go="kyniem|msub|Nhật ký"><img src="${IMG('heart')}" alt="">Nhật ký<small>${diary.length ? diary.length + ' mốc' : 'Viết mốc đầu'}</small></button>
      <button type="button" class="hm-mem-pill" data-go="kyniem|msub|Bảng màu"><img src="${IMG('palette')}" alt="">Bảng màu<small>${pal.colors.length} sắc màu</small></button>
      <button type="button" class="hm-mem-pill" data-go="kyniem|msub|Nhạc cưới"><img src="${IMG('mic')}" alt="">Nhạc cưới<small>${songs.length ? songs.length + ' bài' + (favSongs ? ' · ' + favSongs + ' ♥' : '') : 'Chọn nhạc'}</small></button>
    </div>
  </div>

  <h2 class="hm-sec hm-in" style="--d:260ms;cursor:pointer" data-tab="khach">${tile('guests')} Khách mời <span class="go">Chi tiết ›</span></h2>
  <div class="hm-card hm-in" style="--d:280ms" data-tab="khach">
    <div class="hm-top">
      <div>
        <div class="hm-lbl">Tổng khách dự kiến</div>
        <div class="hm-big">${totP} người <small>· ${totT} mâm</small></div>
      </div>
      <span class="hm-badge soft">${totRows ? `Đã mời ${totInv}/${totRows}` : 'Chưa thêm khách'}</span>
    </div>
    <div class="hm-split" aria-hidden="true">
      <div class="hm-split-a" style="width:${traiPct}%"></div>
      <div class="hm-split-b" style="width:${gaiPct}%"></div>
    </div>
    <div class="hm-sides">
      <div class="hm-side">
        <div class="hm-side-lbl"><i style="background:#5b7d9b"></i>Nhà trai · mâm ${gt.per}</div>
        <div class="hm-side-val">${gt.people} người · ${gt.tables} mâm</div>
      </div>
      <div class="hm-side is-r">
        <div class="hm-side-lbl">Nhà gái · mâm ${gg.per}<i style="background:#c84967"></i></div>
        <div class="hm-side-val">${gg.people} người · ${gg.tables} mâm</div>
      </div>
    </div>
    <div class="hm-gfoot">
      <div class="hm-gf"><span class="hm-gf-ic">${envSvg}</span><div><span>Thiệp cần in</span><b>${totCards} thiệp</b></div></div>
      <div class="hm-gf tap" data-go="khach|ksub|Sổ mừng"><span class="hm-gf-ic">${giftSvg}</span><div><span>Tiền mừng</span><b>${tr(mung)}</b></div></div>
    </div>
  </div>`;
}

function brideJourneyStage(pct) {
  if (pct >= 90) return { label: 'Sẵn sàng lên xe hoa ♥', img: 'ring' };
  if (pct >= 65) return { label: 'Chặng nước rút rạng rỡ', img: 'dress' };
  if (pct >= 40) return { label: 'Định hình gu cưới', img: 'bouquet' };
  if (pct >= 20) return { label: 'Khởi động ngày lành', img: 'calendar' };
  return { label: 'Ấp ủ ngày chung đôi', img: 'heart' };
}
function viecItem(r) {
  const done = r.trang_thai === 'Đã xong', doing = r.trang_thai === 'Đang làm', late = !done && isLate(r.deadline);
  const pCls = r.uu_tien === 'Cao' ? 'p-hi' : r.uu_tien === 'Trung bình' ? 'p-md' : '';
  const justDone = done && FX.justDoneId && String(FX.justDoneId) === String(r.id);
  const dk = r.deadline ? dayKey(r.deadline) : '';
  const metaParts = [
    r.hang_muc ? `<span class="ck-cat">${esc(r.hang_muc)}</span>` : '',
    r.phu_trach ? `<span>${esc(r.phu_trach)}</span>` : '',
    doing ? `<span class="ck-doing">Đang làm</span>` : '',
    dk ? `<span>${alStr(new Date(dk + 'T00:00'))}</span>` : '',
    late ? `<span class="ck-late">Quá hạn</span>` : '',
  ].filter(Boolean);
  return `<div class="item ck ${pCls} ${done ? 'done' : ''}" data-edit="Checklist|${esc(r.id)}">
    <button type="button" class="chk ${done ? 'done' : doing ? 'doing' : ''} ${justDone ? 'just-done' : ''}" data-done="${esc(r.id)}" aria-label="${done ? 'Mở lại việc' : 'Đánh dấu hoàn thành'}"><i>${done ? '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' : ''}</i></button>
    <div class="sp">
      <div class="ck-top">
        <div class="t sp">${esc(r.noi_dung)}</div>
        ${r.deadline ? `<span class="ck-date ${late ? 'late' : ''}">${esc(r.deadline)}</span>` : ''}
      </div>
      ${r.luu_y ? `<div class="ck-note">${esc(r.luu_y)}</div>` : ''}
      ${metaParts.length ? `<div class="ck-meta">${metaParts.join('<span class="ck-sep">•</span>')}</div>` : ''}
    </div></div>`;
}
const vpMatch = r => S.vp === 'Tất cả' ? true
  : S.vp === 'Cao' ? r.uu_tien === 'Cao'
  : S.vp === 'Cô dâu' ? /cô dâu|2 vợ chồng|2 vc/i.test(r.phu_trach || '')
  : S.vp === 'Chú rể' ? /chú rể|2 vợ chồng|2 vc/i.test(r.phu_trach || '')
  : /bố mẹ|bm|gia đình|nhà trai|nhà gái/i.test(r.phu_trach || '');
function viecList() {
  const list = D.Checklist.filter(r => vpMatch(r) && (S.viec === 'Tất cả' || (S.viec === 'Chưa xong' ? r.trang_thai !== 'Đã xong' : r.trang_thai === S.viec)) && match(r));
  const groups = sortOrderedGroups([...new Set(D.Checklist.map(r => r.giai_doan || 'Chưa phân giai đoạn'))], 'Chưa phân giai đoạn');
  return groups.map((g, i) => {
    const all = D.Checklist.filter(r => (r.giai_doan || 'Chưa phân giai đoạn') === g), rows = sortByDeadline(list.filter(r => (r.giai_doan || 'Chưa phân giai đoạn') === g));
    if (!rows.length) return '';
    const ok = all.filter(r => r.trang_thai === 'Đã xong').length, [name, time] = String(g).replace(/^GĐ \d+:\s*/, '').split(/\s*(?=\()/);
    const folded = !S.q && S.foldV.has(g);
    const openCls = FX.justOpenGrp === 'V|' + g ? ' grp-open' : '';
    return `<section class="ck-sheet ck-phase ${folded ? 'is-folded' : ''}"><div class="ph ${ok === all.length ? 'ok' : ''} ${folded ? 'folded' : ''}" data-fold-t="V" data-fold-k="${esc(g)}"><span class="n">${ok === all.length ? '✓' : i + 1}</span><div class="sp"><div class="row" style="gap:8px"><div class="sp"><b>${esc(name)}</b><small>${esc((time || '').replace(/[()]/g, ''))}${rows.length !== all.length ? ` · hiện ${rows.length}` : ''}</small></div><span class="ph-cnt">${ok}/${all.length}<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></div><div class="bar"><i style="width:${Math.round(ok * 100 / all.length)}%"></i></div></div></div>${folded ? '' : `<div class="${openCls}">${rows.map(viecItem).join('')}</div>`}</section>`;
  }).join('') + (list.length ? '' : empty('Không có việc nào'));
}
function viec() {
  const base = D.Checklist.filter(vpMatch);
  const doneN = base.filter(r => r.trang_thai === 'Đã xong').length;
  const doingN = base.filter(r => r.trang_thai === 'Đang làm').length;
  const todoN = base.length - doneN;
  const pct = base.length ? Math.round(doneN * 100 / base.length) : 0;
  const stg = brideJourneyStage(pct);
  const pinPos = `calc(13px + (100% - 26px) * ${pct / 100})`;
  return `<div class="card hero"><img class="art s" src="${IMG('todo')}" alt="">
    <small>Hành trình chuẩn bị${S.vp !== 'Tất cả' ? ' · ' + esc(S.vp === 'Cao' ? 'Ưu tiên cao' : S.vp === 'Gia đình' ? 'Bố mẹ / GĐ' : S.vp) : ''}</small>
    <div class="big"><span data-cu="${doneN}">${doneN}</span><span style="font-size:20px;opacity:.82">/${base.length}</span> <span style="font-size:15px;font-weight:600;opacity:.92">· ${pct}%</span></div>
    <div class="ck-journey">
      <div class="ck-j-track"><i class="ck-j-fill" style="width:${pct}%"></i><span class="ck-j-pin" style="left:${pinPos}" title="${esc(stg.label)}"><img src="${IMG(stg.img)}" alt=""></span></div>
      <div class="ck-j-meta"><span class="ck-j-stage">✦ ${esc(stg.label)}</span><span>${todoN ? `Còn ${todoN} việc nữa` : 'Trọn vẹn 100% ♥'}</span></div>
    </div>
    <div class="vgrid">
      <div class="stat tap ${S.viec === 'Chưa xong' ? 'on' : ''}" data-set="viec|Chưa xong"><span>Chưa xong</span><b>${todoN}</b></div>
      <div class="stat tap ${S.viec === 'Đang làm' ? 'on' : ''}" data-set="viec|Đang làm"><span>Đang làm</span><b>${doingN}</b></div>
      <div class="stat tap ${S.viec === 'Đã xong' ? 'on' : ''}" data-set="viec|Đã xong"><span>Đã xong</span><b>${doneN}</b></div>
      <div class="stat tap ${S.viec === 'Tất cả' ? 'on' : ''}" data-set="viec|Tất cả"><span>Tất cả</span><b>${base.length}</b></div>
    </div></div>` +
    chips('vp', [['Tất cả', 'Mọi người'], ['Cao', 'Ưu tiên cao'], ['Cô dâu'], ['Chú rể'], ['Gia đình', 'Bố mẹ / GĐ']]) +
    search('Tìm việc, người phụ trách, lưu ý…') +
    `<div id="list">${viecList()}</div>` +
    fab('Checklist', { trang_thai: 'Chưa làm', uu_tien: 'Trung bình' });
}

const chiMatch = r => S.cf === 'Tất cả' ? true
  : S.cf === '2 VC lo' ? r.ben_chi !== 'Bố mẹ lo'
  : S.cf === 'Còn nợ' ? chiCon(r) > 0
  : r.ben_chi === S.cf;
function chiItem(r) {
  const dk = num(r.du_kien), tc = num(r.thuc_chi), tra = num(r.da_tra), est = tc || dk, con = chiCon(r);
  const sCls = { 'Đã chi': 's-ok', 'Đã cọc': 's-dep', 'Bố mẹ lo': 's-bm' }[r.ben_chi] || '';
  const popCls = FX.justCycleKey === `ChiPhi|${r.id}|ben_chi` ? ' just-pop' : '';
  const amtHtml = tc ? `<b>${tr(tc)}</b>${dk && dk !== tc ? `<small>DK ${tr(dk)}</small>` : ''}`
    : dk ? `<b>${tr(dk)}</b><small>dự kiến</small>`
    : `<span class="cf-empty">Chưa có số</span>`;
  return `<div class="item cf ${sCls}" data-edit="ChiPhi|${esc(r.id)}">
    <div class="cf-top"><div class="t sp">${esc(r.hang_muc)}</div><div class="cf-amt">${amtHtml}</div></div>
    <div class="meta">
      <button class="pill sm ${tone(r.ben_chi)}${popCls}" data-cycle="ChiPhi|${esc(r.id)}|ben_chi">${esc(r.ben_chi || '—')}</button>
      ${r.moc_chi ? `<span class="tag">${icon('lich', 'i xs')}${esc(r.moc_chi)}</span>` : ''}
      ${r.vendor ? `<span class="tag soft">${esc(r.vendor)}</span>` : ''}
    </div>
    ${tra > 0 && est > 0 ? `<div class="cf-pay"><div class="pbar"><i style="width:${Math.min(100, Math.round(tra * 100 / est))}%"></i></div><div class="cf-pay-t"><span style="color:var(--green)">Đã trả ${tr(tra)}</span><span>${con > 0 ? `<b class="due">Thiếu ${tr(con)}</b>` : '<b style="color:var(--green)">Đã đủ ✓</b>'}</span></div></div>` : ''}
    ${r.ghi_chu ? `<div class="ck-note">${esc(r.ghi_chu)}</div>` : ''}
  </div>`;
}
function chiList() {
  const groups = sortOrderedGroups([...new Set(D.ChiPhi.map(r => r.nhom || 'Chưa phân nhóm'))], 'Chưa phân nhóm'), list = D.ChiPhi.filter(r => chiMatch(r) && match(r));
  return groups.map(g => {
    const rows = sortByDeadline(list.filter(r => (r.nhom || 'Chưa phân nhóm') === g), 'moc_chi');
    if (!rows.length) return '';
    const folded = !S.q && S.foldC.has(g);
    const openCls = FX.justOpenGrp === 'C|' + g ? 'grp-open' : '';
    return `<h3 class="gh ${folded ? 'folded' : ''}" data-fold-t="C" data-fold-k="${esc(g)}"><span class="row">${tile(gIcon(g))}<span>${esc(g)}</span></span><span class="ph-cnt">${tr(sum(rows, r => num(r.thuc_chi) || num(r.du_kien)))}<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></h3>${folded ? '' : `<div class="${openCls}">${rows.map(chiItem).join('')}</div>`}`;
  }).join('') + (list.length ? '' : empty('Không có khoản chi nào'));
}
function chi() {
  const nav = seg('csub', ['Chi phí', 'Vendor & Mẫu']);
  if (S.csub === 'Vendor & Mẫu') return nav + vendorView();
  const m = money(), pct = m.budget ? Math.min(100, Math.round(m.vcEst * 100 / m.budget)) : 0;
  const cnt = f => D.ChiPhi.filter(r => f === '2 VC lo' ? r.ben_chi !== 'Bố mẹ lo' : f === 'Còn nợ' ? chiCon(r) > 0 : r.ben_chi === f).length;
  return nav + `<div class="card hero compact"><img class="art s" src="${IMG('coin')}" alt=""><small>Tổng dự kiến toàn bộ</small><div class="big" style="font-size:30px">${tr(m.dk)}</div>
    <div class="grid" style="margin-top:10px">
      <div class="stat"><span>Thực chi</span><b>${tr(m.tc)}</b></div><div class="stat"><span>Đã thanh toán</span><b>${tr(m.tra)}</b></div>
      <div class="stat tap ${S.cf === 'Còn nợ' ? 'on' : ''}" data-cstat="Còn nợ"><span>Còn phải trả</span><b>${tr(m.con)}</b></div>
      <div class="stat tap ${S.cf === 'Bố mẹ lo' ? 'on' : ''}" data-cstat="Bố mẹ lo"><span>Bố mẹ lo</span><b>${tr(m.bm)}</b></div>
    </div>
    ${m.budget ? `<div class="row" style="margin-top:10px"><small class="sp">2 VC ước tính: ${tr(m.vcEst)} / ${tr(m.budget)}</small><b>${m.left >= 0 ? 'còn ' + tr(m.left) : 'vượt ' + tr(-m.left)}</b></div><div class="bar"><i style="width:${pct}%"></i></div>`
      : `<button class="btn o sm" style="margin-top:10px;width:100%" data-act="settings">+ Đặt ngân sách 2 vợ chồng</button>`}
  </div>` +
    chips('cf', [['Tất cả'], ['2 VC lo', `2 VC lo (${cnt('2 VC lo')})`], ['Còn nợ', `Còn nợ (${cnt('Còn nợ')})`], ['Chưa chi', `Chưa chi (${cnt('Chưa chi')})`], ['Đã cọc', `Đã cọc (${cnt('Đã cọc')})`], ['Đã chi', `Đã chi (${cnt('Đã chi')})`], ['Bố mẹ lo', `Bố mẹ lo (${cnt('Bố mẹ lo')})`]]) +
    search('Tìm khoản chi, vendor…') +
    `<div id="list">${chiList()}</div>` +
    fab('ChiPhi', { ben_chi: 'Chưa chi' });
}

// Bình chọn Vợ / Chồng cho Vendor (lưu gọn trong CaiDat.vendor_votes, tự đồng bộ Sheets)
function getVotes() {
  try { const o = JSON.parse(cfg('vendor_votes') || '{}'); return o && typeof o === 'object' ? o : {}; }
  catch { return {}; }
}
function voteOf(id) {
  const s = String(getVotes()[id] || '');
  return { v: s.includes('v'), c: s.includes('c'), both: s.includes('v') && s.includes('c') };
}
function toggleVote(id, who, pt = null, forceLike = false) {
  const role = getRole();
  if (role === 'vo' && who === 'c') { toast('Nút này để chồng tự thả tim nha vợ ♥'); return; }
  if (role === 'chong' && who === 'v') { toast('Nút này để vợ tự thả tim nhé chồng ♥'); return; }
  const map = getVotes();
  const prev = voteOf(id);
  const nv = who === 'v' ? (forceLike ? true : !prev.v) : prev.v;
  const nc = who === 'c' ? (forceLike ? true : !prev.c) : prev.c;
  const likedNow = (who === 'v' && nv && !prev.v) || (who === 'c' && nc && !prev.c);
  if (forceLike && !likedNow) {
    if (pt) spawnSparkBurst(pt.x, pt.y, 'heart');
    playSfx('heart'); haptic(10);
    return;
  }
  const next = (nv ? 'v' : '') + (nc ? 'c' : '');
  if (next) map[id] = next; else delete map[id];
  FX.justVoteKey = `${id}|${who}`;
  save('CaiDat', { key: 'vendor_votes', value: JSON.stringify(map) });
  if (!prev.both && nv && nc) {
    playSfx('chime'); haptic([14, 30, 22]);
    spawnGateHearts();
    toast('Cả hai vợ chồng cùng mê mẫu này ♥');
  } else if (likedNow) {
    playSfx('heart'); haptic(12);
    if (pt) spawnSparkBurst(pt.x, pt.y, 'heart');
  } else {
    playSfx('tap'); haptic(8);
  }
}
const vendorPriceNum = r => {
  const s = String(r.gia_tham_khao || '').trim();
  return /^\d{5,}$/.test(s) ? Number(s) : 0;
};
const vendorPriceTxt = r => {
  const s = String(r.gia_tham_khao || '').trim();
  return s ? (/^\d{5,}$/.test(s) ? tr(s) : s) : '';
};

const vendorMatch = r => S.vf === 'Tất cả' ? true
  : S.vf === 'Cả hai mê' ? voteOf(r.id).both
  : S.vf === 'Đang tìm' ? ['Đang ngắm', 'Đã hỏi giá', ''].includes(r.trang_thai || '')
  : r.trang_thai === S.vf || r.hang_muc === S.vf || r.khu_vuc === S.vf;

function vendorVotesHtml(id, compact = false) {
  const vt = voteOf(id), role = getRole();
  const vRo = role === 'chong' ? ' ro' : '', cRo = role === 'vo' ? ' ro' : '';
  const vPop = FX.justVoteKey === `${id}|v` ? ' pop' : '', cPop = FX.justVoteKey === `${id}|c` ? ' pop' : '';
  return `<div class="${compact ? 'mb-votes' : 'v-votes'}">
    <button type="button" class="v-vbtn v ${vt.v ? 'on' : ''}${vRo}${vPop}" data-vvote="${esc(id)}|v">${vt.v ? '♥' : '♡'} ${compact ? 'Vợ' : 'Vợ ưng'}</button>
    <button type="button" class="v-vbtn c ${vt.c ? 'on' : ''}${cRo}${cPop}" data-vvote="${esc(id)}|c">${vt.c ? '♥' : '♡'} ${compact ? 'Chồng' : 'Chồng ưng'}</button>
    ${!compact && vt.both ? '<span class="v-match">♥ Cả hai cùng mê</span>' : ''}
  </div>`;
}

function vendorItem(r) {
  const sCls = { 'Đã chốt': 's-ok', 'Ưng nhất': 's-red', 'Đã hỏi giá': 's-bm', 'Loại': 's-off' }[r.trang_thai] || '';
  const imgs = parseImgs(r.anh), links = parseLinks(r.link);
  const priceTxt = vendorPriceTxt(r);
  const cmpIdx = S.vcmp.indexOf(String(r.id));
  const tapAttr = S.vcmpMode ? `data-vcmp="${esc(r.id)}"` : `data-edit="Vendor|${esc(r.id)}"`;
  const popCls = FX.justCycleKey === `Vendor|${r.id}|trang_thai` ? ' just-pop' : '';
  return `<div class="item cf ${sCls} ${cmpIdx >= 0 ? 'cmp-on' : ''}" ${tapAttr}>
    <div class="cf-top">
      <div class="t sp">${esc(r.ten || 'Chưa đặt tên')}</div>
      ${cmpIdx >= 0 ? `<span class="cmp-tag">Mẫu ${cmpIdx + 1}</span>` : ''}
      ${priceTxt ? `<div class="cf-amt"><b>${esc(priceTxt)}</b></div>` : ''}
    </div>
    ${imgs.length ? `<div class="v-imgs">${imgs.map((u, idx) => `<button type="button" class="v-img" ${S.vcmpMode ? `data-vcmp="${esc(r.id)}"` : `data-lb="Vendor|${esc(r.id)}|${idx}"`} aria-label="Xem ảnh ${idx + 1}">${imgTag(u)}</button>`).join('')}</div>` : ''}
    <div class="meta">
      <button class="pill sm ${tone(r.trang_thai)}${popCls}" data-cycle="Vendor|${esc(r.id)}|trang_thai">${esc(r.trang_thai || 'Đang ngắm')}</button>
      ${r.khu_vuc ? `<span class="tag">${esc(r.khu_vuc)}</span>` : ''}
      ${r.sdt ? `<span class="tag b">${tel(r.sdt)}</span>` : ''}
      ${links.map(l => `<span class="tag soft"><a class="vlink" href="${esc(l.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${icon('link', 'i xs')}${esc(l.label)}</a></span>`).join('')}
    </div>
    ${r.dia_chi ? `<div class="sub-line">${icon('pin', 'i xs')}<span>${esc(r.dia_chi)}</span></div>` : ''}
    ${r.ghi_chu ? `<div class="ck-note vnote">${esc(r.ghi_chu)}</div>` : ''}
    ${vendorVotesHtml(r.id, false)}
  </div>`;
}

function vendorBoardCard(r) {
  const imgs = parseImgs(r.anh), vt = voteOf(r.id);
  const priceTxt = vendorPriceTxt(r);
  const cmpIdx = S.vcmp.indexOf(String(r.id));
  const tapAttr = S.vcmpMode ? `data-vcmp="${esc(r.id)}"` : `data-edit="Vendor|${esc(r.id)}"`;
  const picTap = S.vcmpMode ? '' : `data-mb-pic="${esc(r.id)}"${imgs.length ? ` data-mb-hasimg="1"` : ''}`;
  const popCls = FX.justCycleKey === `Vendor|${r.id}|trang_thai` ? ' just-pop' : '';
  return `<div class="mb-card ${cmpIdx >= 0 ? 'cmp-on' : ''}" ${tapAttr}>
    <div class="mb-pic" ${picTap}>
      ${imgs.length ? imgTag(imgs[0]) : `<div class="mb-ph"><img src="${IMG(gIcon(r.hang_muc || '', 'bouquet'))}" alt=""><span>${esc(r.hang_muc || 'Chưa có ảnh')}</span></div>`}
      <div class="mb-top">
        <button type="button" class="pill ${tone(r.trang_thai)}${popCls}" data-cycle="Vendor|${esc(r.id)}|trang_thai">${esc(r.trang_thai || 'Đang ngắm')}</button>
        ${cmpIdx >= 0 ? `<span class="cmp-tag">Mẫu ${cmpIdx + 1}</span>` : ''}
      </div>
      ${vt.both ? '<span class="mb-match-pin">♥ Cả hai mê</span>' : ''}
      ${imgs.length > 1 ? `<span class="mb-cnt">+${imgs.length - 1} ảnh</span>` : ''}
    </div>
    <div class="mb-body">
      <div class="mb-name">${esc(r.ten || 'Chưa đặt tên')}</div>
      <div class="mb-sub"><span>${esc(r.hang_muc || 'Khác')}</span>${priceTxt ? `<b>${esc(priceTxt)}</b>` : ''}</div>
      ${vendorVotesHtml(r.id, true)}
    </div>
  </div>`;
}

function vendorList() {
  const list = D.Vendor.filter(r => vendorMatch(r) && match(r));
  if (!list.length) return empty(D.Vendor.length ? 'Không có mẫu nào khớp bộ lọc' : 'Chưa lưu quán hay ảnh mẫu nào.<br>Bấm nút <b>+</b> để lưu tiệm hoa, váy cưới, studio… hai vợ chồng cùng xem nhé!', 'wave');
  if (S.vmode === 'board') return `<div class="mb-grid">${list.map(vendorBoardCard).join('')}</div>`;
  const groups = sortByPreferredOrder([...new Set(list.map(r => r.hang_muc || 'Khác'))], DEF_OPTS['Vendor.hang_muc'], 'Khác');
  return groups.map(g => {
    const rows = list.filter(r => (r.hang_muc || 'Khác') === g);
    const folded = !S.q && S.foldVd.has(g);
    return `<h3 class="gh ${folded ? 'folded' : ''}" data-fold-t="Vd" data-fold-k="${esc(g)}"><span class="row">${tile(gIcon(g, 'gift'))}<span>${esc(g)}</span></span><span class="ph-cnt">${rows.length} mục${icon('chev')}</span></h3>${folded ? '' : rows.map(vendorItem).join('')}`;
  }).join('');
}

function vendorView() {
  const all = D.Vendor;
  // Loại bỏ id không còn tồn tại trong danh sách so sánh
  S.vcmp = S.vcmp.filter(id => all.some(r => String(r.id) === String(id)));
  const favN = all.filter(r => r.trang_thai === 'Ưng nhất').length;
  const okN = all.filter(r => r.trang_thai === 'Đã chốt').length;
  const bothN = all.filter(r => voteOf(r.id).both).length;
  const lookN = all.filter(r => ['Đang ngắm', 'Đã hỏi giá', ''].includes(r.trang_thai || '')).length;
  const imgN = sum(all, r => parseImgs(r.anh).length);
  const cats = sortByPreferredOrder([...new Set(all.map(r => r.hang_muc).filter(Boolean))], DEF_OPTS['Vendor.hang_muc'], 'Khác');
  const areas = sortByPreferredOrder([...new Set(all.map(r => r.khu_vuc).filter(Boolean))], DEF_OPTS['Vendor.khu_vuc']);
  const cntSt = v => all.filter(r => r.trang_thai === v).length;
  const chipOpts = [
    ['Tất cả', `Tất cả (${all.length})`],
    ...(bothN ? [['Cả hai mê', `♥ Cả hai mê (${bothN})`]] : []),
    ['Ưng nhất', `Ưng nhất (${favN})`],
    ['Đã chốt', `Đã chốt (${okN})`],
    ...cats.map(c => [c, `${c} (${all.filter(r => r.hang_muc === c).length})`]),
    ...areas.map(a => [a, `${a} (${all.filter(r => r.khu_vuc === a).length})`]),
    ['Đang ngắm', `Đang ngắm (${cntSt('Đang ngắm')})`],
    ['Đã hỏi giá', `Đã hỏi giá (${cntSt('Đã hỏi giá')})`],
    ...(cntSt('Loại') ? [['Loại', `Loại (${cntSt('Loại')})`]] : []),
  ];
  const def = { trang_thai: 'Đang ngắm', ...(cats.includes(S.vf) ? { hang_muc: S.vf } : {}), ...(areas.includes(S.vf) ? { khu_vuc: S.vf } : {}) };
  const cmpBanner = S.vcmpMode ? `<div class="v-cmp-bar">
    <span class="sp">Chọn 2 mẫu để đặt cạnh nhau so sánh (<b>${S.vcmp.length}/2</b>)</span>
    ${S.vcmp.length === 2 ? `<button type="button" class="btn sm" data-act="runCmp">So sánh</button>` : ''}
    <button type="button" class="btn o sm" data-act="cancelCmp">Huỷ</button>
  </div>` : '';
  const pal = getPalette();
  const palStrip = `<div class="v-pal-strip" data-go="kyniem|msub|Bảng màu">
    <span class="hm-pal-dots">${pal.colors.slice(0, 5).map(c => `<i style="background:${esc(c.hex)}"></i>`).join('')}</span>
    <div class="sp"><b>Tone cưới: ${esc(pal.name)}</b><small>Chạm để xem hoặc chỉnh bảng màu phối cùng Moodboard</small></div>
    <span style="font-size:12px;font-weight:600;color:var(--red-d);white-space:nowrap">Bảng màu ›</span>
  </div>`;
  return `<div class="card hero compact"><img class="art s" src="${IMG('bouquet')}" alt="">
    <small>Kho tham khảo & Moodboard cưới</small>
    <div class="big" style="font-size:30px">${all.length} <span style="font-size:16px;font-weight:600;opacity:.92">mục · ${imgN} ảnh mẫu</span></div>
    <div class="grid" style="grid-template-columns:1fr 1fr 1fr;margin-top:10px">
      <div class="stat tap ${S.vf === 'Đang tìm' ? 'on' : ''}" data-vstat="Đang tìm"><span>Đang ngắm</span><b>${lookN}</b></div>
      <div class="stat tap ${S.vf === 'Cả hai mê' ? 'on' : ''}" data-vstat="Cả hai mê"><span>♥ Cả hai mê</span><b>${bothN}</b></div>
      <div class="stat tap ${S.vf === 'Đã chốt' ? 'on' : ''}" data-vstat="Đã chốt"><span>Đã chốt</span><b>${okN}</b></div>
    </div></div>
    ${palStrip}
    <div class="v-bar">
      <div class="v-seg" role="tablist" aria-label="Chế độ xem">
        <button type="button" class="${S.vmode === 'list' ? 'on' : ''}" data-set="vmode|list">${icon('list')}Danh sách</button>
        <button type="button" class="${S.vmode === 'board' ? 'on' : ''}" data-set="vmode|board">${icon('grid')}Moodboard</button>
      </div>
      <button type="button" class="v-cmp-toggle ${S.vcmpMode ? 'on' : ''}" data-act="toggleCmp">${icon('scale')}So sánh 2 mẫu</button>
    </div>` +
    cmpBanner +
    chips('vf', chipOpts) +
    search('Tìm tên quán, hạng mục, SĐT, ghi chú…') +
    `<div id="list">${vendorList()}</div>` +
    fab('Vendor', def);
}

function openCompare(id1, id2) {
  const pair = [id1, id2].map(id => D.Vendor.find(x => String(x.id) === String(id))).filter(Boolean);
  if (pair.length < 2) return toast('Vui lòng chọn đủ 2 mẫu để so sánh', 'err');
  const p1 = vendorPriceNum(pair[0]), p2 = vendorPriceNum(pair[1]);
  const bothNum = p1 > 0 && p2 > 0 && p1 !== p2;
  const colHtml = (r, idx) => {
    const imgs = parseImgs(r.anh), vt = voteOf(r.id);
    const hasPrice = !!vendorPriceTxt(r);
    const pTxt = vendorPriceTxt(r) || 'Chưa có giá';
    const otherP = idx === 0 ? p2 : p1, myP = idx === 0 ? p1 : p2;
    const cheaper = bothNum && myP < otherP ? otherP - myP : 0;
    const isWin = r.trang_thai === 'Đã chốt';
    return `<div class="cmp-col ${isWin ? 'win' : ''}">
      <button type="button" class="cmp-pic" ${imgs.length ? `data-lb="Vendor|${esc(r.id)}|0"` : ''} aria-label="Xem ảnh ${esc(r.ten)}">
        ${imgs.length ? imgTag(imgs[0]) : `<div class="mb-ph"><img src="${IMG(gIcon(r.hang_muc || '', 'bouquet'))}" alt=""><span>Chưa có ảnh</span></div>`}
        <span class="cmp-st ${tone(r.trang_thai)}">${esc(r.trang_thai || 'Đang ngắm')}</span>
        ${vt.both ? '<span class="mb-match-pin">♥ Cả hai mê</span>' : ''}
        ${imgs.length > 1 ? `<span class="mb-cnt">${imgs.length} ảnh</span>` : ''}
      </button>
      <div class="cmp-head">
        <div class="cmp-name">${esc(r.ten || 'Chưa đặt tên')}</div>
        <div class="cmp-cat">${esc([r.hang_muc, r.khu_vuc].filter(Boolean).join(' · ') || 'Chưa phân loại')}</div>
      </div>
      <div class="cmp-price-row">
        <div class="cmp-price ${hasPrice ? '' : 'empty-p'}">${esc(pTxt)}</div>
        ${cheaper ? `<span class="cmp-save">Rẻ hơn ${esc(tr(cheaper))}</span>` : ''}
      </div>
      ${vendorVotesHtml(r.id, true)}
      <div class="cmp-note">${r.ghi_chu ? esc(r.ghi_chu) : '<i>Chưa có ghi chú</i>'}</div>
      <div class="cmp-act">
        ${isWin
          ? `<button type="button" class="btn win-btn" data-cmp-push="${esc(r.id)}">Đưa vào Chi phí ›</button>`
          : `<button type="button" class="btn" data-cmp-pick="${esc(r.id)}">Chốt mẫu này ♥</button>`}
      </div>
    </div>`;
  };
  const sh = openSheet(`<form class="sh-wide"><div class="hdl"></div>
    <div class="row"><b class="sp sh-t">So sánh 2 mẫu</b><button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button></div>
    <div class="cmp-grid">${colHtml(pair[0], 0)}${colHtml(pair[1], 1)}</div>
  </form>`);
  sh.querySelector('form').onclick = e => {
    const vb = e.target.closest('[data-vvote]');
    if (vb) {
      e.stopPropagation();
      const [vid, who] = vb.dataset.vvote.split('|');
      toggleVote(vid, who);
      openCompare(id1, id2);
      return;
    }
    const pk = e.target.closest('[data-cmp-pick]');
    if (pk) {
      e.stopPropagation();
      const win = D.Vendor.find(x => String(x.id) === pk.dataset.cmpPick);
      if (!win) return;
      save('Vendor', { ...win, trang_thai: 'Đã chốt' });
      spawnGateHearts();
      toast('Đã chốt "' + win.ten + '" ♥');
      openCompare(id1, id2);
      return;
    }
    const ps = e.target.closest('[data-cmp-push]');
    if (ps) {
      e.stopPropagation();
      const win = D.Vendor.find(x => String(x.id) === ps.dataset.cmpPush);
      if (!win) return;
      closeSheet();
      openLinkChiPhi(win);
    }
  };
}

const khachMatch = r => S.kf === 'Tất cả' ? true
  : S.kf === 'Mời thiệp' ? r.hinh_thuc === 'Mời thiệp'
  : S.kf === 'Cần xe' ? (r.xe === 'Có' && r.xac_nhan !== 'Không đi')
  : (r.xac_nhan === S.kf || r.moi === S.kf);
function khachItem(r) {
  const sCls = r.xac_nhan === 'Chắc chắn' ? 's-ok' : r.xac_nhan === 'Dự kiến' ? 's-dep' : 's-off';
  const carLbl = S.ben === 'Nhà trai' ? 'Cần xe' : 'Đi đưa dâu';
  return `<div class="item cf ${sCls}" data-edit="Khach|${esc(r.id)}">
    <div class="cf-top">
      <div class="t sp">${esc(r.ten)}</div>
      <span class="tag">${icon('user', 'i xs')}${num(r.so_nguoi)} người</span>
    </div>
    <div class="meta">
      <button class="pill sm ${tone(r.xac_nhan)}" data-cycle="Khach|${esc(r.id)}|xac_nhan">${esc(r.xac_nhan || '—')}</button>
      <button class="pill sm ${tone(r.moi)}" data-cycle="Khach|${esc(r.id)}|moi">${esc(r.moi || '—')}</button>
      <span class="tag soft">${r.hinh_thuc === 'Mời thiệp' ? 'Thiệp' : 'Online'}</span>
      ${r.xe === 'Có' ? `<span class="tag b">${carLbl}</span>` : ''}
      ${r.sdt ? `<span class="tag soft">${tel(r.sdt)}</span>` : ''}
    </div>
    ${r.ghi_chu ? `<div class="ck-note">${esc(r.ghi_chu)}</div>` : ''}
  </div>`;
}
function khachList() {
  const g = guests(S.ben);
  const list = g.rows.filter(r => khachMatch(r) && match(r));
  if (!list.length) return empty('Chưa có khách nào');
  const groups = sortByPreferredOrder([...new Set(list.map(r => r.nhom || 'Chưa phân nhóm'))], DEF_OPTS['Khach.nhom'], 'Chưa phân nhóm');
  return groups.map(nhom => {
    const rows = list.filter(r => (r.nhom || 'Chưa phân nhóm') === nhom);
    const ppl = sum(rows.filter(r => r.xac_nhan !== 'Không đi'), r => num(r.so_nguoi));
    const fk = S.ben + '|' + nhom, folded = !S.q && S.foldK.has(fk);
    return `<h3 class="gh ${folded ? 'folded' : ''}" style="font-size:14px;margin-top:16px" data-fold-t="K" data-fold-k="${esc(fk)}"><span>${esc(nhom)}</span><span class="ph-cnt">${ppl} người (${rows.length})<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></h3>` +
      (folded ? '' : rows.map(khachItem).join(''));
  }).join('');
}
const KSUB = ['Khách mời', 'Xếp mâm', 'Sổ mừng'];
function khach() {
  if (S.ksub === 'Xếp mâm') return xepMam();
  if (S.ksub === 'Sổ mừng') return seg('ksub', KSUB) + soMung();
  const g = guests(S.ben), gt = guests('Nhà trai'), gg = guests('Nhà gái');
  const cnt = v => g.rows.filter(r => v === 'Mời thiệp' ? r.hinh_thuc === 'Mời thiệp' : v === 'Cần xe' ? (r.xe === 'Có' && r.xac_nhan !== 'Không đi') : (r.xac_nhan === v || r.moi === v)).length;
  const carLbl = S.ben === 'Nhà trai' ? 'Cần xe' : 'Đi đưa dâu';
  return seg('ksub', KSUB) +
    pillbar('ben', [['Nhà trai', `Nhà trai (${gt.people})`], ['Nhà gái', `Nhà gái (${gg.people})`]]) + `
  <div class="card hero compact"><div class="row"><div class="sp"><small>Dự kiến dự tiệc (trừ "Không đi")</small><div class="big" style="font-size:30px">${g.people} <span style="font-size:17px">người</span></div></div>
    <div style="text-align:right"><div class="big" style="font-size:28px">${g.tables}</div><small>mâm ${g.per}</small></div></div>
    <div class="grid" style="grid-template-columns:1fr 1fr 1fr;margin-top:10px">
      <div class="stat tap ${S.kf === 'Chưa mời' ? 'on' : ''}" data-kstat="Chưa mời"><span>Đã mời</span><b>${g.invited}/${g.rows.length}</b></div>
      <div class="stat tap ${S.kf === 'Mời thiệp' ? 'on' : ''}" data-kstat="Mời thiệp"><span>Thiệp in</span><b>${g.cards}</b></div>
      <div class="stat tap ${S.kf === 'Cần xe' ? 'on' : ''}" data-kstat="Cần xe"><span>${carLbl}</span><b>${g.car}</b></div></div></div>` +
    chips('kf', [['Tất cả'], ['Chắc chắn', `Chắc chắn (${cnt('Chắc chắn')})`], ['Dự kiến', `Dự kiến (${cnt('Dự kiến')})`], ['Không đi', `Không đi (${cnt('Không đi')})`], ['Chưa mời', `Chưa mời (${cnt('Chưa mời')})`], ['Mời thiệp', `Mời thiệp (${cnt('Mời thiệp')})`], ['Cần xe', `${carLbl} (${cnt('Cần xe')})`]]) +
    search('Tìm tên, nhóm, SĐT…') +
    `<div id="list">${khachList()}</div>` +
    fab('Khach', { ben: S.ben, so_nguoi: 1, moi: 'Chưa mời', hinh_thuc: 'Mời thiệp', xac_nhan: 'Dự kiến', xe: 'Không' });
}

function soMungList() {
  const list = D.SoMung.filter(r => (S.mf === 'Tất cả' || r.ben === S.mf) && match(r)).slice().reverse();
  return list.length ? list.map(r => {
    const sCls = r.ben === 'Nhà trai' ? 's-red' : r.ben === 'Nhà gái' ? 's-bm' : 's-dep';
    const tCls = r.ben === 'Nhà trai' ? 'r' : r.ben === 'Nhà gái' ? 'b' : 'a';
    return `<div class="item cf ${sCls}" data-edit="SoMung|${esc(r.id)}">
      <div class="cf-top"><div class="t sp">${esc(r.ten)}</div><div class="cf-amt"><b style="color:var(--red)">${vnd(r.so_tien)}</b></div></div>
      <div class="meta"><span class="tag ${tCls}">${esc(r.ben)}</span></div>
      ${r.ghi_chu ? `<div class="ck-note">${esc(r.ghi_chu)}</div>` : ''}
    </div>`;
  }).join('') : empty('Chưa ghi khoản mừng nào');
}
function openGuestPick() {
  const pk = $('#picker'), guestsList = D.Khach.filter(r => r.ten);
  pk.onclick = null;
  const renderOpts = (q = '') => {
    const f = q ? guestsList.filter(r => `${r.ten} ${r.nhom} ${r.ben}`.toLowerCase().includes(q.toLowerCase())) : guestsList;
    return f.length ? f.map(r => `<button type="button" class="pk-opt" data-gp-n="${esc(r.ten)}" data-gp-b="${esc(r.ben || 'Nhà trai')}"><span class="sp">${esc(r.ten)}</span><span class="pk-sub">${esc(r.ben)}</span></button>`).join('')
      : `<div class="empty" style="margin:8px">Chưa có khách phù hợp</div>`;
  };
  pk.innerHTML = `<div class="pk-box"><div class="hdl"></div><div class="row"><b class="sp sh-t">Chọn từ danh sách khách</b><button type="button" class="ib" data-pk-close aria-label="Đóng">${icon('x')}</button></div>
    <div class="sbox" style="margin:10px 0 2px"><input type="search" class="search" placeholder="Tìm tên khách…" data-pk-q></div>
    <div class="pk-list" id="pkList">${renderOpts()}</div></div>`;
  cancelCloseSmooth(pk);
  const box = pk.querySelector('.pk-box');
  if (box) bindSwipeDismiss(pk, box, closePicker);
  pk.hidden = false;
  document.body.classList.add('lock');
  pk.querySelector('[data-pk-q]')?.addEventListener('input', e => { $('#pkList').innerHTML = renderOpts(e.target.value.trim()); });
}
function soMung() {
  const by = b => sum(D.SoMung.filter(r => r.ben === b), r => num(r.so_tien));
  const AMTS = [[200e3, '200k'], [300e3, '300k'], [500e3, '500k'], [1e6, '1 tr'], [2e6, '2 tr']];
  return `<div class="card hero compact"><img class="art s" src="${IMG('envelope')}" alt=""><small>Tổng tiền mừng · ${D.SoMung.length} khoản</small><div class="big" style="font-size:30px">${vnd(sum(D.SoMung, r => num(r.so_tien)))}</div>
    <div class="grid" style="grid-template-columns:1fr 1fr 1fr;margin-top:10px">${['Nhà trai', 'Nhà gái', 'Chung'].map(b => `<div class="stat tap ${S.mf === b ? 'on' : ''}" data-mstat="${b}"><span>${b}</span><b>${tr(by(b))}</b></div>`).join('')}</div></div>
  <div class="card" style="padding:14px 16px">
    <div class="mung-hd ${S.mungOpen ? '' : 'folded'}" data-act="toggleMung"><b>Ghi nhanh tiền mừng</b><span class="ph-cnt">${S.mungOpen ? 'Thu gọn' : 'Mở ra'}<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></div>
    ${S.mungOpen ? `<form id="quickMung" style="margin-top:10px">
      <div class="row" style="gap:8px"><input name="ten" placeholder="Tên người mừng…" required class="sp"><button type="button" class="pkbtn" data-act="pickGuest" title="Chọn từ danh sách khách" aria-label="Chọn từ danh sách khách">${icon('khach')}</button></div>
      <div class="row" style="margin-top:8px"><input name="so_tien" inputmode="numeric" placeholder="Số tiền (vd 500000)" required data-money class="sp"><span data-fmt="so_tien" style="color:var(--red);font-weight:700;font-size:13px;white-space:nowrap"></span></div>
      <div class="amtgrid">${AMTS.map(([v, l]) => `<button type="button" data-amt="${v}">${l}</button>`).join('')}</div>
      <input type="hidden" name="ben" value="${esc(S.mungBen)}">
      <div class="pillbar" style="margin-top:10px">${['Nhà trai', 'Nhà gái', 'Chung'].map(b => `<button type="button" data-mben="${b}" class="${b === S.mungBen ? 'on' : ''}">${b}</button>`).join('')}</div>
      <button class="btn w">Ghi vào sổ</button></form>` : ''}
  </div>` + search('Tìm tên người mừng…') + `<div id="list">${soMungList()}</div>`;
}

const dayGroup = s => String(s || 'Chưa xếp ngày').replace(/\s*\(.*?\)\s*/g, '').trim() || 'Khác';
const dayPeriod = s => (/\(([^)]+)\)/.exec(String(s || '')) || [])[1] || '';
const ltPeriodMin = s => {
  const p = dayPeriod(s).toLowerCase();
  if (/sáng/.test(p)) return 660;
  if (/trưa/.test(p)) return 720;
  if (/chiều/.test(p)) return 960;
  if (/tối|đêm/.test(p)) return 1260;
  return 9999;
};
const ltKey = r => {
  const dm = /(\d+)/.exec(r.ngay || ''), tm = /(\d{1,2}):(\d{2})/.exec(r.gio || '');
  return [dm ? Number(dm[1]) : 999, tm ? Number(tm[1]) * 60 + Number(tm[2]) : ltPeriodMin(r.ngay)];
};
function xeState(r) {
  const st = String(r.trang_thai || '').trim();
  if (!st || /chưa/i.test(st)) return 'todo';
  if (/đã cọc|đặt cọc|phối hợp|đang|chờ|liên hệ|dự kiến/i.test(st)) return 'dep';
  if (/đã đặt|đã chốt|đã thuê|xong|hoàn tất|\bok\b/i.test(st)) return 'ok';
  return (r.nha_xe || r.sdt) ? 'ok' : 'dep';
}
function ksState(r) {
  const st = String(r.trang_thai || '').trim();
  if (!/chưa/i.test(st) && /đã đặt|đã chốt|xong|hoàn tất|\bok\b/i.test(st)) return 'ok';
  if (/đã cọc|đặt cọc/i.test(st)) return 'dep';
  if (/đặt sớm|gấp|khẩn|hết phòng|quan trọng/i.test(st)) return 'urgent';
  return 'todo';
}
const ksRooms = r => { const m = /^\s*(\d+)\s*(phòng)?\s*$/i.exec(String(r.so_phong || '')); return m ? Number(m[1]) : 0; };

function ltItem(r) {
  const period = dayPeriod(r.ngay);
  return `<div class="item cf" data-edit="LichTrinh|${esc(r.id)}">
    <div class="lt-top">
      <span class="lt-time">${icon('clock', 'i xs')}${esc(r.gio || 'Chưa rõ giờ')}</span>
      ${period ? `<span class="tag soft">${esc(period)}</span>` : ''}
    </div>
    <div class="t">${esc(r.hoat_dong || r.ngay)}</div>
    <div class="meta">
      ${r.dia_diem ? `<span class="tag">${icon('pin', 'i xs')}${esc(r.dia_diem)}</span>` : ''}
      ${r.phu_trach ? `<span class="tag soft">${icon('user', 'i xs')}${esc(r.phu_trach)}</span>` : ''}
      ${r.sdt ? `<span class="tag b">${tel(r.sdt)}</span>` : ''}
    </div>
    ${r.ghi_chu ? `<div class="ck-note warn">${esc(r.ghi_chu)}</div>` : ''}
  </div>`;
}
function ltList() {
  const sorted = D.LichTrinh.slice().sort((a, b) => { const [ad, at] = ltKey(a), [bd, bt] = ltKey(b); return ad - bd || at - bt; });
  const allDays = [...new Set(sorted.map(r => dayGroup(r.ngay)))];
  const list = sorted.filter(r => (S.ltf === 'Tất cả' || dayGroup(r.ngay) === S.ltf) && match(r));
  if (!list.length) return empty('Chưa có lịch trình nào');
  const days = [...new Set(list.map(r => dayGroup(r.ngay)))];
  return days.map(dg => {
    const rows = list.filter(r => dayGroup(r.ngay) === dg);
    const idx = allDays.indexOf(dg) + 1;
    const periods = [...new Set(rows.map(r => dayPeriod(r.ngay)).filter(Boolean))].join(' · ');
    const folded = !S.q && S.foldLT.has(dg);
    return `<div class="ph ${folded ? 'folded' : ''}" data-fold-t="LT" data-fold-k="${esc(dg)}"><span class="n">${idx || '•'}</span><div class="sp"><div class="row" style="gap:8px"><div class="sp"><b>${esc(dg)}</b>${periods ? `<small>${esc(periods)}</small>` : ''}</div><span class="ph-cnt">${rows.length} mốc${icon('chev')}</span></div></div></div>` +
      (folded ? '' : `<div class="tl">${rows.map(ltItem).join('')}</div>`);
  }).join('');
}
function lichTrinhView() {
  const sorted = D.LichTrinh.slice().sort((a, b) => { const [ad, at] = ltKey(a), [bd, bt] = ltKey(b); return ad - bd || at - bt; });
  const allDays = [...new Set(sorted.map(r => dayGroup(r.ngay)))];
  if (S.ltf !== 'Tất cả' && !allDays.includes(S.ltf)) S.ltf = 'Tất cả';
  const cntDay = dg => sorted.filter(r => dayGroup(r.ngay) === dg).length;
  const cols = Math.min(Math.max(allDays.length, 2), 4);
  const stats = allDays.length >= 2 && allDays.length <= 4
    ? `<div class="grid" style="grid-template-columns:repeat(${cols},1fr);margin-top:10px">${allDays.map(dg => `<div class="stat tap ${S.ltf === dg ? 'on' : ''}" data-tset="ltf|${esc(dg)}"><span>${esc(dg)}</span><b>${cntDay(dg)} mốc</b></div>`).join('')}</div>`
    : `<div class="grid" style="margin-top:10px"><div class="stat"><span>Số ngày</span><b>${allDays.length}</b></div><div class="stat"><span>Có SĐT liên hệ</span><b>${sorted.filter(r => r.sdt).length}/${sorted.length}</b></div></div>`;
  return `<div class="card hero compact"><img class="art s" src="${IMG('board')}" alt="">
    <small>Kịch bản ngày cưới</small>
    <div class="big" style="font-size:30px">${sorted.length} <span style="font-size:16px;font-weight:600;opacity:.92">mốc · ${allDays.length} ngày</span></div>
    ${stats}</div>` +
    (allDays.length > 1 ? chips('ltf', [['Tất cả', `Tất cả (${sorted.length})`], ...allDays.map(dg => [dg, `${dg} (${cntDay(dg)})`])]) : '') +
    search('Tìm hoạt động, địa điểm, người phụ trách…') +
    `<div id="list">${ltList()}</div>` +
    fab('LichTrinh', S.ltf !== 'Tất cả' ? { ngay: S.ltf } : {});
}

const xeMatch = r => S.xf === 'Tất cả' ? true
  : S.xf === 'Chưa đặt' ? xeState(r) === 'todo'
  : S.xf === 'Đang lo' ? xeState(r) === 'dep'
  : xeState(r) === 'ok';
function xeItem(r) {
  const st = xeState(r), raw = String(r.trang_thai || '').trim();
  const sCls = st === 'ok' ? 's-ok' : st === 'dep' ? 's-dep' : 's-red';
  const tCls = st === 'ok' ? 'g' : st === 'dep' ? 'a' : 'r';
  const longSt = raw.length > 18;
  const stLbl = longSt ? (st === 'ok' ? 'Đã chốt' : st === 'dep' ? 'Đang lo' : 'Chưa đặt') : (raw || 'Chưa đặt');
  return `<div class="item cf ${sCls}" data-edit="XeCo|${esc(r.id)}">
    <div class="cf-top">
      <div class="t sp">${esc(r.loai_xe || 'Chưa rõ loại xe')}</div>
      <span class="tag ${tCls}" style="flex:none;white-space:nowrap">${esc(stLbl)}</span>
    </div>
    ${r.tuyen ? `<div class="sub-line">${icon('pin', 'i xs')}<span>${esc(r.tuyen)}</span></div>` : ''}
    <div class="meta">
      ${r.bien_so ? `<span class="tag">${icon('car', 'i xs')}${esc(r.bien_so)}</span>` : ''}
      ${r.nha_xe ? `<span class="tag soft">${esc(r.nha_xe)}</span>` : `<span class="tag soft" style="opacity:.7">Chưa có nhà xe</span>`}
      ${r.truong_xe ? `<span class="tag">${icon('user', 'i xs')}Trưởng xe: ${esc(r.truong_xe)}</span>` : ''}
      ${r.sdt ? `<span class="tag b">${tel(r.sdt)}</span>` : ''}
    </div>
    ${longSt ? `<div class="ck-note">${esc(raw)}</div>` : ''}
  </div>`;
}
function xeList() {
  const list = D.XeCo.filter(r => xeMatch(r) && match(r));
  return list.length ? list.map(xeItem).join('') : empty('Chưa có xe nào phù hợp');
}
function xeCoView() {
  const all = D.XeCo;
  const okN = all.filter(r => xeState(r) === 'ok').length;
  const depN = all.filter(r => xeState(r) === 'dep').length;
  const todoN = all.length - okN - depN;
  const pct = all.length ? Math.round(okN * 100 / all.length) : 0;
  const rideRows = D.Khach.filter(r => r.xe === 'Có' && r.xac_nhan !== 'Không đi');
  const ridePpl = sum(rideRows, r => num(r.so_nguoi));
  return `<div class="card hero compact"><img class="art s" src="${IMG('honeymoon')}" alt="">
    <small>Phương tiện & đưa đón</small>
    <div class="big" style="font-size:30px">${okN}<span style="font-size:20px;opacity:.82">/${all.length}</span> <span style="font-size:15px;font-weight:600;opacity:.92">xe đã chốt · ${pct}%</span></div>
    <div class="bar"><i style="width:${pct}%"></i></div>
    <div class="grid" style="grid-template-columns:1fr 1fr 1fr;margin-top:10px">
      <div class="stat tap ${S.xf === 'Chưa đặt' ? 'on' : ''}" data-tset="xf|Chưa đặt"><span>Chưa đặt</span><b>${todoN}</b></div>
      <div class="stat tap ${S.xf === 'Đang lo' ? 'on' : ''}" data-tset="xf|Đang lo"><span>Đang lo / Cọc</span><b>${depN}</b></div>
      <div class="stat tap ${S.xf === 'Đã chốt' ? 'on' : ''}" data-tset="xf|Đã chốt"><span>Đã chốt</span><b>${okN}</b></div>
    </div>
    ${rideRows.length ? `<div class="hero-link" data-go="khach|kf|Cần xe"><span>${icon('khach', 'i s')}Khách cần xe / đưa dâu: <b>${ridePpl} người</b> (${rideRows.length} nhóm)</span><span>Xem ›</span></div>` : ''}
  </div>` +
    chips('xf', [['Tất cả', `Tất cả (${all.length})`], ['Chưa đặt', `Chưa đặt (${todoN})`], ['Đang lo', `Đang lo / Cọc (${depN})`], ['Đã chốt', `Đã chốt (${okN})`]]) +
    search('Tìm loại xe, tuyến đường, nhà xe, SĐT…') +
    `<div id="list">${xeList()}</div>` +
    fab('XeCo', { trang_thai: 'Chưa đặt' });
}

const ksMatch = r => S.ksf === 'Tất cả' ? true
  : S.ksf === 'Chưa đặt' ? ['todo', 'urgent'].includes(ksState(r))
  : S.ksf === 'Đã đặt' ? ['ok', 'dep'].includes(ksState(r))
  : (r.dau_cau || 'Chưa phân đầu cầu') === S.ksf;
function ksItem(r) {
  const st = ksState(r), raw = String(r.trang_thai || '').trim();
  const sCls = st === 'ok' ? 's-ok' : st === 'dep' ? 's-dep' : st === 'urgent' ? 's-red' : '';
  const stBadge = st === 'ok' ? `<span class="tag g">Đã đặt</span>`
    : st === 'dep' ? `<span class="tag a">Đã cọc</span>`
    : st === 'urgent' ? `<span class="tag r">Ưu tiên đặt sớm</span>`
    : `<span class="tag">Chưa đặt</span>`;
  const showNote = raw && !['chưa đặt', 'đã đặt', 'đã cọc'].includes(raw.toLowerCase());
  const roomLbl = r.so_phong ? (/phòng/i.test(String(r.so_phong)) ? String(r.so_phong) : r.so_phong + ' phòng') : '';
  return `<div class="item cf ${sCls}" data-edit="KhachSan|${esc(r.id)}">
    <div class="cf-top">
      <div class="t sp">${esc(r.muc_dich || r.ten_dia_chi || 'Chưa rõ mục đích')}</div>
      ${roomLbl ? `<span class="tag b" style="flex:none;white-space:nowrap">${icon('bed', 'i xs')}${esc(roomLbl)}</span>` : `<span class="cf-empty">Chưa chốt phòng</span>`}
    </div>
    ${r.ten_dia_chi ? `<div class="sub-line">${icon('pin', 'i xs')}<span>${esc(r.ten_dia_chi)}</span></div>` : `<div class="sub-line mute">${icon('pin', 'i xs')}<span>Chưa chọn khách sạn</span></div>`}
    <div class="meta">
      ${stBadge}
      ${r.ngay ? `<span class="tag">${icon('lich', 'i xs')}${esc(r.ngay)}</span>` : ''}
      ${r.sdt ? `<span class="tag b">${tel(r.sdt)}</span>` : ''}
    </div>
    ${showNote ? `<div class="ck-note ${st === 'urgent' ? 'warn' : ''}">${esc(raw)}</div>` : ''}
  </div>`;
}
function ksList() {
  const list = D.KhachSan.filter(r => ksMatch(r) && match(r));
  if (!list.length) return empty('Chưa có khách sạn nào phù hợp');
  const groups = sortByPreferredOrder([...new Set(list.map(r => r.dau_cau || 'Chưa phân đầu cầu'))], DEF_OPTS['KhachSan.dau_cau'], 'Chưa phân đầu cầu');
  return groups.map(dc => {
    const rows = list.filter(r => (r.dau_cau || 'Chưa phân đầu cầu') === dc);
    const rooms = sum(rows, ksRooms);
    const folded = !S.q && S.foldH.has(dc);
    return `<h3 class="gh ${folded ? 'folded' : ''}" data-fold-t="H" data-fold-k="${esc(dc)}"><span class="row">${tile('house')}<span>${esc(dc)}</span></span><span class="ph-cnt">${rows.length} đoàn${rooms ? ` · ${rooms} phòng` : ''}${icon('chev')}</span></h3>` +
      (folded ? '' : rows.map(ksItem).join(''));
  }).join('');
}
function khachSanView() {
  const all = D.KhachSan;
  const dauCaus = sortByPreferredOrder([...new Set(all.map(r => r.dau_cau || 'Chưa phân đầu cầu'))], DEF_OPTS['KhachSan.dau_cau'], 'Chưa phân đầu cầu');
  if (!['Tất cả', 'Chưa đặt', 'Đã đặt', ...dauCaus].includes(S.ksf)) S.ksf = 'Tất cả';
  const bookedN = all.filter(r => ['ok', 'dep'].includes(ksState(r))).length;
  const todoN = all.length - bookedN;
  const totalRooms = sum(all, ksRooms);
  const pct = all.length ? Math.round(bookedN * 100 / all.length) : 0;
  const cols = Math.min(Math.max(dauCaus.length, 2), 3);
  const dcStats = dauCaus.length
    ? `<div class="grid" style="grid-template-columns:repeat(${cols},1fr);margin-top:10px">${dauCaus.map(dc => {
      const rs = all.filter(r => (r.dau_cau || 'Chưa phân đầu cầu') === dc), rm = sum(rs, ksRooms);
      return `<div class="stat tap ${S.ksf === dc ? 'on' : ''}" data-tset="ksf|${esc(dc)}"><span>${esc(dc)}</span><b>${rs.length} đoàn${rm ? ` · ${rm}p` : ''}</b></div>`;
    }).join('')}</div>`
    : '';
  return `<div class="card hero compact"><img class="art s" src="${IMG('house')}" alt="">
    <small>Lưu trú các đầu cầu</small>
    <div class="big" style="font-size:30px">${bookedN}<span style="font-size:20px;opacity:.82">/${all.length}</span> <span style="font-size:15px;font-weight:600;opacity:.92">đoàn đã đặt${totalRooms ? ` · ${totalRooms} phòng` : ''}</span></div>
    <div class="bar"><i style="width:${pct}%"></i></div>
    ${dcStats}</div>` +
    chips('ksf', [['Tất cả', `Tất cả (${all.length})`], ...dauCaus.map(dc => [dc, `${dc} (${all.filter(r => (r.dau_cau || 'Chưa phân đầu cầu') === dc).length})`]), ['Chưa đặt', `Chưa đặt (${todoN})`], ...(bookedN ? [['Đã đặt', `Đã đặt (${bookedN})`]] : [])]) +
    search('Tìm đầu cầu, khách sạn, ghi chú…') +
    `<div id="list">${ksList()}</div>` +
    fab('KhachSan', !['Tất cả', 'Chưa đặt', 'Đã đặt'].includes(S.ksf) ? { dau_cau: S.ksf } : {});
}

function lichList() {
  return S.lsub === 'Lịch trình' ? ltList() : S.lsub === 'Xe cộ' ? xeList() : ksList();
}
function lich() {
  const nav = seg('lsub', ['Lịch', 'Lịch trình', 'Xe cộ', 'Khách sạn']);
  if (S.lsub === 'Lịch') return nav + cal();
  if (S.lsub === 'Lịch trình') return nav + lichTrinhView();
  if (S.lsub === 'Xe cộ') return nav + xeCoView();
  return nav + khachSanView();
}

// Giữ ngày đang chọn (S.cd) luôn đồng bộ với tháng đang xem (S.cm)
function setCalMonth(cm) {
  S.cm = cm;
  const y = INT(cm / 12), mo = cm % 12, prefix = `${y}-${pad(mo + 1)}-`;
  if (S.cd && S.cd.startsWith(prefix)) return;
  const today = iso(new Date()), wd = isoOf(cfg('ngay_cuoi'));
  S.cd = today.startsWith(prefix) ? today : (wd && wd.startsWith(prefix)) ? wd : `${prefix}01`;
}
// Việc và khoản chi có ngày cụ thể (dd/mm/yyyy hoặc yyyy-mm-dd) -> { 'yyyy-mm-dd': [...] }
function events() {
  const E = {}, add = (k, x) => k && (E[k] = E[k] || []).push(x);
  for (const r of D.Checklist) add(dayKey(r.deadline), { r, done: r.trang_thai === 'Đã xong' });
  for (const r of D.ChiPhi) add(dayKey(r.moc_chi), { r, chi: true, done: r.ben_chi === 'Đã chi' || r.ben_chi === 'Bố mẹ lo' });
  return E;
}
function cal() {
  const y = INT(S.cm / 12), mo = S.cm % 12, lead = (new Date(y, mo, 1).getDay() + 6) % 7, n = new Date(y, mo + 1, 0).getDate();
  const E = events(), today = iso(new Date()), wd = isoOf(cfg('ngay_cuoi')), L1 = lunar(new Date(y, mo, 1)), L2 = lunar(new Date(y, mo, n));
  const cells = Array.from({ length: Math.ceil((lead + n) / 7) * 7 }, (_, i) => {
    const d = new Date(y, mo, i - lead + 1), k = iso(d), L = lunar(d), ev = E[k] || [];
    const dot = !ev.length ? '' : ev.every(e => e.done) ? 'g' : k < today ? 'r' : '';
    const cls = [d.getMonth() !== mo && 'out', d.getDay() === 0 && 'cn', L.d === 1 && 'l1', k === today && 'now', k === S.cd && 'sel', k === wd && 'wed', hoangDao(d).good && 'hd'].filter(Boolean).join(' ');
    return `<button class="${cls}" data-day="${k}" aria-label="${dmy(d)}, ${alStr(d)}"><b>${d.getDate()}</b><small>${L.d === 1 ? `${L.d}/${L.m}${L.leap ? 'n' : ''}` : L.d}</small>${ev.length ? `<i class="${dot}"></i>` : ''}</button>`;
  }).join('');
  const sd = new Date(S.cd + 'T00:00'), SL = lunar(sd), ev = E[S.cd] || [], isWed = S.cd === wd;
  const monthOnly = D.Checklist.filter(r => !dayKey(r.deadline) && dl(r.deadline) === S.cm);
  const monthChi = D.ChiPhi.filter(r => !dayKey(r.moc_chi) && dl(r.moc_chi) === S.cm);
  const foldV = S.foldL.has('v'), foldC = S.foldL.has('c');
  const navChips = `${S.cm !== nowIdx() || S.cd !== today ? `<button class="chip" data-cal="today">Hôm nay</button>` : ''}${wd ? `<button class="chip ${isWed ? 'on' : ''}" data-cal="wd">♥ Ngày cưới</button>` : ''}`;
  return `<div class="card cal" id="calBox">
    <div class="cal-h"><button class="ib" data-cal="-1" aria-label="Tháng trước">${icon('prev')}</button>
      <button type="button" class="cal-pick sp" data-calpick aria-label="Chọn tháng năm"><b>Tháng ${mo + 1}/${y}</b><small>ÂL tháng ${L1.m}${L1.m !== L2.m ? '–' + L2.m : ''} · năm ${yearName(L2.y)}</small></button>
      <button class="ib" data-cal="1" aria-label="Tháng sau">${icon('next')}</button></div>
    ${navChips ? `<div class="chips" style="justify-content:center;padding-bottom:8px">${navChips}</div>` : ''}
    <div class="cg">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((w, i) => `<span class="wd ${i === 6 ? 'cn' : ''}">${w}</span>`).join('')}${cells}</div>
    <div class="lg"><span><i style="background:var(--green)"></i>Đã xong</span><span><i></i>Có việc</span><span><i style="background:var(--red)"></i>Quá hạn</span><span><i style="background:#bfe5c9"></i>Ngày hoàng đạo</span></div></div>
  <div class="card day-card ${isWed ? 'wed-card' : ''}">
    <div class="day-hd">
      ${tile(isWed ? 'heart' : 'calendar')}
      <div class="sp"><b>${wdLong(sd)}, ${dmy(sd)}</b><small>${alStr(sd)} · ngày ${dayName(SL.jd)} · năm ${yearName(SL.y)}</small></div>
      ${isWed ? `<span class="tag r">♥ Ngày cưới</span>` : S.cd === today ? `<span class="tag soft">Hôm nay</span>` : ''}
    </div>
    <div class="day-tags">${xemNgay(sd)}</div>
    ${ev.length ? '' : `<div class="day-hint">Chưa có việc hay khoản chi nào vào ngày này</div>`}
    <div class="day-ft">
      <button class="btn o" data-new="Checklist" data-def='${esc(JSON.stringify({ trang_thai: 'Chưa làm', uu_tien: 'Trung bình', deadline: dmy(sd) }))}'>${icon('plus', 'i s')}Thêm việc</button>
      ${isWed ? '' : `<button class="btn o" data-act="setwd">${wd ? 'Đổi ngày cưới' : '♥ Chọn ngày cưới'}</button>`}
    </div>
  </div>
  ${ev.map(({ r, chi }) => chi ? chiItem(r) : viecItem(r)).join('')}
  ${monthOnly.length ? `<h3 class="gh ${foldV ? 'folded' : ''}" data-fold-t="L" data-fold-k="v"><span class="row">${tile('todo')}<span>Việc hạn trong tháng ${mo + 1}/${y}</span></span><span class="ph-cnt">${monthOnly.length} việc${icon('chev')}</span></h3>${foldV ? '' : `<div class="ck-sheet">${monthOnly.map(viecItem).join('')}</div>`}` : ''}
  ${monthChi.length ? `<h3 class="gh ${foldC ? 'folded' : ''}" data-fold-t="L" data-fold-k="c"><span class="row">${tile('coin')}<span>Khoản chi tháng ${mo + 1}/${y}</span></span><span class="ph-cnt">${monthChi.length} khoản${icon('chev')}</span></h3>${foldC ? '' : monthChi.map(chiItem).join('')}` : ''}`;
}

