// ---------- Thiệp đếm ngược kỷ niệm (4 mẫu nghệ thuật · 9:16 & 1:1) ----------
const storyImgCache = {};
let storyGrainCache = null;
function loadStoryMascot(customName = '') {
  let name = customName;
  if (!name) {
    try {
      if (typeof getRoseState === 'function' && typeof getActiveRoseLook === 'function') {
        const rs = getRoseState();
        name = getActiveRoseLook(rs).chapter.img;
      }
    } catch {}
  }
  name = name || 'mascot/wave';
  if (storyImgCache[name]) return Promise.resolve(storyImgCache[name]);
  return new Promise(res => {
    const img = new Image();
    img.onload = () => { storyImgCache[name] = img; res(img); };
    img.onerror = () => res(null);
    img.src = IMG(name);
  });
}
// Vẽ mascot giữ NGUYÊN tỉ lệ ảnh (không bóp méo) + đổ bóng mềm cho nổi trên nền giấy thiệp
function drawMascotFit(ctx, img, cx, cy, box, wide = 1.45, anchor = 'c') {
  const a = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
  let w = box, h = box;
  if (a > 1.15) { w = box * wide; h = w / a; }
  else if (a < 0.87) { h = box; w = h * a; }
  const x = anchor === 'r' ? cx + box / 2 - w : anchor === 'l' ? cx - box / 2 : cx - w / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(92,38,46,0.18)';
  ctx.shadowBlur = Math.max(8, box * 0.1);
  ctx.shadowOffsetY = Math.max(3, box * 0.04);
  ctx.drawImage(img, x, cy - h / 2, w, h);
  ctx.restore();
}function getStoryGrain(ctx, dark) {
  const key = dark ? 'd' : 'l';
  storyGrainCache = storyGrainCache || {};
  if (storyGrainCache[key]) return storyGrainCache[key];
  const g = document.createElement('canvas');
  g.width = g.height = 160;
  const x = g.getContext('2d');
  let s = 1337;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 900; i++) {
    const a = (dark ? 0.042 : 0.036) * rnd();
    x.fillStyle = dark ? `rgba(255,244,228,${a.toFixed(3)})` : `rgba(82,52,38,${a.toFixed(3)})`;
    x.fillRect(rnd() * 160, rnd() * 160, 1.4, 1.4);
  }
  // Thêm sợi giấy cotton cực mảnh
  for (let i = 0; i < 24; i++) {
    x.strokeStyle = dark ? 'rgba(255,246,232,0.025)' : 'rgba(110,80,58,0.028)';
    x.lineWidth = 0.7;
    const fx = rnd() * 160, fy = rnd() * 160, ang = rnd() * Math.PI * 2, len = 6 + rnd() * 12;
    x.beginPath(); x.moveTo(fx, fy); x.lineTo(fx + Math.cos(ang) * len, fy + Math.sin(ang) * len); x.stroke();
  }
  return (storyGrainCache[key] = ctx.createPattern(g, 'repeat'));
}
function rrect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}
function notchedRectPath(ctx, x, y, w, h, n) {
  // Khung thiệp cao cấp khoét góc cung tròn hướng vào trong
  ctx.beginPath();
  ctx.moveTo(x + n, y);
  ctx.lineTo(x + w - n, y);
  ctx.arc(x + w, y, n, Math.PI, Math.PI / 2, true);
  ctx.lineTo(x + w, y + h - n);
  ctx.arc(x + w, y + h, n, -Math.PI / 2, Math.PI, true);
  ctx.lineTo(x + n, y + h);
  ctx.arc(x, y + h, n, 0, -Math.PI / 2, true);
  ctx.lineTo(x, y + n);
  ctx.arc(x, y, n, Math.PI / 2, 0, true);
  ctx.closePath();
}
function archPath(ctx, x, y, w, h, archR, botR) {
  const rx = w / 2;
  const ry = Math.min(archR, h - botR);
  ctx.beginPath();
  ctx.moveTo(x, y + ry);
  ctx.ellipse(x + rx, y + ry, rx, ry, 0, Math.PI, 0, false);
  ctx.lineTo(x + w, y + h - botR);
  ctx.arcTo(x + w, y + h, x + w - botR, y + h, botR);
  ctx.lineTo(x + botR, y + h);
  ctx.arcTo(x, y + h, x, y + h - botR, botR);
  ctx.closePath();
}
function makeFoilGrad(ctx, x1, y1, x2, y2, stops) {
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  const pos = [0, 0.28, 0.52, 0.78, 1];
  (stops || ['#9d7540', '#dfbe88', '#b88c52', '#ebd0a2', '#8f6736']).forEach((c, i) => g.addColorStop(pos[i] ?? 1, c));
  return g;
}
function drawTrackedText(ctx, text, cx, y, gap, align = 'center') {
  const chars = [...String(text || '')];
  if (!chars.length) return 0;
  const ws = chars.map(c => ctx.measureText(c).width);
  const total = ws.reduce((a, b) => a + b, 0) + gap * (chars.length - 1);
  let x = align === 'left' ? cx : align === 'right' ? cx - total : cx - total / 2;
  ctx.save();
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], x, y);
    x += ws[i] + gap;
  }
  ctx.restore();
  return total;
}
function drawWrapped(ctx, text, cx, y, maxW, lh, maxLines = 3) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const w of words) {
    const t = line ? line + ' ' + w : w;
    if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; }
    else line = t;
  }
  if (line) lines.push(line);
  const shown = lines.slice(0, maxLines);
  shown.forEach((l, i) => ctx.fillText(l, cx, y + i * lh));
  return shown.length;
}
function fitTextSize(ctx, text, fontFn, startSize, minSize, maxW) {
  let s = startSize;
  while (s > minSize) {
    ctx.font = fontFn(s);
    if (ctx.measureText(text).width <= maxW) break;
    s -= 2;
  }
  return s;
}
function drawSpark(ctx, cx, cy, s, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - s);
  ctx.quadraticCurveTo(cx, cy, cx + s, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy + s);
  ctx.quadraticCurveTo(cx, cy, cx - s, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy - s);
  ctx.fill();
  ctx.restore();
}
// Dùng cho mẫu Vòm hoa sảnh tiệc, Thiệp vòm mỹ thuật và thẻ dresscode (08-san-khau-hoa-tiet.js)
function drawRingsEmblem(ctx, cx, cy, r, c1, c2) {
  ctx.save();
  ctx.lineWidth = Math.max(2.2, r * 0.095);
  ctx.strokeStyle = c1;
  ctx.beginPath(); ctx.arc(cx - r * 0.3, cy + r * 0.14, r * 0.44, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = c2;
  ctx.beginPath(); ctx.arc(cx + r * 0.3, cy + r * 0.14, r * 0.44, 0, Math.PI * 2); ctx.stroke();
  drawSpark(ctx, cx, cy - r * 0.48, r * 0.28, c1);
  ctx.restore();
}
function drawHeart(ctx, cx, cy, s, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.25);
  ctx.bezierCurveTo(s * 0.58, -s * 0.55, s * 1.25, s * 0.08, 0, s * 0.95);
  ctx.bezierCurveTo(-s * 1.25, s * 0.08, -s * 0.58, -s * 0.55, 0, s * 0.25);
  ctx.fill();
  ctx.restore();
}

// Ánh nắng xuyên tán lá (sunlight gobo) tạo chiều sâu như ảnh chụp flatlay thiệp cưới thật
function drawSunlightShadow(ctx, W, H, dark) {
  ctx.save();
  // Tia nắng ấm chéo nhẹ từ góc trên trái xuống
  const beam = ctx.createLinearGradient(0, 0, W * 0.9, H * 0.85);
  if (dark) {
    beam.addColorStop(0, 'rgba(255,228,186,0.09)');
    beam.addColorStop(0.42, 'rgba(255,220,175,0.03)');
    beam.addColorStop(1, 'rgba(0,0,0,0.18)');
  } else {
    beam.addColorStop(0, 'rgba(255,248,232,0.34)');
    beam.addColorStop(0.45, 'rgba(255,242,220,0.06)');
    beam.addColorStop(1, 'rgba(95,62,42,0.06)');
  }
  ctx.fillStyle = beam;
  ctx.fillRect(0, 0, W, H);

  // Bóng tán lá mềm góc trên phải & dưới trái
  const drawFrond = (ox, oy, ang, sc) => {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(ang);
    ctx.scale(sc, sc);
    if ('filter' in ctx) ctx.filter = 'blur(24px)';
    ctx.fillStyle = dark ? 'rgba(0,0,0,0.22)' : 'rgba(84,54,36,0.055)';
    for (let i = 0; i < 6; i++) {
      const y = i * 56 - 140;
      const len = 180 + (i % 2) * 55;
      ctx.beginPath();
      ctx.ellipse(len * 0.5, y, len * 0.52, 24, (i - 2.5) * 0.14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };
  drawFrond(W - 60, 120, 2.5, W / 1080);
  drawFrond(60, H - 140, -0.55, W / 1080);
  ctx.restore();
}

// Nhẫn đôi 3D đan lồng thật (có đoạn trên/dưới, vát ánh kim & hạt kim cương lấp lánh)
function drawInterlockingRings(ctx, cx, cy, size, TH) {
  ctx.save();
  const r = size;
  const dx = r * 0.44;
  const rx = r * 0.62, ry = r * 0.54;
  const thick = Math.max(3.6, r * 0.165);
  const foil = TH.foil || ['#9d7540', '#dfbe88', '#b88c52', '#ebd0a2', '#8f6736'];

  const drawSingleBand = (bx, by, rot, bandThick, withShadow = true) => {
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(rot);

    // Đổ bóng lên giấy
    if (withShadow) {
      ctx.save();
      ctx.shadowColor = TH.dark ? 'rgba(0,0,0,0.48)' : 'rgba(66,40,22,0.24)';
      ctx.shadowBlur = r * 0.22;
      ctx.shadowOffsetY = r * 0.1;
      ctx.strokeStyle = 'rgba(0,0,0,0.01)';
      ctx.lineWidth = bandThick;
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // Viền vát tối tạo độ dày 3D
    ctx.strokeStyle = foil[4];
    ctx.lineWidth = bandThick + 1.8;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();

    // Thân nhẫn ánh kim chuyển sắc 5 điểm
    const mg = makeFoilGrad(ctx, -rx, -ry, rx, ry, foil);
    ctx.strokeStyle = mg;
    ctx.lineWidth = bandThick;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();

    // Đường bắt sáng specular tinh tế trên thân nhẫn
    const hi = ctx.createLinearGradient(-rx, -ry, rx * 0.6, ry * 0.6);
    hi.addColorStop(0, 'rgba(255,252,240,0.88)');
    hi.addColorStop(0.35, 'rgba(255,250,235,0.22)');
    hi.addColorStop(0.7, 'rgba(255,252,240,0.68)');
    hi.addColorStop(1, 'rgba(255,252,240,0)');
    ctx.strokeStyle = hi;
    ctx.lineWidth = Math.max(1.2, bandThick * 0.28);
    ctx.beginPath(); ctx.ellipse(-0.6, -0.8, rx - bandThick * 0.12, ry - bandThick * 0.12, 0, 0, Math.PI * 2); ctx.stroke();

    // Đường bóng mặt trong nhẫn
    ctx.strokeStyle = 'rgba(40,22,12,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(0, 0, rx - bandThick * 0.45, ry - bandThick * 0.45, 0, 0, Math.PI * 2); ctx.stroke();

    ctx.restore();
  };

  // 1. Vẽ nhẫn trái (nhẫn nam hơi dày hơn một chút)
  drawSingleBand(cx - dx, cy + r * 0.08, -0.28, thick * 1.08, true);
  // 2. Vẽ nhẫn phải (nhẫn nữ mảnh thanh lịch)
  drawSingleBand(cx + dx, cy + r * 0.08, 0.28, thick * 0.92, true);
  // 3. Đan lồng thật: vẽ đè lại phần giao điểm PHÍA TRÊN của nhẫn trái để 2 nhẫn móc vào nhau
  ctx.save();
  ctx.beginPath();
  ctx.rect(cx - r * 0.35, cy - r * 0.72, r * 0.7, r * 0.78);
  ctx.clip();
  drawSingleBand(cx - dx, cy + r * 0.08, -0.28, thick * 1.08, false);
  ctx.restore();

  // 4. Viên kim cương giác cắt đính trên đỉnh nhẫn nữ
  const dmx = cx + dx + r * 0.12;
  const dmy = cy - ry + r * 0.02;
  const ds = r * 0.26;
  ctx.save();
  ctx.translate(dmx, dmy);
  ctx.rotate(0.24);
  // Ổ chấu vàng đỡ đá
  ctx.fillStyle = foil[1];
  ctx.beginPath();
  ctx.moveTo(-ds * 0.48, ds * 0.36);
  ctx.lineTo(ds * 0.48, ds * 0.36);
  ctx.lineTo(ds * 0.28, ds * 0.72);
  ctx.lineTo(-ds * 0.28, ds * 0.72);
  ctx.closePath();
  ctx.fill();
  // Hình thoi kim cương đa giác cắt
  ctx.shadowColor = 'rgba(255,255,255,0.65)';
  ctx.shadowBlur = ds * 0.9;
  // Nửa dưới (pavilion)
  ctx.fillStyle = '#e7eff8';
  ctx.beginPath();
  ctx.moveTo(-ds * 0.78, 0);
  ctx.lineTo(ds * 0.78, 0);
  ctx.lineTo(0, ds * 0.62);
  ctx.closePath();
  ctx.fill();
  // Mảng tối tạo giác cắt
  ctx.fillStyle = '#c8d6e8';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(ds * 0.78, 0);
  ctx.lineTo(0, ds * 0.62);
  ctx.closePath();
  ctx.fill();
  // Đỉnh phẳng (crown/table) sáng trắng
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(-ds * 0.78, 0);
  ctx.lineTo(-ds * 0.42, -ds * 0.46);
  ctx.lineTo(ds * 0.42, -ds * 0.46);
  ctx.lineTo(ds * 0.78, 0);
  ctx.closePath();
  ctx.fill();
  // Viền kim cương sắc nét
  ctx.strokeStyle = 'rgba(130,150,175,0.55)';
  ctx.lineWidth = Math.max(0.8, r * 0.024);
  ctx.beginPath();
  ctx.moveTo(-ds * 0.78, 0); ctx.lineTo(-ds * 0.42, -ds * 0.46); ctx.lineTo(ds * 0.42, -ds * 0.46);
  ctx.lineTo(ds * 0.78, 0); ctx.lineTo(0, ds * 0.62); ctx.closePath();
  ctx.moveTo(-ds * 0.78, 0); ctx.lineTo(ds * 0.78, 0);
  ctx.moveTo(-ds * 0.42, -ds * 0.46); ctx.lineTo(0, ds * 0.62);
  ctx.moveTo(ds * 0.42, -ds * 0.46); ctx.lineTo(0, ds * 0.62);
  ctx.stroke();
  ctx.restore();

  // Tia sáng lấp lánh trên đỉnh kim cương
  drawSpark(ctx, dmx + ds * 0.55, dmy - ds * 0.58, ds * 0.85, '#fffdf7');
  drawSpark(ctx, cx, cy - r * 0.62, r * 0.14, foil[1]);
  ctx.restore();
}

// Con dấu sáp nổi 3D (Wax Seal) có viền sáp chảy hữu cơ & chữ lồng dập chìm
function drawWaxSeal(ctx, cx, cy, r, monogram, TH) {
  ctx.save();
  ctx.translate(cx, cy);
  const wax = TH.wax || ['#c93152', '#9b1836', '#660b20'];
  const waxInk = TH.waxInk || '#f7e4c5';

  // Đường viền sáp chảy bất đối xứng tự nhiên
  const traceOrganic = (rad, seed = 0) => {
    const pts = 96;
    ctx.beginPath();
    for (let i = 0; i <= pts; i++) {
      const a = (i / pts) * Math.PI * 2;
      const wobble = 1
        + 0.044 * Math.sin(3 * a + 0.5 + seed)
        + 0.032 * Math.cos(5 * a - 0.9 + seed)
        + 0.021 * Math.sin(7 * a + 1.4)
        + 0.013 * Math.cos(11 * a - 0.3);
      const px = Math.cos(a) * rad * wobble;
      const py = Math.sin(a) * rad * wobble;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
  };

  // Đổ bóng mềm xuống mặt giấy
  ctx.save();
  ctx.shadowColor = TH.dark ? 'rgba(0,0,0,0.56)' : 'rgba(54,18,22,0.34)';
  ctx.shadowBlur = r * 0.36;
  ctx.shadowOffsetX = r * 0.05;
  ctx.shadowOffsetY = r * 0.15;
  const gBase = ctx.createRadialGradient(-r * 0.32, -r * 0.34, r * 0.08, 0, 0, r * 1.12);
  gBase.addColorStop(0, wax[0]);
  gBase.addColorStop(0.55, wax[1]);
  gBase.addColorStop(1, wax[2]);
  ctx.fillStyle = gBase;
  traceOrganic(r);
  ctx.fill();
  ctx.restore();

  // Gờ sáp chảy nổi bắt sáng quanh viền ngoài
  ctx.save();
  traceOrganic(r * 0.93);
  const rimGrad = ctx.createLinearGradient(-r, -r, r, r);
  rimGrad.addColorStop(0, 'rgba(255,244,230,0.34)');
  rimGrad.addColorStop(0.45, 'rgba(255,244,230,0.03)');
  rimGrad.addColorStop(1, 'rgba(20,4,8,0.32)');
  ctx.strokeStyle = rimGrad;
  ctx.lineWidth = r * 0.11;
  ctx.stroke();
  ctx.restore();

  // Lòng dấu đồng ép sâu vào sáp (bể tròn chìm có bevel trên/dưới)
  const inR = r * 0.72;
  ctx.save();
  const pitGrad = ctx.createRadialGradient(r * 0.18, r * 0.22, inR * 0.1, 0, 0, inR * 1.1);
  pitGrad.addColorStop(0, wax[1]);
  pitGrad.addColorStop(0.78, wax[1]);
  pitGrad.addColorStop(1, wax[2]);
  ctx.fillStyle = pitGrad;
  ctx.beginPath(); ctx.arc(0, 0, inR, 0, Math.PI * 2); ctx.fill();

  // Bóng đổ gờ trên-trái (tạo cảm giác ép lõm)
  ctx.strokeStyle = 'rgba(25,4,8,0.44)';
  ctx.lineWidth = Math.max(2, r * 0.045);
  ctx.beginPath(); ctx.arc(0, 0, inR, Math.PI * 0.85, Math.PI * 1.9); ctx.stroke();
  // Ánh sáng gờ dưới-phải
  ctx.strokeStyle = 'rgba(255,238,218,0.32)';
  ctx.lineWidth = Math.max(1.8, r * 0.036);
  ctx.beginPath(); ctx.arc(0, 0, inR, -Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();

  // Vòng chấm bi filigree tinh xảo bên trong lòng dấu
  const dotR = inR * 0.86;
  ctx.fillStyle = waxInk;
  ctx.globalAlpha = 0.52;
  const dots = 36;
  for (let i = 0; i < dots; i++) {
    const a = (i / dots) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * dotR, Math.sin(a) * dotR, Math.max(1.1, r * 0.017), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Chữ lồng dập nổi ánh kim (hoặc trái tim nhỏ nếu không có tên)
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (monogram) {
    const fz = Math.round(r * 0.56);
    ctx.font = `italic 600 ${fz}px "Playfair Display",Georgia,serif`;
    // Bóng dập chìm
    ctx.fillStyle = 'rgba(22,4,8,0.48)';
    ctx.fillText(monogram, -1.2, -1.2);
    // Viền sáng bắt góc
    ctx.fillStyle = 'rgba(255,248,236,0.32)';
    ctx.fillText(monogram, 1.2, 1.4);
    // Chữ ánh kim chính
    ctx.fillStyle = waxInk;
    ctx.fillText(monogram, 0, 1);
  } else {
    drawHeart(ctx, 0, -r * 0.26, r * 0.42, waxInk);
  }
  ctx.restore();
  ctx.restore();
}

// Nhành hoa lá khắc nét tinh tế kết hợp mảng màu nước nhẹ (bất đối xứng tự nhiên)
function drawLuxuryBotanical(ctx, x, y, scale, rot, flipX, TH, alpha = 0.72) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(flipX ? -scale : scale, scale);
  ctx.globalAlpha = alpha;
  const lineCol = TH.gold;
  const washCol = TH.botanicalWash || (TH.dark ? 'rgba(242,216,174,0.16)' : 'rgba(196,154,116,0.15)');

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Thân cành uốn lượn mềm mại
  ctx.strokeStyle = lineCol;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(38, 62, 62, 152, 48, 265);
  ctx.stroke();

  // Nhánh phụ mảnh
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(32, 62);
  ctx.quadraticCurveTo(86, 86, 128, 126);
  ctx.stroke();

  const drawLeaf = (lx, ly, ang, len, wid) => {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.28, -wid, len * 0.76, -wid * 0.72, len, 0);
    ctx.bezierCurveTo(len * 0.76, wid * 0.72, len * 0.28, wid, 0, 0);
    ctx.closePath();
    ctx.fillStyle = washCol;
    ctx.fill();
    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 1.45;
    ctx.stroke();
    // Gân lá mảnh ở giữa
    ctx.globalAlpha *= 0.65;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(len * 0.08, 0);
    ctx.quadraticCurveTo(len * 0.5, -wid * 0.08, len * 0.86, 0);
    ctx.stroke();
    ctx.restore();
  };

  // Các lá lệch nhịp tự nhiên
  drawLeaf(22, 34, -0.42, 68, 18);
  drawLeaf(36, 72, 2.55, 62, 17);
  drawLeaf(46, 114, -0.22, 74, 20);
  drawLeaf(52, 156, 2.38, 66, 17);
  drawLeaf(55, 198, 0.14, 58, 15);
  drawLeaf(51, 232, 2.15, 48, 13);
  drawLeaf(48, 264, 1.48, 46, 12);
  // Lá trên nhánh phụ
  drawLeaf(76, 86, -0.58, 52, 13);
  drawLeaf(104, 108, 0.42, 48, 12);

  // Nụ hoa / hạt ngọc nhỏ điểm xuyết
  const buds = [[132, 129, 5.2], [96, 52, 4.0], [18, 132, 4.2], [92, 192, 3.8], [26, 224, 3.4]];
  for (const [bx, by, br] of buds) {
    ctx.fillStyle = TH.petal || washCol;
    ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = lineCol; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}

// Đường phân cách mảnh mờ dần hai đầu kèm họa tiết cánh hoa ở giữa
function drawFiligreeDivider(ctx, cx, cy, halfW, TH) {
  ctx.save();
  const gL = ctx.createLinearGradient(cx - halfW, cy, cx - 22, cy);
  gL.addColorStop(0, 'transparent');
  gL.addColorStop(0.35, TH.frame);
  gL.addColorStop(1, TH.gold);
  ctx.strokeStyle = gL;
  ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.moveTo(cx - halfW, cy); ctx.lineTo(cx - 24, cy); ctx.stroke();

  const gR = ctx.createLinearGradient(cx + 22, cy, cx + halfW, cy);
  gR.addColorStop(0, TH.gold);
  gR.addColorStop(0.65, TH.frame);
  gR.addColorStop(1, 'transparent');
  ctx.strokeStyle = gR;
  ctx.beginPath(); ctx.moveTo(cx + 24, cy); ctx.lineTo(cx + halfW, cy); ctx.stroke();

  // Họa tiết kim cương nhỏ + 2 chấm bi
  drawSpark(ctx, cx, cy, 11, TH.gold);
  ctx.fillStyle = TH.gold;
  ctx.beginPath(); ctx.arc(cx - 19, cy, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + 19, cy, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// Vòng trái tim vẽ tay khoanh tròn ngày cưới trên Lịch Save the Date
function drawHandHeartCircle(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.translate(cx, cy);
  // Lớp tô hồng/vàng nhạt dịu sau con số
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.14;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.96, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Nét bút vẽ trái tim tự nhiên hơi nghiêng
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(3, r * 0.115);
  ctx.beginPath();
  ctx.moveTo(r * 0.04, -r * 0.72);
  ctx.bezierCurveTo(r * 0.62, -r * 1.24, r * 1.46, -r * 0.42, r * 1.05, r * 0.36);
  ctx.bezierCurveTo(r * 0.76, r * 0.88, r * 0.18, r * 1.15, -r * 0.06, r * 1.22);
  ctx.bezierCurveTo(-r * 0.44, r * 1.04, -r * 1.16, r * 0.64, -r * 1.14, -r * 0.12);
  ctx.bezierCurveTo(-r * 1.12, -r * 0.96, -r * 0.36, -r * 1.22, r * 0.14, -r * 0.62);
  ctx.stroke();

  // Nét vẽ thứ hai mảnh hơn tạo hiệu ứng bút mực viết tay
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = Math.max(1.5, r * 0.05);
  ctx.beginPath();
  ctx.moveTo(-r * 0.08, -r * 0.78);
  ctx.bezierCurveTo(r * 0.56, -r * 1.32, r * 1.52, -r * 0.36, r * 0.98, r * 0.42);
  ctx.stroke();
  ctx.restore();
}

// Băng dính giấy mờ (Washi tape) dán góc trên ảnh Polaroid
function drawWashiTape(ctx, cx, cy, w, h, rot, dark) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.fillStyle = dark ? 'rgba(246,232,208,0.42)' : 'rgba(232,208,176,0.58)';
  ctx.strokeStyle = dark ? 'rgba(255,248,236,0.22)' : 'rgba(184,150,112,0.32)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 4, -h / 2);
  ctx.lineTo(w / 2 - 2, -h / 2 + 1);
  // Mép xé tay răng cưa mềm bên phải
  for (let i = 0; i < 6; i++) {
    const y = -h / 2 + (h / 6) * (i + 0.5);
    ctx.lineTo(w / 2 + (i % 2 ? -5 : 3), y);
  }
  ctx.lineTo(w / 2 - 4, h / 2);
  ctx.lineTo(-w / 2 + 2, h / 2 - 1);
  // Mép xé tay bên trái
  for (let i = 5; i >= 0; i--) {
    const y = -h / 2 + (h / 6) * (i + 0.5);
    ctx.lineTo(-w / 2 + (i % 2 ? 5 : -3), y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Sọc vân giấy mờ trên băng dính
  ctx.strokeStyle = 'rgba(255,255,255,0.26)';
  ctx.lineWidth = 1;
  for (let sx = -w / 2 + 18; sx < w / 2 - 12; sx += 18) {
    ctx.beginPath(); ctx.moveTo(sx, -h / 2 + 3); ctx.lineTo(sx - 6, h / 2 - 3); ctx.stroke();
  }
  ctx.restore();
}

// Tem thư bưu chính có răng cưa thật + Dấu bưu điện đóng ngày cưới
function drawPostageStampAndCancel(ctx, cx, cy, w, h, dateObj, TH) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(0.06);

  // Vẽ đường răng cưa thật (khuyết bán nguyệt đều 4 cạnh) kèm bóng đổ trực tiếp
  const holeR = 5.4, step = 16;
  const topN = Math.max(4, Math.round(w / step));
  const sideN = Math.max(4, Math.round(h / step));
  const dx = w / topN, dy = h / sideN;
  const traceScallop = () => {
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    for (let i = 0; i < topN; i++) {
      const sx = -w / 2 + i * dx;
      ctx.lineTo(sx + dx * 0.25, -h / 2);
      ctx.arc(sx + dx * 0.5, -h / 2, holeR * 0.65, Math.PI, 0, true);
      ctx.lineTo(sx + dx, -h / 2);
    }
    for (let i = 0; i < sideN; i++) {
      const sy = -h / 2 + i * dy;
      ctx.lineTo(w / 2, sy + dy * 0.25);
      ctx.arc(w / 2, sy + dy * 0.5, holeR * 0.65, -Math.PI / 2, Math.PI / 2, true);
      ctx.lineTo(w / 2, sy + dy);
    }
    for (let i = topN - 1; i >= 0; i--) {
      const sx = -w / 2 + i * dx;
      ctx.lineTo(sx + dx * 0.75, h / 2);
      ctx.arc(sx + dx * 0.5, h / 2, holeR * 0.65, 0, Math.PI, true);
      ctx.lineTo(sx, h / 2);
    }
    for (let i = sideN - 1; i >= 0; i--) {
      const sy = -h / 2 + i * dy;
      ctx.lineTo(-w / 2, sy + dy * 0.75);
      ctx.arc(-w / 2, sy + dy * 0.5, holeR * 0.65, Math.PI / 2, -Math.PI / 2, true);
      ctx.lineTo(-w / 2, sy);
    }
    ctx.closePath();
  };

  ctx.save();
  ctx.shadowColor = TH.dark ? 'rgba(0,0,0,0.45)' : 'rgba(54,32,22,0.24)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 7;
  traceScallop();
  ctx.fillStyle = '#fffdf8';
  ctx.fill();
  ctx.restore();

  ctx.save();
  traceScallop();
  ctx.strokeStyle = 'rgba(170,142,110,0.45)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Khung lồng bên trong tem
  const pad = 12;
  ctx.fillStyle = '#f8efe4';
  ctx.fillRect(-w / 2 + pad, -h / 2 + pad, w - pad * 2, h - pad * 2);
  ctx.strokeStyle = '#c29968';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(-w / 2 + pad + 4, -h / 2 + pad + 4, w - (pad + 4) * 2, h - (pad + 4) * 2);

  // Nhẫn đôi mini bên trong tem
  drawInterlockingRings(ctx, 0, -8, Math.min(w, h) * 0.22, {
    dark: false,
    foil: ['#9d7540', '#dfbe88', '#b88c52', '#ebd0a2', '#8f6736'],
  });
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#8b6844';
  ctx.font = `600 ${Math.round(w * 0.088)}px "Be Vietnam Pro",sans-serif`;
  drawTrackedText(ctx, 'LOVE POST', 0, -h / 2 + pad + 18, 2.2);
  ctx.fillStyle = '#a82242';
  ctx.font = `italic 600 ${Math.round(w * 0.145)}px "Playfair Display",serif`;
  ctx.fillText(String(dateObj.getFullYear()), 0, h / 2 - pad - 20);
  ctx.restore();

  // Dấu tròn bưu điện đóng đè nhẹ lên góc dưới-trái con tem
  const pmX = -w * 0.54, pmY = h * 0.34, pmR = Math.min(w, h) * 0.34;
  ctx.save();
  ctx.translate(pmX, pmY);
  ctx.rotate(-0.18);
  ctx.globalAlpha = TH.dark ? 0.52 : 0.42;
  const ink = TH.dark ? '#f3d9b0' : '#6c4d3e';
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, 0, pmR, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 1.0;
  ctx.beginPath(); ctx.arc(0, 0, pmR * 0.78, 0, Math.PI * 2); ctx.stroke();
  const dd = String(dateObj.getDate()).padStart(2, '0');
  const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${Math.round(pmR * 0.32)}px "Be Vietnam Pro",sans-serif`;
  ctx.fillText(`${dd}·${mm}`, 0, -pmR * 0.14);
  ctx.font = `600 ${Math.round(pmR * 0.24)}px "Be Vietnam Pro",sans-serif`;
  ctx.fillText(String(dateObj.getFullYear()), 0, pmR * 0.24);
  // 3 đường sóng hủy tem vươn nhẹ sang trái
  ctx.lineWidth = 1.4;
  for (let i = -1; i <= 1; i++) {
    const ly = i * 9;
    ctx.beginPath();
    ctx.moveTo(-pmR - 8, ly);
    ctx.bezierCurveTo(-pmR - 26, ly - 5, -pmR - 44, ly + 5, -pmR - 64, ly);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

function coupleInitials(names) {
  const parts = String(names || '').split(/[&+♥,/-]+/).map(s => s.trim()).filter(Boolean);
  if (parts.length < 2) return '';
  const pick = s => { const ws = s.split(/\s+/).filter(Boolean); return (ws[ws.length - 1] || '')[0] || ''; };
  const a = pick(parts[0]).toUpperCase(), b = pick(parts[1]).toUpperCase();
  return a && b ? `${a} & ${b}` : '';
}
function diffMonthsDays(fromDate, toDate) {
  let a = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  let b = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate());
  if (a > b) [a, b] = [b, a];
  let months = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
  let anchor = new Date(a.getFullYear(), a.getMonth() + months, a.getDate());
  if (anchor > b) {
    months--;
    anchor = new Date(a.getFullYear(), a.getMonth() + months, a.getDate());
  }
  const remDays = Math.round((b - anchor) / 864e5);
  return { months, days: remDays };
}
function formatCountdownText(opt) {
  if (opt.days === 0) return { hero: 'Hôm nay ♥', sub: 'Ngày trọng đại của hai tụi mình', inline: 'Hôm nay là ngày chung đôi ♥', compact: 'HÔM NAY ♥' };
  const absD = Math.abs(opt.days);
  const sub = opt.days > 0 ? 'ngày nữa về chung một nhà' : 'ngày về chung một nhà';
  if (opt.countFmt === 'ym' && absD >= 31 && opt.wdDate) {
    const md = diffMonthsDays(new Date(), opt.wdDate);
    if (md.months > 0) {
      const hero = md.days > 0 ? `${md.months} tháng · ${md.days} ngày` : `${md.months} tháng`;
      const subYm = opt.days > 0 ? 'nữa về chung một nhà' : 'bên nhau chung một nhà';
      return {
        hero,
        sub: subYm,
        inline: opt.days > 0 ? `Còn ${hero} nữa về chung một nhà` : `Đã ${hero} về chung một nhà`,
        compact: md.days > 0 ? `${md.months}T · ${md.days}N` : `${md.months} THÁNG`,
        isMulti: true,
      };
    }
  }
  return {
    hero: String(absD),
    sub,
    inline: opt.days > 0 ? `Còn ${absD} ngày nữa về chung một nhà` : `Đã ${absD} ngày về chung một nhà`,
    compact: `${absD} NGÀY`,
    isMulti: false,
  };
}
function drawCoverImage(ctx, img, x, y, w, h, focusY = 0.35) {
  const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;
  const r = Math.max(w / iw, h / ih);
  const dw = iw * r, dh = ih * r;
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) * focusY;
  ctx.drawImage(img, dx, dy, dw, dh);
}
function loadImageForCanvas(src) {
  return new Promise(resolve => {
    if (!src) return resolve(null);
    const tryLoad = (useCors, url) => {
      const img = new Image();
      if (useCors) img.crossOrigin = 'anonymous';
      img.onload = () => resolve({ img, tainted: !useCors && /^https?:/i.test(url) });
      img.onerror = () => {
        if (useCors) tryLoad(false, url);
        else resolve(null);
      };
      img.src = url;
    };
    tryLoad(/^https?:/i.test(src), src);
  });
}

// Vẽ nền chung (ảnh cặp đôi phủ lụa điện ảnh HOẶC nền giấy mỹ thuật có vân cotton + bóng nắng)
function drawStoryBackdrop(ctx, W, H, TH, opt, photo, isStory) {
  const photoBg = !!photo && opt.photoMode === 'bg';
  if (photoBg) {
    drawCoverImage(ctx, photo, 0, 0, W, H, opt.photoFocusY ?? 0.35);
    const dim = Math.max(0.24, Math.min(0.82, Number(opt.photoDim ?? 0.54)));
    const scrim = ctx.createLinearGradient(0, 0, 0, H);
    scrim.addColorStop(0, `rgba(24,13,16,${(dim * 0.84).toFixed(2)})`);
    scrim.addColorStop(0.45, `rgba(20,11,14,${(dim * 0.88).toFixed(2)})`);
    scrim.addColorStop(1, `rgba(16,9,12,${Math.min(0.92, dim * 1.18).toFixed(2)})`);
    ctx.fillStyle = scrim; ctx.fillRect(0, 0, W, H);
    const warmV = ctx.createRadialGradient(W * 0.5, H * 0.38, W * 0.14, W * 0.5, H * 0.48, W * 0.92);
    warmV.addColorStop(0, 'rgba(255,232,200,0.06)');
    warmV.addColorStop(1, 'rgba(14,8,10,0.34)');
    ctx.fillStyle = warmV; ctx.fillRect(0, 0, W, H);
  } else {
    const g = ctx.createLinearGradient(0, 0, W * 0.85, H);
    g.addColorStop(0, TH.bg1); g.addColorStop(0.55, TH.bg2); g.addColorStop(1, TH.bg3);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    const rad1 = ctx.createRadialGradient(W * 0.85, H * 0.12, 10, W * 0.85, H * 0.12, W * 0.65);
    rad1.addColorStop(0, TH.glow1); rad1.addColorStop(1, 'transparent');
    ctx.fillStyle = rad1; ctx.fillRect(0, 0, W, H);
    const rad2 = ctx.createRadialGradient(W * 0.14, H * 0.88, 10, W * 0.14, H * 0.88, W * 0.62);
    rad2.addColorStop(0, TH.glow2); rad2.addColorStop(1, 'transparent');
    ctx.fillStyle = rad2; ctx.fillRect(0, 0, W, H);

    drawSunlightShadow(ctx, W, H, TH.dark);
    const grain = getStoryGrain(ctx, TH.dark);
    if (grain) { ctx.fillStyle = grain; ctx.fillRect(0, 0, W, H); }

    // Ánh sao bụi vàng lấm tấm cực nhẹ quanh rìa
    let seed = 4209;
    const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < (isStory ? 12 : 8); i++) {
      const sx = i % 2 ? 84 + rng() * 160 : W - 244 + rng() * 160;
      const sy = 140 + rng() * (H - 280);
      ctx.save(); ctx.globalAlpha = 0.2 + rng() * 0.34;
      drawSpark(ctx, sx, sy, 3.5 + rng() * 4.5, TH.gold);
      ctx.restore();
    }
  }
}

// Dòng tiến độ chuẩn bị tinh tế kiểu editorial (thay thanh progress kiểu dashboard)
function drawEditorialProgress(ctx, W, y, opt, TH, isStory) {
  if (!opt.showPct) return;
  const barW = isStory ? 340 : 280, barH = 5;
  ctx.save();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = TH.mute;
  ctx.font = `500 ${isStory ? 21 : 17}px "Be Vietnam Pro",system-ui,sans-serif`;
  ctx.fillText(`Chặng đường chuẩn bị · ${opt.pct}%`, W / 2, y - 16);
  ctx.fillStyle = TH.barBg;
  rrect(ctx, (W - barW) / 2, y, barW, barH, barH / 2); ctx.fill();
  if (opt.pct > 0) {
    const fw = Math.max(barH * 2, barW * opt.pct / 100);
    const bg = ctx.createLinearGradient((W - barW) / 2, 0, (W - barW) / 2 + fw, 0);
    bg.addColorStop(0, TH.barFg1); bg.addColorStop(1, TH.barFg2);
    ctx.fillStyle = bg;
    rrect(ctx, (W - barW) / 2, y, fw, barH, barH / 2); ctx.fill();
    drawSpark(ctx, (W - barW) / 2 + fw, y + barH / 2, 7, TH.gold);
  }
  ctx.restore();
}

function drawFooterLine(ctx, W, y, TH, isStory) {
  ctx.save();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = TH.soft;
  ctx.font = `italic 400 ${isStory ? 26 : 19}px "Playfair Display",Georgia,serif`;
  const footTxt = 'Hành trình hạnh phúc của tụi mình';
  const fw = ctx.measureText(footTxt).width;
  ctx.fillText(footTxt, W / 2 + 10, y);
  drawHeart(ctx, W / 2 - fw / 2 - 12, y - 4, isStory ? 9.5 : 7.5, TH.accent);
  ctx.restore();
}

// =========================================================================
// MẪU 1: DẤU SÁP CỔ ĐIỂN (Stationery · Wax Seal · Gold Foil · 3D Rings)
// =========================================================================
function drawTemplateWax(ctx, W, H, TH, opt, mascot, photo, isStory) {
  const photoBg = !!photo && opt.photoMode === 'bg';
  const photoFrame = !!photo && opt.photoMode === 'frame';
  const FS = (w, s, it = false) => `${it ? 'italic ' : ''}${w} ${s}px "Playfair Display",Georgia,serif`;
  const FC = (w, s) => `${w} ${s}px "Charm","Playfair Display",cursive`;
  const FB = (w, s) => `${w} ${s}px "Be Vietnam Pro",system-ui,sans-serif`;

  drawStoryBackdrop(ctx, W, H, TH, opt, photo, isStory);

  // Nhành hoa lá khắc nét bất đối xứng (trên-trái & dưới-phải)
  const spAlpha = photoBg ? 0.34 : 0.56;
  drawLuxuryBotanical(ctx, isStory ? 34 : 26, isStory ? 34 : 26, isStory ? 1.18 : 0.76, -0.35, false, TH, spAlpha);
  drawLuxuryBotanical(ctx, W - (isStory ? 34 : 26), H - (isStory ? 34 : 26), isStory ? 1.15 : 0.74, Math.PI - 0.32, false, TH, spAlpha);

  // Khung ép kim 2 lớp (Vòm cưới cho 9:16, Khung khoét góc tinh xảo cho 1:1)
  const frameGrad = makeFoilGrad(ctx, 40, 40, W - 40, H - 40, TH.foil);
  if (isStory) {
    ctx.strokeStyle = frameGrad; ctx.lineWidth = 2.6;
    archPath(ctx, 60, 64, W - 120, H - 128, 480, 34); ctx.stroke();
    ctx.strokeStyle = TH.frameIn; ctx.lineWidth = 1.3;
    archPath(ctx, 78, 82, W - 156, H - 164, 462, 24); ctx.stroke();
    drawSpark(ctx, 69, 544, 10, TH.gold);
    drawSpark(ctx, W - 69, 544, 10, TH.gold);
  } else {
    ctx.strokeStyle = frameGrad; ctx.lineWidth = 2.5;
    notchedRectPath(ctx, 46, 46, W - 92, H - 92, 34); ctx.stroke();
    ctx.strokeStyle = TH.frameIn; ctx.lineWidth = 1.25;
    notchedRectPath(ctx, 60, 60, W - 120, H - 120, 26); ctx.stroke();
    drawSpark(ctx, W / 2, 46, 8.5, TH.gold);
    drawSpark(ctx, W / 2, H - 46, 8.5, TH.gold);
  }

  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

  // 1. Nhẫn đôi 3D đan lồng trên đỉnh
  const ringsY = isStory ? (photoFrame ? 186 : 206) : (photoFrame ? 104 : 114);
  drawInterlockingRings(ctx, W / 2, ringsY, isStory ? 44 : 30, TH);

  if (isStory) {
    const eyeY = photoFrame ? 264 : 288;
    ctx.fillStyle = TH.soft;
    ctx.font = FB(600, 20);
    drawTrackedText(ctx, 'SAVE THE DATE · SỔ TAY CƯỚI', W / 2, eyeY, 6.5);
  }

  // 2. Tâm điểm: Ảnh chân dung khung vòm/tròn HOẶC Bé hoa hồng HOẶC Dấu sáp nổi 3D
  const initials = coupleInitials(opt.names);
  const embR = photoFrame ? (isStory ? 156 : 86) : (isStory ? 114 : 66);
  const embY = photoFrame ? (isStory ? 470 : 254) : (isStory ? 468 : 244);

  if (photoFrame) {
    ctx.save();
    const hGlow = ctx.createRadialGradient(W / 2, embY, embR * 0.55, W / 2, embY, embR * 1.38);
    hGlow.addColorStop(0, TH.medHalo); hGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = hGlow; ctx.beginPath(); ctx.arc(W / 2, embY, embR * 1.38, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = frameGrad; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.arc(W / 2, embY, embR + 8, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(W / 2, embY, embR, 0, Math.PI * 2); ctx.clip();
    drawCoverImage(ctx, photo, W / 2 - embR, embY - embR, embR * 2, embR * 2, opt.photoFocusY ?? 0.35);
    ctx.restore();
    // Dấu sáp nhỏ đóng trang trí góc dưới phải ảnh chân dung
    drawWaxSeal(ctx, W / 2 + embR * 0.72, embY + embR * 0.68, isStory ? 46 : 30, initials, TH);
  } else if (opt.showMascot && mascot) {
    const isWide = mascot.naturalWidth && mascot.naturalHeight && (mascot.naturalWidth / mascot.naturalHeight) > 1.15;
    const rx = isWide ? embR * 1.28 : embR;
    const ry = isWide ? embR * 0.92 : embR;
    ctx.save();
    const hGlow = ctx.createRadialGradient(W / 2, embY, ry * 0.45, W / 2, embY, rx * 1.32);
    hGlow.addColorStop(0, TH.medHalo); hGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = hGlow; ctx.beginPath(); ctx.ellipse(W / 2, embY, rx * 1.32, ry * 1.32, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = TH.medBg;
    ctx.beginPath(); ctx.ellipse(W / 2, embY, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = frameGrad; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(W / 2, embY, rx - 6, ry - 6, 0, 0, Math.PI * 2); ctx.clip();
    drawMascotFit(ctx, mascot, W / 2, embY + ry * 0.04, ry * 1.66, 1.48);
    ctx.restore();
  } else {
    // Con dấu sáp nổi 3D sang trọng
    drawWaxSeal(ctx, W / 2, embY, embR, initials, TH);
  }

  // 3. Tên hai vợ chồng bằng font thư pháp Charm
  const hasNames = !!String(opt.names || '').trim();
  const shiftY = photoFrame ? (isStory ? 34 : 18) : 0;
  if (hasNames) {
    const nmY = (isStory ? 654 : 362) + shiftY;
    const nmText = opt.names.trim();
    const nmSize = fitTextSize(ctx, nmText, s => FC(700, s), isStory ? 66 : 48, isStory ? 36 : 28, W - 200);
    ctx.fillStyle = TH.ink;
    ctx.font = FC(700, nmSize);
    ctx.fillText(nmText, W / 2, nmY);
  }

  // 4. Khối đếm ngược ép kim
  const cd = formatCountdownText(opt);
  const numEyeY = (isStory ? (hasNames ? 758 : 700) : (hasNames ? 430 : 374)) + shiftY;
  ctx.fillStyle = TH.soft;
  ctx.font = FB(600, isStory ? 22 : 17);
  const eyeLbl = opt.days > 0 ? 'CÒN ĐẾN NGÀY CHUNG ĐÔI' : opt.days === 0 ? 'NGÀY TRỌNG ĐẠI' : 'ĐÃ VỀ CHUNG MỘT NHÀ';
  drawTrackedText(ctx, eyeLbl, W / 2, numEyeY, isStory ? 6 : 4.5);

  const bigY = numEyeY + (isStory ? (cd.isMulti ? 116 : 148) : (cd.isMulti ? 76 : 94));
  ctx.save();
  const heroSize = opt.days === 0
    ? (isStory ? 124 : 86)
    : cd.isMulti
      ? fitTextSize(ctx, cd.hero, s => FS(600, s, false), isStory ? 96 : 68, isStory ? 54 : 40, W - 210)
      : (isStory ? (photoFrame ? 236 : 258) : (photoFrame ? 148 : 164));
  ctx.font = FS(600, heroSize, opt.days === 0);
  // Ép kim lấp lánh trên theme tối/ảnh nền, hoặc đỏ rượu vang pha ánh kim trên nền sáng
  const numGrad = TH.dark || photoBg
    ? makeFoilGrad(ctx, W * 0.28, bigY - heroSize * 0.5, W * 0.72, bigY + heroSize * 0.5, TH.foil)
    : (() => {
        const g = ctx.createLinearGradient(W * 0.3, bigY - heroSize * 0.45, W * 0.7, bigY + heroSize * 0.45);
        g.addColorStop(0, TH.accent); g.addColorStop(0.55, '#d6365a'); g.addColorStop(1, TH.accent);
        return g;
      })();
  ctx.fillStyle = numGrad;
  ctx.shadowColor = photoBg ? 'rgba(0,0,0,0.48)' : (TH.dark ? 'rgba(245,219,180,0.24)' : 'rgba(181,31,64,0.16)');
  ctx.shadowBlur = photoBg ? 28 : 22;
  ctx.shadowOffsetY = 8;
  ctx.fillText(cd.hero, W / 2, bigY);
  ctx.restore();

  if (opt.days !== 0) {
    ctx.fillStyle = TH.ink;
    ctx.font = FS(500, isStory ? 44 : 30, true);
    ctx.fillText(cd.sub, W / 2, bigY + (isStory ? (cd.isMulti ? 96 : 154) : (cd.isMulti ? 62 : 98)));
  }

  // 5. Đường phân cách filigree mảnh
  const divY = bigY + (isStory ? (cd.isMulti ? 174 : 232) : (cd.isMulti ? 116 : 152));
  drawFiligreeDivider(ctx, W / 2, divY, isStory ? 240 : 190, TH);

  // 6. Ngày cưới dương lịch & âm lịch
  const dateY = divY + (isStory ? 76 : 48);
  ctx.fillStyle = TH.ink;
  ctx.font = FS(600, isStory ? 44 : 33, false);
  ctx.fillText(opt.solarTxt, W / 2, dateY);
  ctx.fillStyle = TH.mute;
  ctx.font = FB(500, isStory ? 28 : 21);
  ctx.fillText(opt.lunarTxt, W / 2, dateY + (isStory ? 50 : 36));

  // 7. Lời nhắn chữ nghiêng dịu dàng
  if (opt.tagline) {
    const tagY = dateY + (isStory ? 136 : 86);
    ctx.fillStyle = TH.ink;
    ctx.globalAlpha = 0.9;
    ctx.font = FS(400, isStory ? 37 : 25, true);
    drawWrapped(ctx, '“' + opt.tagline.trim() + '”', W / 2, tagY, W - 230, isStory ? 50 : 34, isStory ? 3 : 2);
    ctx.globalAlpha = 1;
  }

  // 8. Tiến độ (tùy chọn) & Chân thiệp
  if (opt.showPct) drawEditorialProgress(ctx, W, isStory ? 1682 : 950, opt, TH, isStory);
  drawFooterLine(ctx, W, H - (isStory ? 124 : (opt.showPct ? 76 : 88)), TH, isStory);
}

// =========================================================================
// MẪU 2: LỊCH SAVE THE DATE (Khoanh tròn trái tim đúng ngày cưới!)
// =========================================================================
function drawMiniCalendarGrid(ctx, x, y, w, h, wdDate, TH, isDarkCard) {
  const year = wdDate.getFullYear(), month = wdDate.getMonth(), targetDay = wdDate.getDate();
  const firstDow = (new Date(year, month, 1).getDay() + 6) % 7; // T2 = 0 ... CN = 6
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalRows = Math.ceil((firstDow + daysInMonth) / 7);

  ctx.save();
  // Thẻ lịch giấy trong mờ sang trọng
  ctx.save();
  ctx.shadowColor = TH.dark ? 'rgba(0,0,0,0.34)' : 'rgba(72,44,28,0.1)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = isDarkCard ? 'rgba(255,248,238,0.1)' : 'rgba(255,253,249,0.82)';
  rrect(ctx, x, y, w, h, 28);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = TH.frame;
  ctx.lineWidth = 1.8;
  rrect(ctx, x, y, w, h, 28);
  ctx.stroke();

  const padX = w * 0.075;
  const headY = y + h * 0.13;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = TH.ink;
  ctx.font = `600 ${Math.round(w * 0.056)}px "Playfair Display",Georgia,serif`;
  ctx.fillText(`Tháng ${month + 1} · ${year}`, x + w / 2, headY);

  // Gạch mảnh dưới tiêu đề tháng
  ctx.strokeStyle = TH.frameIn;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x + padX, headY + h * 0.085);
  ctx.lineTo(x + w - padX, headY + h * 0.085);
  ctx.stroke();

  const colW = (w - padX * 2) / 7;
  const dowY = headY + h * 0.155;
  const dows = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  ctx.font = `600 ${Math.round(w * 0.028)}px "Be Vietnam Pro",sans-serif`;
  dows.forEach((d, i) => {
    ctx.fillStyle = i === 6 ? TH.accent : TH.soft;
    ctx.fillText(d, x + padX + colW * (i + 0.5), dowY);
  });

  const gridTop = dowY + h * 0.09;
  const gridH = (y + h - h * 0.07) - gridTop;
  const rowH = gridH / totalRows;
  const numSize = Math.round(Math.min(colW * 0.38, rowH * 0.44));

  for (let day = 1; day <= daysInMonth; day++) {
    const idx = firstDow + (day - 1);
    const col = idx % 7;
    const row = Math.floor(idx / 7);
    const cx = x + padX + colW * (col + 0.5);
    const cy = gridTop + rowH * (row + 0.5);
    if (day === targetDay) {
      drawHandHeartCircle(ctx, cx, cy, Math.min(colW, rowH) * 0.37, TH.accent);
      ctx.fillStyle = TH.accent;
      ctx.font = `700 ${Math.round(numSize * 1.08)}px "Playfair Display",Georgia,serif`;
      ctx.fillText(String(day), cx, cy + 1);
      drawSpark(ctx, cx + colW * 0.3, cy - rowH * 0.3, 6.5, TH.gold);
    } else {
      ctx.fillStyle = col === 6 ? TH.ink : TH.mute;
      ctx.font = `500 ${numSize}px "Be Vietnam Pro",sans-serif`;
      ctx.fillText(String(day), cx, cy);
    }
  }
  ctx.restore();
}

function drawTemplateCalendar(ctx, W, H, TH, opt, mascot, photo, isStory) {
  const photoBg = !!photo && opt.photoMode === 'bg';
  const photoFrame = !!photo && opt.photoMode === 'frame';
  const FS = (w, s, it = false) => `${it ? 'italic ' : ''}${w} ${s}px "Playfair Display",Georgia,serif`;
  const FC = (w, s) => `${w} ${s}px "Charm","Playfair Display",cursive`;
  const FB = (w, s) => `${w} ${s}px "Be Vietnam Pro",system-ui,sans-serif`;
  const cd = formatCountdownText(opt);

  drawStoryBackdrop(ctx, W, H, TH, opt, photo, isStory);

  const spAlpha = photoBg ? 0.3 : 0.5;
  drawLuxuryBotanical(ctx, 28, 28, isStory ? 1.05 : 0.72, -0.35, false, TH, spAlpha);
  drawLuxuryBotanical(ctx, W - 28, H - 28, isStory ? 1.05 : 0.72, Math.PI - 0.32, false, TH, spAlpha);

  const frameGrad = makeFoilGrad(ctx, 40, 40, W - 40, H - 40, TH.foil);
  ctx.strokeStyle = frameGrad; ctx.lineWidth = 2.2;
  rrect(ctx, 48, 48, W - 96, H - 96, 36); ctx.stroke();
  ctx.strokeStyle = TH.frameIn; ctx.lineWidth = 1.2;
  rrect(ctx, 62, 62, W - 124, H - 124, 28); ctx.stroke();

  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

  if (isStory) {
    // 9:16 Dọc: Đầu thiệp (hoặc ảnh vòm) -> Lịch khoanh ngày cưới -> Đếm ngược & lời nhắn
    let calY = 505;
    if (photoFrame) {
      const pw = W - 240, ph = 390, px = 120, py = 124;
      ctx.save();
      ctx.strokeStyle = frameGrad; ctx.lineWidth = 3;
      archPath(ctx, px - 8, py - 8, pw + 16, ph + 16, 170, 28); ctx.stroke();
      archPath(ctx, px, py, pw, ph, 162, 22); ctx.clip();
      drawCoverImage(ctx, photo, px, py, pw, ph, opt.photoFocusY ?? 0.35);
      ctx.restore();
      drawInterlockingRings(ctx, W / 2, py + ph + 2, 34, TH);
      const nmText = (opt.names || 'Save the Date').trim();
      ctx.fillStyle = TH.ink;
      ctx.font = FC(700, fitTextSize(ctx, nmText, s => FC(700, s), 60, 34, W - 200));
      ctx.fillText(nmText, W / 2, py + ph + 78);
      calY = 660;
    } else {
      drawInterlockingRings(ctx, W / 2, 178, 44, TH);
      ctx.fillStyle = TH.soft;
      ctx.font = FB(600, 21);
      drawTrackedText(ctx, 'SAVE THE DATE', W / 2, 258, 8);
      const nmText = (opt.names || 'Ngày chung đôi').trim();
      ctx.fillStyle = TH.ink;
      ctx.font = FC(700, fitTextSize(ctx, nmText, s => FC(700, s), 72, 38, W - 190));
      ctx.fillText(nmText, W / 2, 344);
      ctx.fillStyle = TH.mute;
      ctx.font = FS(400, 30, true);
      ctx.fillText('Đánh dấu ngày hạnh phúc của tụi mình', W / 2, 424);
      if (opt.showMascot && mascot) {
        drawMascotFit(ctx, mascot, W - 151, 187, 118, 1.45, 'r');
      }
    }

    const calH = photoFrame ? 550 : 610;
    drawMiniCalendarGrid(ctx, 110, calY, W - 220, calH, opt.wdDate, TH, TH.dark || photoBg);

    const botY = calY + calH + 92;
    ctx.save();
    const foilNum = TH.dark || photoBg
      ? makeFoilGrad(ctx, W * 0.25, botY - 40, W * 0.75, botY + 40, TH.foil)
      : TH.accent;
    ctx.fillStyle = foilNum;
    ctx.font = FS(600, cd.isMulti ? 62 : 96, opt.days === 0);
    ctx.fillText(opt.days === 0 ? 'Hôm nay ♥' : (cd.isMulti ? cd.hero : `Còn ${cd.hero} ngày`), W / 2, botY);
    ctx.restore();

    if (opt.days !== 0) {
      ctx.fillStyle = TH.ink;
      ctx.font = FS(500, 38, true);
      ctx.fillText(cd.isMulti ? cd.sub : (opt.days > 0 ? 'nữa về chung một nhà' : 'về chung một nhà'), W / 2, botY + 72);
    }

    drawFiligreeDivider(ctx, W / 2, botY + 132, 220, TH);

    ctx.fillStyle = TH.ink;
    ctx.font = FS(600, 38, false);
    ctx.fillText(opt.solarTxt, W / 2, botY + 190);
    ctx.fillStyle = TH.mute;
    ctx.font = FB(500, 26);
    ctx.fillText(opt.lunarTxt, W / 2, botY + 236);

    if (opt.tagline) {
      ctx.fillStyle = TH.ink; ctx.globalAlpha = 0.88;
      ctx.font = FS(400, 33, true);
      drawWrapped(ctx, '“' + opt.tagline.trim() + '”', W / 2, botY + 306, W - 230, 44, 2);
      ctx.globalAlpha = 1;
    }
    if (opt.showPct) drawEditorialProgress(ctx, W, 1712, opt, TH, true);
    drawFooterLine(ctx, W, H - 110, TH, true);
  } else if (photoFrame) {
    // 1:1 Vuông CÓ ẢNH: Bố cục chia đôi nghệ thuật (Trái: Khung ảnh vòm + tên · Phải: Lịch khoanh ngày + đếm ngược)
    const lx = 90, ly = 114, lw = 414, lh = 584;
    ctx.save();
    ctx.strokeStyle = frameGrad; ctx.lineWidth = 3;
    archPath(ctx, lx - 8, ly - 8, lw + 16, lh + 16, lw / 2 + 8, 22); ctx.stroke();
    archPath(ctx, lx, ly, lw, lh, lw / 2, 16); ctx.clip();
    drawCoverImage(ctx, photo, lx, ly, lw, lh, opt.photoFocusY ?? 0.35);
    ctx.restore();

    // Dấu sáp nhỏ góc dưới trái ảnh
    drawWaxSeal(ctx, lx + lw - 24, ly + lh - 22, 42, coupleInitials(opt.names), TH);

    // Dưới ảnh: Tên + ngày âm dương
    const leftCx = lx + lw / 2;
    const nmText = (opt.names || 'Save the Date').trim();
    ctx.fillStyle = TH.ink;
    ctx.font = FC(700, fitTextSize(ctx, nmText, s => FC(700, s), 44, 28, lw + 20));
    ctx.fillText(nmText, leftCx, 764);
    ctx.fillStyle = TH.mute;
    ctx.font = FB(500, 20);
    ctx.fillText(opt.solarTxt, leftCx, 818);
    ctx.fillStyle = TH.soft;
    ctx.font = FB(500, 18);
    ctx.fillText(opt.lunarTxt, leftCx, 850);

    // Bên phải: Nhẫn + Save the Date + Lịch + Đếm ngược
    const rx = 536, rw = 454, rightCx = rx + rw / 2;
    drawInterlockingRings(ctx, rightCx, 134, 28, TH);
    ctx.fillStyle = TH.soft;
    ctx.font = FB(600, 17);
    drawTrackedText(ctx, 'SAVE THE DATE', rightCx, 184, 5.5);
    drawMiniCalendarGrid(ctx, rx, 214, rw, 444, opt.wdDate, TH, TH.dark);

    ctx.fillStyle = TH.accent;
    ctx.font = FS(600, cd.isMulti ? 40 : 62, opt.days === 0);
    ctx.fillText(opt.days === 0 ? 'Hôm nay ♥' : (cd.isMulti ? cd.hero : `Còn ${cd.hero} ngày`), rightCx, 728);
    if (opt.days !== 0) {
      ctx.fillStyle = TH.ink;
      ctx.font = FS(400, 24, true);
      ctx.fillText(cd.isMulti ? cd.sub : (opt.days > 0 ? 'nữa về chung một nhà' : 'về chung một nhà'), rightCx, 778);
    }
    if (opt.tagline) {
      ctx.fillStyle = TH.mute;
      ctx.font = FS(400, 21, true);
      drawWrapped(ctx, '“' + opt.tagline.trim() + '”', rightCx, 838, rw - 20, 29, 2);
    }
    if (opt.showPct) drawEditorialProgress(ctx, W, 944, opt, TH, false);
    drawFooterLine(ctx, W, H - 82, TH, false);
  } else {
    // 1:1 Vuông KHÔNG ẢNH (hoặc nền ảnh): Đầu gọn + Lịch trung tâm + Đếm ngược chân thiệp
    drawInterlockingRings(ctx, W / 2, 112, 28, TH);
    const nmText = (opt.names || 'Save the Date').trim();
    ctx.fillStyle = TH.ink;
    ctx.font = FC(700, fitTextSize(ctx, nmText, s => FC(700, s), 52, 32, W - 200));
    ctx.fillText(nmText, W / 2, 182);
    ctx.fillStyle = TH.soft;
    ctx.font = FB(600, 17);
    drawTrackedText(ctx, 'SAVE THE DATE', W / 2, 228, 6);
    if (opt.showMascot && mascot) drawMascotFit(ctx, mascot, W - 142, 138, 92, 1.4, 'r');

    drawMiniCalendarGrid(ctx, 148, 258, W - 296, 434, opt.wdDate, TH, TH.dark || photoBg);

    ctx.fillStyle = TH.dark || photoBg ? makeFoilGrad(ctx, W * 0.25, 725, W * 0.75, 790, TH.foil) : TH.accent;
    ctx.font = FS(600, cd.isMulti ? 44 : 66, opt.days === 0);
    ctx.fillText(opt.days === 0 ? 'Hôm nay ♥' : (cd.isMulti ? cd.hero : `Còn ${cd.hero} ngày`), W / 2, 754);
    ctx.fillStyle = TH.ink;
    ctx.font = FS(500, 27, true);
    ctx.fillText(opt.solarTxt + '  ·  ' + opt.lunarTxt.split('·')[0].trim(), W / 2, 816);
    if (opt.tagline) {
      ctx.fillStyle = TH.mute;
      ctx.font = FS(400, 24, true);
      drawWrapped(ctx, '“' + opt.tagline.trim() + '”', W / 2, 874, W - 220, 32, 2);
    }
    if (opt.showPct) drawEditorialProgress(ctx, W, 956, opt, TH, false);
    drawFooterLine(ctx, W, H - 78, TH, false);
  }
}

// =========================================================================
// MẪU 3: BÌA TẠP CHÍ EDITORIAL (Kinfolk / Vogue Weddings Style)
// =========================================================================
function drawTemplateEditorial(ctx, W, H, TH, opt, mascot, photo, isStory) {
  const photoBg = !!photo && opt.photoMode === 'bg';
  const photoFrame = !!photo && opt.photoMode === 'frame';
  const FS = (w, s, it = false) => `${it ? 'italic ' : ''}${w} ${s}px "Playfair Display",Georgia,serif`;
  const FC = (w, s) => `${w} ${s}px "Charm","Playfair Display",cursive`;
  const FB = (w, s) => `${w} ${s}px "Be Vietnam Pro",system-ui,sans-serif`;
  const cd = formatCountdownText(opt);
  const pad = isStory ? 76 : 62;
  const wd = opt.wdDate;
  const issueCode = `NO. ${String(wd.getDate()).padStart(2, '0')}·${String(wd.getMonth() + 1).padStart(2, '0')}`;

  drawStoryBackdrop(ctx, W, H, TH, opt, photo, isStory);

  // Header kiểu tạp chí (3 cột metadata + hairline)
  const topY = isStory ? 96 : 74;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = TH.soft;
  ctx.font = FB(600, isStory ? 19 : 16);
  drawTrackedText(ctx, 'THE WEDDING ISSUE', pad, topY, 3.2, 'left');
  drawTrackedText(ctx, issueCode, W / 2, topY, 4, 'center');
  drawTrackedText(ctx, `VOL. ${wd.getFullYear()}`, W - pad, topY, 3.2, 'right');

  ctx.strokeStyle = TH.frame;
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(pad, topY + 26); ctx.lineTo(W - pad, topY + 26); ctx.stroke();

  // Masthead tên hai vợ chồng cỡ lớn trải ngang đỉnh tạp chí
  const nmText = (opt.names || 'Ngày Chung Đôi').trim();
  const mhY = topY + (isStory ? 104 : 78);
  ctx.textAlign = 'center';
  ctx.fillStyle = TH.ink;
  const mhSize = fitTextSize(ctx, nmText, s => FS(600, s, false), isStory ? 76 : 58, isStory ? 40 : 34, W - pad * 2);
  ctx.font = FS(600, mhSize, false);
  ctx.fillText(nmText, W / 2, mhY);

  const frameGrad = makeFoilGrad(ctx, pad, mhY + 40, W - pad, H - pad, TH.foil);

  if (photoBg) {
    // Ảnh tràn toàn bìa tạp chí: giữa để thoáng ngắm trọn ảnh đôi, thông tin gom tinh tế ở chân bìa
    const ringsY = mhY + (isStory ? 84 : 62);
    drawInterlockingRings(ctx, W / 2, ringsY, isStory ? 34 : 26, TH);

    const botRuleY = H - (isStory ? 450 : 292);
    ctx.strokeStyle = TH.frame; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(pad, botRuleY); ctx.lineTo(W - pad, botRuleY); ctx.stroke();

    // Trái: Số đếm ngược lớn · Phải: Ngày cưới & lời nhắn
    ctx.textAlign = 'left';
    ctx.fillStyle = makeFoilGrad(ctx, pad, botRuleY + 20, pad + 340, botRuleY + 180, TH.foil);
    ctx.font = FS(600, isStory ? (cd.isMulti ? 62 : 162) : (cd.isMulti ? 44 : 112), opt.days === 0);
    ctx.fillText(opt.days === 0 ? 'Hôm nay' : cd.hero, pad, botRuleY + (isStory ? 112 : 76));
    if (opt.days !== 0) {
      ctx.fillStyle = TH.ink;
      ctx.font = FS(400, isStory ? 34 : 24, true);
      ctx.fillText(cd.sub, pad, botRuleY + (isStory ? 214 : 144));
    }

    ctx.textAlign = 'right';
    ctx.fillStyle = TH.soft;
    ctx.font = FB(600, isStory ? 20 : 16);
    drawTrackedText(ctx, 'SAVE THE DATE', W - pad, botRuleY + (isStory ? 62 : 46), 4, 'right');
    ctx.fillStyle = TH.ink;
    ctx.font = FS(600, isStory ? 36 : 26, false);
    ctx.fillText(opt.solarTxt, W - pad, botRuleY + (isStory ? 114 : 84));
    ctx.fillStyle = TH.mute;
    ctx.font = FB(500, isStory ? 24 : 18);
    ctx.fillText(opt.lunarTxt, W - pad, botRuleY + (isStory ? 156 : 116));

    if (opt.tagline) {
      ctx.textAlign = 'center';
      ctx.fillStyle = TH.ink; ctx.globalAlpha = 0.92;
      ctx.font = FS(400, isStory ? 34 : 23, true);
      drawWrapped(ctx, '“' + opt.tagline.trim() + '”', W / 2, botRuleY + (isStory ? 286 : 194), W - pad * 2, isStory ? 44 : 30, 2);
      ctx.globalAlpha = 1;
    }
    if (opt.showPct) drawEditorialProgress(ctx, W, H - (isStory ? 116 : 64), opt, TH, isStory);
    return;
  }

  if (isStory) {
    // 9:16 Dọc: Khung vòm kiến trúc cao ở giữa + chân bìa 2 cột editorial
    const ax = 104, ay = 286, aw = W - 208, ah = 1050;
    ctx.save();
    ctx.strokeStyle = frameGrad; ctx.lineWidth = 2.6;
    archPath(ctx, ax - 12, ay - 12, aw + 24, ah + 24, aw / 2 + 12, 26); ctx.stroke();

    if (photoFrame) {
      archPath(ctx, ax, ay, aw, ah, aw / 2, 18); ctx.clip();
      drawCoverImage(ctx, photo, ax, ay, aw, ah, opt.photoFocusY ?? 0.35);
      // Lớp mờ chân ảnh cực nhẹ để chữ đếm ngược nổi bật nếu cần
      const fg = ctx.createLinearGradient(0, ay + ah * 0.64, 0, ay + ah);
      fg.addColorStop(0, 'rgba(18,10,12,0)');
      fg.addColorStop(1, 'rgba(18,10,12,0.58)');
      ctx.fillStyle = fg; ctx.fillRect(ax, ay, aw, ah);
      ctx.restore();

      // Badge đếm ngược thanh lịch ở chân vòm ảnh
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fffaf2';
      ctx.font = FS(600, cd.isMulti ? 62 : 124, opt.days === 0);
      ctx.fillText(cd.hero, W / 2, ay + ah - 118);
      if (opt.days !== 0) {
        ctx.fillStyle = 'rgba(255,244,230,0.9)';
        ctx.font = FS(400, 34, true);
        ctx.fillText(cd.sub, W / 2, ay + ah - 42);
      }
    } else {
      // Giấy cắt vòm tông lụa tinh tế + số khổng lồ ép kim + nhành lá vắt ngang
      ctx.fillStyle = TH.dark ? 'rgba(255,248,238,0.06)' : 'rgba(255,253,249,0.72)';
      archPath(ctx, ax, ay, aw, ah, aw / 2, 18); ctx.fill();
      ctx.strokeStyle = TH.frameIn; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.restore();

      drawLuxuryBotanical(ctx, ax + 18, ay + 250, 1.08, -0.5, false, TH, 0.45);
      drawLuxuryBotanical(ctx, ax + aw - 18, ay + ah - 40, 1.04, Math.PI - 0.38, false, TH, 0.45);

      drawInterlockingRings(ctx, W / 2, ay + 185, 50, TH);
      ctx.textAlign = 'center';
      ctx.fillStyle = TH.soft;
      ctx.font = FB(600, 22);
      drawTrackedText(ctx, opt.days > 0 ? 'COUNTDOWN TO FOREVER' : 'HAPPILY EVER AFTER', W / 2, ay + 286, 6.5);

      ctx.save();
      const bigSize = opt.days === 0 ? 132 : (cd.isMulti ? fitTextSize(ctx, cd.hero, s => FS(600, s), 92, 54, aw - 80) : 292);
      ctx.font = FS(600, bigSize, opt.days === 0);
      ctx.fillStyle = TH.dark ? makeFoilGrad(ctx, ax + 120, ay + 360, ax + aw - 120, ay + 700, TH.foil) : TH.accent;
      ctx.shadowColor = TH.dark ? 'rgba(245,219,180,0.22)' : 'rgba(181,31,64,0.14)';
      ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
      ctx.fillText(cd.hero, W / 2, ay + 530);
      ctx.restore();

      if (opt.days !== 0) {
        ctx.fillStyle = TH.ink;
        ctx.font = FS(500, 44, true);
        ctx.fillText(cd.sub, W / 2, ay + (cd.isMulti ? 640 : 715));
      }
      if (opt.showMascot && mascot) {
        drawMascotFit(ctx, mascot, W / 2, ay + ah - 130, 162, 1.55);
      } else {
        ctx.fillStyle = TH.mute;
        ctx.font = FC(400, 46);
        ctx.fillText('Save the Date', W / 2, ay + ah - 110);
      }
    }

    // Dấu sáp đóng lệch góc dưới phải khung vòm — điểm nhấn thủ công cực sang
    drawWaxSeal(ctx, ax + aw - 36, ay + ah - 24, 68, coupleInitials(opt.names), TH);

    // Chân tạp chí 2 cột sắc nét
    const footTop = 1420;
    ctx.strokeStyle = TH.frame; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(pad, footTop); ctx.lineTo(W - pad, footTop); ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = TH.soft;
    ctx.font = FB(600, 20);
    drawTrackedText(ctx, 'NGÀY TRỌNG ĐẠI', pad, footTop + 44, 4, 'left');
    ctx.fillStyle = TH.ink;
    ctx.font = FS(600, 38, false);
    ctx.fillText(opt.solarTxt, pad, footTop + 98);
    ctx.fillStyle = TH.mute;
    ctx.font = FB(500, 25);
    ctx.fillText(opt.lunarTxt, pad, footTop + 144);

    ctx.textAlign = 'right';
    ctx.fillStyle = TH.accent;
    ctx.font = FS(600, 46, false);
    ctx.fillText(cd.compact, W - pad, footTop + 96);
    ctx.fillStyle = TH.soft;
    ctx.font = FB(600, 18);
    drawTrackedText(ctx, 'CHUNG ĐÔI', W - pad, footTop + 142, 4, 'right');

    if (opt.tagline) {
      ctx.textAlign = 'center';
      ctx.fillStyle = TH.ink; ctx.globalAlpha = 0.88;
      ctx.font = FS(400, 35, true);
      drawWrapped(ctx, '“' + opt.tagline.trim() + '”', W / 2, footTop + 236, W - pad * 2, 46, 2);
      ctx.globalAlpha = 1;
    }
    if (opt.showPct) drawEditorialProgress(ctx, W, 1756, opt, TH, true);
    drawFooterLine(ctx, W, H - 96, TH, true);
  } else {
    // 1:1 Vuông Editorial: Nếu có ảnh thì chia đôi (vòm ảnh trái + chữ phải), không ảnh thì vòm rộng trung tâm
    const topBoxY = 212;
    if (photoFrame) {
      const ax = pad, aw = 434, ah = 580;
      ctx.save();
      ctx.strokeStyle = frameGrad; ctx.lineWidth = 2.6;
      archPath(ctx, ax - 8, topBoxY - 8, aw + 16, ah + 16, aw / 2 + 8, 20); ctx.stroke();
      archPath(ctx, ax, topBoxY, aw, ah, aw / 2, 14); ctx.clip();
      drawCoverImage(ctx, photo, ax, topBoxY, aw, ah, opt.photoFocusY ?? 0.35);
      ctx.restore();
      drawWaxSeal(ctx, ax + aw - 22, topBoxY + ah - 22, 44, coupleInitials(opt.names), TH);

      // Cột phải editorial
      const rx = ax + aw + 46, rw = W - pad - rx, rcx = rx + rw / 2;
      ctx.textAlign = 'center';
      drawInterlockingRings(ctx, rcx, topBoxY + 76, 36, TH);
      ctx.fillStyle = TH.soft;
      ctx.font = FB(600, 17);
      drawTrackedText(ctx, 'COUNTDOWN', rcx, topBoxY + 142, 5.5);

      const bigS = opt.days === 0 ? 74 : (cd.isMulti ? fitTextSize(ctx, cd.hero, s => FS(600, s), 56, 34, rw) : 162);
      ctx.fillStyle = TH.dark ? makeFoilGrad(ctx, rx, topBoxY + 190, rx + rw, topBoxY + 340, TH.foil) : TH.accent;
      ctx.font = FS(600, bigS, opt.days === 0);
      ctx.fillText(cd.hero, rcx, topBoxY + 266);
      if (opt.days !== 0) {
        ctx.fillStyle = TH.ink;
        ctx.font = FS(500, 27, true);
        drawWrapped(ctx, cd.sub, rcx, topBoxY + (cd.isMulti ? 334 : 368), rw, 34, 2);
      }
      drawFiligreeDivider(ctx, rcx, topBoxY + 436, rw * 0.42, TH);
      ctx.fillStyle = TH.ink;
      ctx.font = FS(600, 27, false);
      ctx.fillText(opt.solarTxt, rcx, topBoxY + 486);
      ctx.fillStyle = TH.mute;
      ctx.font = FB(500, 19);
      ctx.fillText(opt.lunarTxt, rcx, topBoxY + 524);
    } else {
      const ax = pad + 34, aw = W - (pad + 34) * 2, ah = 572;
      ctx.save();
      ctx.fillStyle = TH.dark ? 'rgba(255,248,238,0.06)' : 'rgba(255,253,249,0.72)';
      archPath(ctx, ax, topBoxY, aw, ah, 210, 22); ctx.fill();
      ctx.strokeStyle = frameGrad; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.restore();

      drawLuxuryBotanical(ctx, ax + 18, topBoxY + 140, 0.78, -0.45, false, TH, 0.46);
      drawLuxuryBotanical(ctx, ax + aw - 18, topBoxY + ah - 22, 0.76, Math.PI - 0.35, false, TH, 0.46);

      drawInterlockingRings(ctx, W / 2, topBoxY + 96, 36, TH);
      ctx.textAlign = 'center';
      ctx.fillStyle = TH.soft;
      ctx.font = FB(600, 18);
      drawTrackedText(ctx, 'COUNTDOWN TO FOREVER', W / 2, topBoxY + 162, 6);

      const bigS = opt.days === 0 ? 96 : (cd.isMulti ? fitTextSize(ctx, cd.hero, s => FS(600, s), 68, 42, aw - 80) : 196);
      ctx.fillStyle = TH.dark ? makeFoilGrad(ctx, ax + 120, topBoxY + 210, ax + aw - 120, topBoxY + 420, TH.foil) : TH.accent;
      ctx.font = FS(600, bigS, opt.days === 0);
      ctx.fillText(cd.hero, W / 2, topBoxY + 308);
      if (opt.days !== 0) {
        ctx.fillStyle = TH.ink;
        ctx.font = FS(500, 32, true);
        ctx.fillText(cd.sub, W / 2, topBoxY + (cd.isMulti ? 390 : 434));
      }
      ctx.fillStyle = TH.mute;
      ctx.font = FS(600, 26, false);
      ctx.fillText(opt.solarTxt + '  ·  ' + opt.lunarTxt.split('·')[0].trim(), W / 2, topBoxY + 506);
      if (opt.showMascot && mascot) drawMascotFit(ctx, mascot, ax + 96, topBoxY + ah - 78, 92, 1.42);
      drawWaxSeal(ctx, ax + aw - 28, topBoxY + ah - 20, 52, coupleInitials(opt.names), TH);
    }

    // Chân tạp chí 1:1
    const footY = 836;
    ctx.strokeStyle = TH.frame; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(pad, footY); ctx.lineTo(W - pad, footY); ctx.stroke();
    if (opt.tagline) {
      ctx.textAlign = 'center';
      ctx.fillStyle = TH.ink; ctx.globalAlpha = 0.9;
      ctx.font = FS(400, 25, true);
      drawWrapped(ctx, '“' + opt.tagline.trim() + '”', W / 2, footY + 46, W - pad * 2, 34, 2);
      ctx.globalAlpha = 1;
    }
    if (opt.showPct) drawEditorialProgress(ctx, W, 960, opt, TH, false);
    drawFooterLine(ctx, W, H - 64, TH, false);
  }
}

// =========================================================================
// MẪU 4: POLAROID & TEM THƯ KỶ NIỆM (Washi Tape · Postage Stamp · Keepsake)
// =========================================================================
function drawTemplatePolaroid(ctx, W, H, TH, opt, mascot, photo, isStory) {
  const photoBg = !!photo && opt.photoMode === 'bg';
  const photoInPolaroid = !!photo && opt.photoMode === 'frame';
  const FS = (w, s, it = false) => `${it ? 'italic ' : ''}${w} ${s}px "Playfair Display",Georgia,serif`;
  const FC = (w, s) => `${w} ${s}px "Charm","Playfair Display",cursive`;
  const FB = (w, s) => `${w} ${s}px "Be Vietnam Pro",system-ui,sans-serif`;
  const cd = formatCountdownText(opt);

  drawStoryBackdrop(ctx, W, H, TH, opt, photo, isStory);

  // Hoa lá mảnh điểm nhẹ phía sau
  drawLuxuryBotanical(ctx, 20, H - 30, isStory ? 1.05 : 0.72, -1.25, false, TH, photoBg ? 0.28 : 0.45);
  drawLuxuryBotanical(ctx, W - 26, 40, isStory ? 0.95 : 0.65, 2.25, false, TH, photoBg ? 0.25 : 0.4);

  // Dòng tiêu đề viết tay góc trên trái
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = TH.ink;
  ctx.font = FC(700, isStory ? 52 : 36);
  ctx.fillText('Gửi ngày chung đôi...', isStory ? 84 : 68, isStory ? 148 : 96);
  ctx.fillStyle = TH.soft;
  ctx.font = FB(600, isStory ? 20 : 15);
  drawTrackedText(ctx, 'MEMORY POSTCARD', isStory ? 86 : 70, isStory ? 200 : 134, 4.5, 'left');

  // Tem thư răng cưa + Dấu bưu điện đóng ngày cưới góc trên phải
  drawPostageStampAndCancel(
    ctx,
    W - (isStory ? 176 : 148),
    isStory ? 208 : 136,
    isStory ? 178 : 138,
    isStory ? 214 : 164,
    opt.wdDate,
    TH
  );

  // Khung ảnh Polaroid nghiêng nhẹ có bóng giấy thật & băng dính washi tape
  const pW = isStory ? 820 : 620;
  const pH = isStory ? 990 : 656;
  const pCx = W / 2 - (isStory ? 6 : 16);
  const pCy = isStory ? 856 : 518;
  const pRot = -0.032;

  ctx.save();
  ctx.translate(pCx, pCy);
  ctx.rotate(pRot);

  // Bóng đổ dày tạo độ nổi 3D cho tấm ảnh Polaroid
  ctx.save();
  ctx.shadowColor = TH.dark || photoBg ? 'rgba(0,0,0,0.52)' : 'rgba(54,30,20,0.26)';
  ctx.shadowBlur = 46;
  ctx.shadowOffsetX = 12;
  ctx.shadowOffsetY = 24;
  ctx.fillStyle = '#fffdf8';
  rrect(ctx, -pW / 2, -pH / 2, pW, pH, 10);
  ctx.fill();
  ctx.restore();

  // Viền giấy mịn Polaroid
  ctx.strokeStyle = 'rgba(182,158,132,0.34)';
  ctx.lineWidth = 1.4;
  rrect(ctx, -pW / 2, -pH / 2, pW, pH, 10);
  ctx.stroke();

  // Khung hình bên trong Polaroid
  const padSide = isStory ? 44 : 34;
  const padTop = isStory ? 46 : 34;
  const imgW = pW - padSide * 2;
  const imgH = isStory ? 730 : 458;
  const imgX = -imgW / 2;
  const imgY = -pH / 2 + padTop;

  ctx.save();
  ctx.beginPath();
  ctx.rect(imgX, imgY, imgW, imgH);
  ctx.clip();

  if (photoInPolaroid) {
    drawCoverImage(ctx, photo, imgX, imgY, imgW, imgH, opt.photoFocusY ?? 0.35);
    // Ám film nhẹ cổ điển + góc tối dịu
    const vig = ctx.createRadialGradient(0, imgY + imgH / 2, imgW * 0.25, 0, imgY + imgH / 2, imgW * 0.8);
    vig.addColorStop(0, 'rgba(255,244,226,0.03)');
    vig.addColorStop(1, 'rgba(24,14,12,0.22)');
    ctx.fillStyle = vig; ctx.fillRect(imgX, imgY, imgW, imgH);
  } else {
    // Khung studio bên trong Polaroid khi chưa ghép ảnh: nền màu theo bảng màu + nhẫn 3D + số đếm ngược ép kim
    const ig = ctx.createLinearGradient(imgX, imgY, imgX + imgW, imgY + imgH);
    if (TH.dark && !photoBg) {
      ig.addColorStop(0, TH.bg2); ig.addColorStop(1, TH.bg3);
    } else {
      ig.addColorStop(0, '#f9efe3'); ig.addColorStop(0.55, '#f2dfcf'); ig.addColorStop(1, '#ecd2c8');
    }
    ctx.fillStyle = ig;
    ctx.fillRect(imgX, imgY, imgW, imgH);

    // Họa tiết góc trong khung Polaroid
    const innerTH = TH.dark && !photoBg ? TH : { ...TH, dark: false, gold: '#b89262', ink: '#241a17', accent: '#b51f40', soft: '#8f7b6d', foil: ['#9d7540', '#dfbe88', '#b88c52', '#ebd0a2', '#8f6736'] };
    drawLuxuryBotanical(ctx, imgX + 10, imgY + 10, isStory ? 0.78 : 0.56, -0.35, false, innerTH, 0.45);
    drawLuxuryBotanical(ctx, imgX + imgW - 10, imgY + imgH - 10, isStory ? 0.78 : 0.56, Math.PI - 0.35, false, innerTH, 0.45);

    drawInterlockingRings(ctx, 0, imgY + imgH * 0.22, isStory ? 44 : 30, innerTH);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = innerTH.soft;
    ctx.font = FB(600, isStory ? 20 : 15);
    drawTrackedText(ctx, opt.days > 0 ? 'CÒN ĐẾN NGÀY CHUNG ĐÔI' : 'NGÀY TRỌNG ĐẠI', 0, imgY + imgH * 0.36, 5);

    const bigS = opt.days === 0
      ? (isStory ? 112 : 76)
      : cd.isMulti
        ? fitTextSize(ctx, cd.hero, s => FS(600, s), isStory ? 78 : 54, isStory ? 46 : 34, imgW - 60)
        : (isStory ? 234 : 152);
    ctx.fillStyle = innerTH.dark ? makeFoilGrad(ctx, imgX + 100, imgY + 180, imgX + imgW - 100, imgY + 520, innerTH.foil) : innerTH.accent;
    ctx.font = FS(600, bigS, opt.days === 0);
    ctx.fillText(cd.hero, 0, imgY + imgH * 0.6);

    if (opt.days !== 0) {
      ctx.fillStyle = innerTH.ink;
      ctx.font = FS(500, isStory ? 36 : 25, true);
      ctx.fillText(cd.sub, 0, imgY + imgH * 0.82);
    }
    if (opt.showMascot && mascot) {
      const ms = isStory ? 116 : 78;
      drawMascotFit(ctx, mascot, imgX + imgW - 18 - ms / 2, imgY + 18 + ms / 2, ms, 1.35, 'r');
    }
  }
  ctx.restore();

  // Viền mờ bên trong khung ảnh Polaroid
  ctx.strokeStyle = 'rgba(40,26,18,0.12)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(imgX, imgY, imgW, imgH);

  // Phần lề trắng dưới Polaroid: chữ viết tay tên cặp đôi & đếm ngược
  const chinY = imgY + imgH + (pH - padTop - imgH) / 2;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const nmText = (opt.names || 'Ngày chung đôi').trim();
  ctx.fillStyle = '#2a1d19';
  ctx.font = FC(700, fitTextSize(ctx, nmText, s => FC(700, s), isStory ? 56 : 40, isStory ? 32 : 24, imgW - 20));
  ctx.fillText(nmText, 0, chinY - (isStory ? 24 : 18));

  ctx.fillStyle = '#8b3048';
  ctx.font = FS(500, isStory ? 29 : 22, true);
  ctx.fillText(photoInPolaroid ? cd.inline : `${opt.solarTxt}`, 0, chinY + (isStory ? 36 : 26));

  // Băng dính washi tape dán đỉnh Polaroid
  drawWashiTape(ctx, 0, -pH / 2 + 4, isStory ? 210 : 162, isStory ? 46 : 36, 0.04, TH.dark || photoBg);

  // Dấu sáp nhỏ đóng trang trí góc dưới phải tấm Polaroid
  drawWaxSeal(ctx, pW / 2 - 20, pH / 2 - 22, isStory ? 54 : 38, coupleInitials(opt.names), TH);
  ctx.restore();

  // Thông tin ngày & lời nhắn bên dưới tấm Polaroid
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (isStory) {
    const infoY = 1476;
    ctx.fillStyle = TH.ink;
    ctx.font = FS(600, 42, false);
    ctx.fillText(opt.solarTxt, W / 2, infoY);
    ctx.fillStyle = TH.mute;
    ctx.font = FB(500, 27);
    ctx.fillText(opt.lunarTxt, W / 2, infoY + 48);
    if (opt.tagline) {
      ctx.fillStyle = TH.ink; ctx.globalAlpha = 0.9;
      ctx.font = FS(400, 36, true);
      drawWrapped(ctx, '“' + opt.tagline.trim() + '”', W / 2, infoY + 122, W - 210, 48, 2);
      ctx.globalAlpha = 1;
    }
    if (opt.showPct) drawEditorialProgress(ctx, W, 1720, opt, TH, true);
    drawFooterLine(ctx, W, H - 104, TH, true);
  } else {
    const infoY = 898;
    ctx.fillStyle = TH.ink;
    ctx.font = FS(600, 29, false);
    ctx.fillText(opt.solarTxt + '  ·  ' + opt.lunarTxt.split('·')[0].trim(), W / 2, infoY);
    if (opt.tagline) {
      ctx.fillStyle = TH.mute;
      ctx.font = FS(400, 23, true);
      drawWrapped(ctx, '“' + opt.tagline.trim() + '”', W / 2, infoY + 46, W - 190, 30, 2);
    }
    if (opt.showPct) drawEditorialProgress(ctx, W, 992, opt, TH, false);
    else drawFooterLine(ctx, W, H - 56, TH, false);
  }
}

function drawStoryCanvas(cv, opt, mascot, photo = null) {
  const W = 1080, H = opt.ratio === 'story' ? 1920 : 1080;
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const photoBg = !!photo && opt.photoMode === 'bg';
  const baseTH = {
    pearl: {
      dark: false, bg1: '#fdfaf4', bg2: '#f4ebe0', bg3: '#efe1d1',
      glow1: 'rgba(232,202,166,0.34)', glow2: 'rgba(237,194,204,0.36)',
      gold: '#b89262', foil: ['#966e3a', '#e3c48e', '#b98d52', '#edd4a6', '#8a6232'],
      wax: ['#cc3252', '#9d1836', '#660b20'], waxInk: '#f8e5c7',
      frame: 'rgba(184,146,98,0.56)', frameIn: 'rgba(184,146,98,0.28)',
      ink: '#241b18', accent: '#b82042', mute: '#73635a', soft: '#968376',
      medBg: '#fffefb', medHalo: 'rgba(238,213,196,0.52)',
      petal: 'rgba(226,162,178,0.34)', botanicalWash: 'rgba(196,154,116,0.16)',
      barBg: '#e7ddd1', barFg1: '#cfa575', barFg2: '#b82042',
    },
    velvet: {
      dark: true, bg1: '#86122e', bg2: '#ab1f3f', bg3: '#650b21',
      glow1: 'rgba(255,228,186,0.2)', glow2: 'rgba(255,196,210,0.14)',
      gold: '#e8caa0', foil: ['#cca369', '#fff0ce', '#e6c48e', '#fff5dc', '#b4894d'],
      wax: ['#e4c28b', '#bd9052', '#89602a'], waxInk: '#5a0c1f',
      frame: 'rgba(238,208,166,0.54)', frameIn: 'rgba(238,208,166,0.24)',
      ink: '#fffaf5', accent: '#f6ddb4', mute: 'rgba(255,244,234,0.84)', soft: 'rgba(246,221,180,0.78)',
      medBg: 'rgba(255,250,245,0.14)', medHalo: 'rgba(245,219,180,0.32)',
      petal: 'rgba(255,228,206,0.2)', botanicalWash: 'rgba(246,221,180,0.14)',
      barBg: 'rgba(255,245,235,0.2)', barFg1: '#f5dbb4', barFg2: '#ffffff',
    },
    blush: {
      dark: false, bg1: '#fff9fa', bg2: '#fae7ed', bg3: '#f5d7e1',
      glow1: 'rgba(244,184,199,0.34)', glow2: 'rgba(238,206,174,0.28)',
      gold: '#c28a94', foil: ['#a66a75', '#eac0c8', '#c38792', '#f3d4da', '#915863'],
      wax: ['#d14465', '#a32142', '#701028'], waxInk: '#fff1e4',
      frame: 'rgba(198,136,148,0.52)', frameIn: 'rgba(198,136,148,0.25)',
      ink: '#311a21', accent: '#be2646', mute: '#7e5964', soft: '#a37b86',
      medBg: '#ffffff', medHalo: 'rgba(242,198,209,0.56)',
      petal: 'rgba(224,142,165,0.32)', botanicalWash: 'rgba(218,154,170,0.18)',
      barBg: '#eed2da', barFg1: '#d97a92', barFg2: '#be2646',
    },
    noir: {
      dark: true, bg1: '#1a1413', bg2: '#2a211f', bg3: '#14100f',
      glow1: 'rgba(214,177,128,0.17)', glow2: 'rgba(190,38,70,0.14)',
      gold: '#dab989', foil: ['#b28b54', '#f7e1ba', '#d5af76', '#faebd0', '#966f3d'],
      wax: ['#bd284a', '#8c1532', '#59081c'], waxInk: '#f8e3be',
      frame: 'rgba(218,185,137,0.5)', frameIn: 'rgba(218,185,137,0.24)',
      ink: '#fbf6ef', accent: '#ebd0a2', mute: 'rgba(244,234,222,0.78)', soft: 'rgba(220,188,142,0.78)',
      medBg: 'rgba(255,248,238,0.08)', medHalo: 'rgba(216,183,135,0.28)',
      petal: 'rgba(216,183,135,0.18)', botanicalWash: 'rgba(218,185,137,0.14)',
      barBg: 'rgba(255,246,236,0.16)', barFg1: '#c59c67', barFg2: '#f0d8b2',
    },
    rosegold: {
      dark: false, bg1: '#fff8f3', bg2: '#f9e3e6', bg3: '#eed4c2',
      glow1: 'rgba(235,190,136,0.44)', glow2: 'rgba(232,146,170,0.34)',
      gold: '#b8864b', foil: ['#8f5e2c', '#f4d69e', '#c58f50', '#fae7be', '#7e5225'],
      wax: ['#c6284d', '#931433', '#5c081c'], waxInk: '#fbe6c4',
      frame: 'rgba(189,138,78,0.64)', frameIn: 'rgba(206,120,142,0.34)',
      ink: '#2d191e', accent: '#b31f42', mute: '#75565a', soft: '#9c7873',
      medBg: '#fffdfa', medHalo: 'rgba(241,206,168,0.58)',
      petal: 'rgba(222,126,152,0.36)', botanicalWash: 'rgba(208,154,104,0.2)',
      barBg: '#ebd4ce', barFg1: '#d29e62', barFg2: '#be2646',
    },
  }[opt.theme] || {};
  const TH = photoBg ? {
    ...baseTH,
    dark: true,
    gold: '#f0d4a8',
    foil: ['#cca46c', '#fff0cf', '#e6c58e', '#fff6df', '#b48a4f'],
    frame: 'rgba(246,222,186,0.68)',
    frameIn: 'rgba(246,222,186,0.34)',
    ink: '#fffdf9',
    accent: '#fae2bc',
    mute: 'rgba(255,247,238,0.9)',
    soft: 'rgba(248,226,192,0.88)',
    medBg: 'rgba(24,16,16,0.34)',
    medHalo: 'rgba(246,216,174,0.34)',
    barBg: 'rgba(255,250,244,0.26)',
    barFg1: '#f0cc96',
    barFg2: '#ffffff',
  } : baseTH;

  const isStory = opt.ratio === 'story';
  const layout = opt.layout || 'wax';
  if (layout === 'calendar') drawTemplateCalendar(ctx, W, H, TH, opt, mascot, photo, isStory);
  else if (layout === 'editorial') drawTemplateEditorial(ctx, W, H, TH, opt, mascot, photo, isStory);
  else if (layout === 'polaroid') drawTemplatePolaroid(ctx, W, H, TH, opt, mascot, photo, isStory);
  else drawTemplateWax(ctx, W, H, TH, opt, mascot, photo, isStory);
}

function openStoryCard(initialPhotoUrl = '', initialTheme = '') {
  const wdDate = parseDate(cfg('ngay_cuoi'));
  if (!wdDate) { toast('Hãy đặt ngày cưới trước nhé', 'err'); return settings(); }
  const days = Math.ceil((wdDate - new Date().setHours(0, 0, 0, 0)) / 864e5);
  const ck = D.Checklist, done = ck.filter(r => r.trang_thai === 'Đã xong').length, pct = ck.length ? Math.round(done * 100 / ck.length) : 0;
  const ms = weddingMilestone(days);
  const presets = [
    'Hẹn nhau ngày chung đôi thật rạng rỡ nhé!',
    'Đếm từng ngày về chung một nhà.',
    'Trăm năm hạnh phúc, trọn đời bên nhau.',
  ];
  const diaryPhotos = [];
  for (const r of getDiary()) {
    for (const u of parseImgs(r.anh)) {
      if (diaryPhotos.length < 8) diaryPhotos.push(u);
    }
    if (diaryPhotos.length >= 8) break;
  }
  const opt = {
    layout: localStorage.getItem('wd_story_layout') || 'wax',
    ratio: 'story',
    theme: initialTheme === 'rosegold' ? 'rosegold' : 'pearl',
    names: localStorage.getItem('wd_story_names') || 'Phương Thảo & Công Minh',
    tagline: ms?.special ? ms.text.replace(/\s*♥$/, '') : presets[0],
    showMascot: initialTheme === 'rosegold',
    showPct: pct > 0,
    countFmt: 'days',
    photoMode: 'frame',
    photoDim: 0.54,
    photoFocusY: 0.35,
    wdDate,
    days, pct,
    solarTxt: wdDate.toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' }),
    lunarTxt: `${alStr(wdDate)} · năm ${yearName(lunar(wdDate).y)}`,
  };
  const tplBtns = [
    ['wax', 'Dấu sáp', '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="4"/><path d="M9.5 12h5"/>'],
    ['calendar', 'Lịch cưới', '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M12 16.8l-1.9-1.7a1.5 1.5 0 0 1 2-2.2 1.5 1.5 0 0 1 2 2.2z"/>'],
    ['editorial', 'Tạp chí', '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M7.5 7h9M8 17v-4a4 4 0 0 1 8 0v4"/>'],
    ['polaroid', 'Polaroid', '<rect x="4" y="4" width="16" height="16" rx="1.8"/><rect x="6.5" y="6.5" width="11" height="8.5" rx=".8"/><path d="M9 17.5h6"/>'],
  ];
  const sh = openSheet(`<form class="sh-wide"><div class="hdl"></div>
    <div class="row"><b class="sp sh-t">Thiệp đếm ngược kỷ niệm</b><button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button></div>
    <div class="st-stage"><canvas id="storyCv"></canvas></div>
    <div class="st-sec-lbl">Phong cách thiệp</div>
    <div class="st-tpls" id="stTpls">${tplBtns.map(([id, lbl, svg]) =>
      `<button type="button" class="st-tpl${opt.layout === id ? ' on' : ''}" data-tpl="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${svg}</svg>${lbl}</button>`
    ).join('')}</div>
    <div class="pillbar" id="stRatio">
      <button type="button" class="on" data-sr="story">Story dọc (9:16)</button>
      <button type="button" data-sr="square">Ảnh vuông (1:1)</button>
    </div>
    <div class="st-photo-box">
      <div class="st-photo-row">
        <input type="file" accept="image/*" id="stPhotoFile" hidden>
        <button type="button" class="btn o" id="stPickPhoto">${icon('cam', 'i s')}Chọn ảnh 2 vợ chồng</button>
        <button type="button" class="btn d" id="stClearPhoto" hidden>Bỏ ảnh</button>
      </div>
      <div id="stPhotoCtrl" hidden>
        <div class="pillbar" id="stPhotoMode" style="margin:9px 0 4px">
          <button type="button" class="on" data-pm="frame">Khung nghệ thuật</button>
          <button type="button" data-pm="bg">Nền toàn thiệp</button>
        </div>
        <div class="st-slider-row" id="stFocusRow">
          <span>Góc ảnh lên/xuống</span>
          <input type="range" id="stFocusY" min="0" max="100" value="35">
        </div>
        <div class="st-slider-row" id="stDimRow">
          <span>Độ dịu nền ảnh</span>
          <input type="range" id="stDim" min="28" max="78" value="54">
        </div>
      </div>
      ${diaryPhotos.length ? `<div style="font-size:11.5px;color:var(--ink3);margin-top:8px">Hoặc chọn nhanh từ Nhật ký:</div>
        <div class="st-diary-picks" id="stDiaryPicks">${diaryPhotos.map(u => `<button type="button" class="st-dpick" data-dp="${esc(u)}" aria-label="Dùng ảnh nhật ký">${imgTag(u)}</button>`).join('')}</div>` : ''}
    </div>
    <div class="st-sec-lbl">Bảng màu giấy mỹ thuật</div>
    <div class="st-themes" id="stThemes">
      <button type="button" class="st-th ${opt.theme === 'pearl' ? 'on' : ''}" data-st="pearl"><i class="st-sw" style="background:linear-gradient(135deg,#fdfaf4,#e8d6be)"></i>Ngọc trai</button>
      <button type="button" class="st-th ${opt.theme === 'velvet' ? 'on' : ''}" data-st="velvet"><i class="st-sw" style="background:linear-gradient(135deg,#8e1532,#c42b4d)"></i>Đỏ nhung</button>
      <button type="button" class="st-th ${opt.theme === 'blush' ? 'on' : ''}" data-st="blush"><i class="st-sw" style="background:linear-gradient(135deg,#fff8fa,#f4c7d3)"></i>Hồng phấn</button>
      <button type="button" class="st-th ${opt.theme === 'noir' ? 'on' : ''}" data-st="noir"><i class="st-sw" style="background:linear-gradient(135deg,#1d1716,#44342d)"></i>Lụa đêm</button>
      <button type="button" class="st-th ${opt.theme === 'rosegold' ? 'on' : ''}" data-st="rosegold"><i class="st-sw" style="background:linear-gradient(135deg,#fff5ed,#f2bcc8 55%,#d5a266)"></i>Vườn hồng</button>
    </div>
    <label>Tên hai vợ chồng (tuỳ chọn)</label>
    <input type="text" id="stNames" maxlength="40" value="${esc(opt.names)}" placeholder="Nhập tên hai vợ chồng…">
    <label>Lời nhắn trên thiệp</label>
    <input type="text" id="stTag" maxlength="80" value="${esc(opt.tagline)}" placeholder="Nhập lời nhắn nhỏ của hai vợ chồng…">
    <div class="st-presets" id="stPresets">${presets.map(p => `<button type="button">${esc(p)}</button>`).join('')}</div>
    <div class="st-opts">
      ${Math.abs(days) >= 31 ? `<label class="st-chk"><input type="checkbox" id="stYm">Đếm theo tháng & ngày</label>` : ''}
      <label class="st-chk"><input type="checkbox" id="stMascot"${opt.showMascot ? ' checked' : ''}>Hiện bé hoa hồng</label>
      <label class="st-chk"><input type="checkbox" id="stPct"${opt.showPct ? ' checked' : ''}>Hiện tiến độ (${pct}%)</label>
    </div>
    <div class="qa" style="margin-top:14px">
      <button type="button" class="btn" id="stSave">${icon('dl', 'i s')}Tải ảnh PNG</button>
      <button type="button" class="btn o" id="stShare">${icon('share', 'i s')}Chia sẻ ngay</button>
    </div>
  </form>`);
  const cv = $('#storyCv');
  let mascot = null, couplePhoto = null, photoTainted = false;
  const syncPhotoUI = () => {
    const has = !!couplePhoto;
    $('#stClearPhoto').hidden = !has;
    $('#stPhotoCtrl').hidden = !has;
    $('#stDimRow').style.display = has && opt.photoMode === 'bg' ? 'flex' : 'none';
  };
  const redraw = (allowImg = true) => drawStoryCanvas(cv, opt, allowImg ? mascot : null, allowImg ? couplePhoto : null);
  const preloadStoryFonts = () => {
    if (!document.fonts?.load) return Promise.resolve();
    const vnSample = 'Phương Thảo & Công Minh ngày nữa về chung một nhà Đánh dấu';
    return Promise.all([
      document.fonts.load('700 56px "Charm"', vnSample),
      document.fonts.load('400 44px "Charm"', vnSample),
      document.fonts.load('600 96px "Playfair Display"', vnSample + ' 0123456789'),
      document.fonts.load('italic 500 44px "Playfair Display"', vnSample),
      document.fonts.load('italic 400 38px "Playfair Display"', vnSample),
      document.fonts.load('600 22px "Be Vietnam Pro"', vnSample),
    ]).catch(() => {});
  };
  Promise.all([loadStoryMascot(), preloadStoryFonts().then(() => document.fonts?.ready)]).then(([img]) => { mascot = img; redraw(true); });
  redraw(false);

  const setRemotePhoto = async url => {
    const res = await loadImageForCanvas(imgFull(url));
    if (!res) { toast('Không tải được ảnh này vào thiệp', 'err'); return; }
    couplePhoto = res.img;
    photoTainted = res.tainted;
    syncPhotoUI();
    redraw(true);
  };
  if (initialPhotoUrl) setRemotePhoto(initialPhotoUrl);

  const exportBlob = () => new Promise((resolve, reject) => {
    try {
      cv.toBlob(b => b ? resolve(b) : reject(new Error('Không tạo được ảnh')), 'image/png');
    } catch (err) {
      if (photoTainted) {
        toast('Ảnh từ Drive bị trình duyệt chặn xuất trực tiếp — chọn ảnh từ máy để tải PNG sắc nét nhé!', 'err');
      }
      redraw(false);
      cv.toBlob(b => b ? resolve(b) : reject(err), 'image/png');
    }
  });

  $('#stTpls').onclick = e => {
    const b = e.target.closest('[data-tpl]'); if (!b) return;
    opt.layout = b.dataset.tpl;
    localStorage.setItem('wd_story_layout', opt.layout);
    $('#stTpls').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    redraw(true);
  };
  $('#stPickPhoto').onclick = () => $('#stPhotoFile').click();
  $('#stPhotoFile').onchange = e => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        couplePhoto = img;
        photoTainted = false;
        $('#stDiaryPicks')?.querySelectorAll('.st-dpick').forEach(x => x.classList.remove('on'));
        syncPhotoUI();
        redraw(true);
        toast('Đã ghép ảnh hai vợ chồng lên thiệp ♥');
      };
      img.onerror = () => toast('Không đọc được ảnh này', 'err');
      img.src = reader.result;
    };
    reader.readAsDataURL(f);
  };
  $('#stClearPhoto').onclick = () => {
    couplePhoto = null; photoTainted = false;
    $('#stDiaryPicks')?.querySelectorAll('.st-dpick').forEach(x => x.classList.remove('on'));
    syncPhotoUI();
    redraw(true);
  };
  $('#stPhotoMode').onclick = e => {
    const b = e.target.closest('[data-pm]'); if (!b) return;
    opt.photoMode = b.dataset.pm;
    $('#stPhotoMode').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    syncPhotoUI();
    redraw(true);
  };
  $('#stFocusY').oninput = e => { opt.photoFocusY = Number(e.target.value) / 100; redraw(true); };
  $('#stDim').oninput = e => { opt.photoDim = Number(e.target.value) / 100; redraw(true); };
  $('#stDiaryPicks')?.addEventListener('click', e => {
    const b = e.target.closest('[data-dp]'); if (!b) return;
    $('#stDiaryPicks').querySelectorAll('.st-dpick').forEach(x => x.classList.toggle('on', x === b));
    setRemotePhoto(b.dataset.dp);
  });

  $('#stRatio').onclick = e => {
    const b = e.target.closest('[data-sr]'); if (!b) return;
    opt.ratio = b.dataset.sr;
    $('#stRatio').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    redraw(true);
  };
  $('#stThemes').onclick = e => {
    const b = e.target.closest('[data-st]'); if (!b) return;
    opt.theme = b.dataset.st;
    $('#stThemes').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    redraw(true);
  };
  $('#stNames').oninput = e => { opt.names = e.target.value; localStorage.setItem('wd_story_names', opt.names); redraw(true); };
  $('#stTag').oninput = e => { opt.tagline = e.target.value; redraw(true); };
  $('#stPresets').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    opt.tagline = b.textContent; $('#stTag').value = opt.tagline; redraw(true);
  };
  const ymChk = $('#stYm');
  if (ymChk) ymChk.onchange = e => { opt.countFmt = e.target.checked ? 'ym' : 'days'; redraw(true); };
  $('#stMascot').onchange = e => { opt.showMascot = e.target.checked; redraw(true); };
  $('#stPct').onchange = e => { opt.showPct = e.target.checked; redraw(true); };

  const getFname = () => `thiep-${opt.layout}-${couplePhoto ? 'anh-' + opt.photoMode : opt.theme}-${opt.ratio}.png`;
  const downloadBlob = blob => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = getFname();
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast('Đã lưu thiệp kỷ niệm ♥');
  };
  $('#stSave').onclick = () => exportBlob().then(downloadBlob).catch(e => toast('Lỗi lưu ảnh: ' + e.message, 'err'));
  $('#stShare').onclick = async () => {
    try {
      const blob = await exportBlob();
      const file = new File([blob], getFname(), { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Đếm ngược ngày cưới ♥' });
      } else {
        downloadBlob(blob);
      }
    } catch (e) {
      if (e?.name !== 'AbortError') toast('Không chia sẻ được: ' + e.message, 'err');
    }
  };
}

function copyText(txt, okMsg = 'Đã copy ♥', title = 'Sao chép nội dung') {
  const fallbackExec = () => {
    try {
      const ta = document.createElement('textarea');
      ta.value = txt;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0;font-size:16px;opacity:0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, txt.length);
      const ok = document.execCommand && document.execCommand('copy');
      ta.remove();
      return !!ok;
    } catch { return false; }
  };
  const showManualSheet = () => {
    const sh = openSheet(`<form><div class="hdl"></div>
      <div class="row"><b class="sp sh-t">${esc(title)}</b><button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button></div>
      <p style="font-size:12.5px;color:var(--mute);margin:6px 0 8px">Trình duyệt đang chặn copy tự động — anh/chị chạm vào ô dưới rồi bấm Sao chép nhé:</p>
      <textarea readonly id="cpManual" style="min-height:160px;font-size:13.5px">${esc(txt)}</textarea>
      <div class="qa" style="margin-top:10px"><button type="button" class="btn" id="cpSelAll">Chọn tất cả</button><button type="button" class="btn o" data-close>Đóng</button></div>
    </form>`);
    const ta = sh.querySelector('#cpManual');
    const sel = () => { ta?.focus(); ta?.select(); ta?.setSelectionRange(0, txt.length); };
    sh.querySelector('#cpSelAll')?.addEventListener('click', () => {
      sel();
      try { if (document.execCommand?.('copy')) { closeSheet(); toast(okMsg); } } catch {}
    });
    setTimeout(sel, 80);
  };
  if (navigator.clipboard?.writeText && window.isSecureContext) {
    navigator.clipboard.writeText(txt).then(() => toast(okMsg), () => {
      if (fallbackExec()) toast(okMsg);
      else showManualSheet();
    });
  } else if (fallbackExec()) {
    toast(okMsg);
  } else {
    showManualSheet();
  }
}

function syncBodyLock() {
  const anyOpen = ['#sheet', '#picker', '#lightbox', '#celebrate', '#mailModal', '#roleGate', '#dlg'].some(s => {
    const el = $(s);
    return el && !el.hidden;
  });
  document.body.classList.toggle('lock', anyOpen);
}
let dlgResolver = null;
function closeConfirm(res = false) {
  const el = $('#dlg');
  const fn = dlgResolver; dlgResolver = null;
  if (el && !el.hidden) {
    closeOverlaySmooth(el, () => { el.innerHTML = ''; syncBodyLock(); });
  } else if (el) {
    el.hidden = true; el.innerHTML = ''; syncBodyLock();
  }
  if (fn) fn(Boolean(res));
}
function openConfirm({ title, msg = '', okText = 'Đồng ý', cancelText = 'Huỷ', danger = false, img = 'mascot/think', tone = '', tags = [] }) {
  if (dlgResolver) closeConfirm(false);
  const el = $('#dlg');
  if (!el) return Promise.resolve(false);
  return new Promise(resolve => {
    cancelCloseSmooth(el);
    dlgResolver = resolve;
    el.innerHTML = `<div class="dlg-card" role="dialog" aria-modal="true">
      <div class="dlg-ic ${tone}"><img src="${IMG(img)}" alt=""></div>
      <h3 class="dlg-t">${esc(title)}</h3>
      ${msg ? `<p class="dlg-m">${esc(msg)}</p>` : ''}
      ${tags.length ? `<div class="dlg-tags">${tags.map(([cls, txt]) => `<span class="tag ${cls}">${esc(txt)}</span>`).join('')}</div>` : ''}
      <div class="dlg-acts">
        <button type="button" class="btn o" data-dlg-no>${esc(cancelText)}</button>
        <button type="button" class="btn ${danger ? 'd' : ''}" data-dlg-ok>${esc(okText)}</button>
      </div>
    </div>`;
    el.hidden = false;
    syncBodyLock();
  });
}

function toast(msg, type = 'ok', onUndo = null) {
  if (typeof type === 'function') { onUndo = type; type = 'ok'; }
  const t = $('#toast');
  undoFn = onUndo || null;
  t.className = `show ${type}`;
  t.innerHTML = `<i class="tic">${type === 'err' ? '!' : '✓'}</i><span>${esc(msg)}</span>${onUndo ? `<button type="button" data-undo>Hoàn tác</button>` : ''}`;
  clearTimeout(t._h);
  const ms = onUndo ? 4200 : (String(msg || '').length > 40 ? 3600 : 2500);
  t._h = setTimeout(() => { t.classList.remove('show'); undoFn = null; }, ms);
}

// Ăn mừng khi hoàn thành việc quan trọng / xong trọn 1 giai đoạn Checklist
let celUndoFn = null;
const HI_PRAISE = [
  'Gỡ xong việc quan trọng rồi, nhẹ hẳn người nha ♥',
  'Đỉnh quá hai vợ chồng ơi! Xong thêm một mốc lớn ♥',
  'Xuất sắc! Từng bước gần ngày chung đôi hơn rồi ♥',
  'Quá giỏi luôn! Cố lên hai vợ chồng nhé ♥',
];
let hiPraiseIdx = 0;
function closeCelebrate() {
  const el = $('#celebrate');
  if (!el) return;
  celUndoFn = null;
  closeOverlaySmooth(el, () => {
    el.innerHTML = '';
    syncBodyLock();
  });
}
function showCelebrate({ badge, title, msg, onUndo, cls = '', extra = '', mascotImg = '', check = true, actions = '', closeText = 'Tuyệt quá ♥' }) {
  const el = $('#celebrate');
  if (!el) return;
  cancelCloseSmooth(el);
  celUndoFn = onUndo || null;
  const mPath = mascotImg || 'mascot/wave';
  const isCouple = mPath.includes('stage5') || mPath.includes('stage6');
  el.innerHTML = `<div class="cel-card ${esc(cls)}">
    <div class="cel-mascot ${isCouple ? 'is-couple' : ''}"><img src="${IMG(mPath)}" alt=""></div>
    <span class="cel-badge">${check ? '✓ ' : ''}${esc(badge)}</span>
    <h3 class="cel-title">${esc(title)}</h3>
    <p class="cel-msg">${esc(msg)}</p>
    ${extra}
    <div class="cel-actions">
      ${onUndo ? `<button type="button" class="btn o" data-cel-undo>Hoàn tác</button>` : ''}
      <button type="button" class="btn ${actions ? 'o' : ''}" data-cel-close>${esc(closeText)}</button>
      ${actions}
    </div>
  </div>`;
  el.hidden = false;
  document.body.classList.add('lock');
}
const TASK_PRAISE = [
  'Xong thêm một việc rồi, giỏi quá ♥',
  'Nhẹ hẳn một đầu việc nha hai vợ chồng ♥',
  'Gần ngày chung đôi thêm một bước rồi đó ♥',
  'Gọn gàng quá luôn! Tiếp đà này nhé ♥',
];
let taskPraiseIdx = 0;
function celebrateTask(r, prev, pt = null) {
  const undo = prev ? () => { save('Checklist', prev); toast('Đã hoàn tác'); } : null;
  const all = D.Checklist || [];
  if (all.length >= 2 && all.every(x => x.trang_thai === 'Đã xong')) {
    playSfx('chime'); haptic([18, 40, 22, 40, 30]);
    spawnGateHearts();
    setTimeout(spawnGateHearts, 320);
    showCelebrate({
      badge: 'Hoàn thành 100% ♥',
      title: 'Tuyệt vời quá hai vợ chồng ơi!',
      msg: 'Cả hai đã hoàn thành trọn vẹn toàn bộ danh sách chuẩn bị cưới rồi — giờ chỉ cần thật rạng rỡ đón ngày trọng đại thôi ♥',
      onUndo: undo,
    });
    return;
  }
  if (r.giai_doan) {
    const phaseRows = all.filter(x => x.giai_doan === r.giai_doan);
    if (phaseRows.length >= 2 && phaseRows.every(x => x.trang_thai === 'Đã xong')) {
      const pName = String(r.giai_doan).replace(/^GĐ \d+:\s*/, '').replace(/\s*\(.*?\)\s*$/, '').trim() || r.giai_doan;
      playSfx('chime'); haptic([16, 35, 22]);
      spawnGateHearts();
      showCelebrate({
        badge: 'Xong trọn 1 giai đoạn',
        title: 'Xuất sắc luôn vợ chồng ơi!',
        msg: `Đã hoàn thành 100% "${pName}" rồi — thưởng nhau một buổi đi ăn ngon hoặc ly trà sữa ăn mừng ngay nhé ♥`,
        onUndo: undo,
      });
      return;
    }
  }
  if (pt) spawnSparkBurst(pt.x, pt.y, r.uu_tien === 'Cao' ? 'gold' : 'check');
  if (r.uu_tien === 'Cao') {
    playSfx('chime'); haptic([12, 30, 16]);
    spawnGateHearts();
    toast(HI_PRAISE[hiPraiseIdx++ % HI_PRAISE.length], undo);
    return;
  }
  playSfx('tick'); haptic(12);
  toast(TASK_PRAISE[taskPraiseIdx++ % TASK_PRAISE.length], undo);
}

// Tương tác bé hoa hồng thông minh theo ngữ cảnh & easter egg 5 chạm trên trang Tổng quan
const HOME_SAYS = [
  'Vợ xinh lắm, nhớ uống đủ nước nha ♥',
  'Mở phong thư xem chồng nhắn gì nè ♥',
  'Cứ từ từ tận hưởng, có chồng đây rồi ♥',
  'Lưu vài tấm ảnh vào Kỷ niệm nhé ♥',
  'Thử phối Bảng màu tiệc xem sao nào ♥',
  'Xong một giai đoạn là có bất ngờ đó ♥',
];
const HOME_SAYS_GROOM = [
  'Chú rể nhớ hỏi vợ ăn uống chưa nha ♥',
  'Ghé Hộp thư viết vài dòng cho vợ nhé ♥',
  'Vào Vendor thả tim mẫu vợ lưu nào ♥',
  'Gỡ từng việc cùng vợ là nhẹ tênh ♥',
  'Lưu thêm ảnh hai đứa vào Kỷ niệm nhé ♥',
];
function homeMascotMood(now = new Date(), days = null, lateN = 0, heroMail = null) {
  if (days === null) return 'think';
  const h = now.getHours();
  if (h >= 22 || h < 5) return 'sleep';
  if (heroMail?.unread && heroMail.kind !== 'rt') return 'wave';
  if (lateN > 0) return 'alert';
  return 'wave';
}
function buildHomeSays() {
  const role = getRole(), isGroom = role === 'chong';
  const now = new Date(), h = now.getHours();
  const dyn = [];
  if (h >= 22 || h < 5) {
    dyn.push(isGroom ? 'Khuya rồi, chúc vợ ngủ ngon rồi nghỉ nhé ♥' : 'Muộn rồi vợ ơi, ngủ sớm cho rạng rỡ nha ♥');
  }
  const ck = D?.Checklist || [];
  const lateN = ck.filter(r => r.trang_thai !== 'Đã xong' && isLate(r.deadline)).length;
  if (lateN > 0) {
    dyn.push(`Có ${lateN} việc hơi trễ, gỡ dần là xong ♥`);
  }
  // Tìm giai đoạn sắp hoàn thành nhất (còn 1–3 việc)
  const phases = sortOrderedGroups([...new Set(ck.map(r => r.giai_doan).filter(Boolean))]);
  let bestPhase = null;
  for (const g of phases) {
    const rows = ck.filter(r => r.giai_doan === g);
    const left = rows.filter(r => r.trang_thai !== 'Đã xong').length;
    if (left >= 1 && left <= 3 && (!bestPhase || left < bestPhase.left)) bestPhase = { g, left };
  }
  if (bestPhase) {
    const pName = String(bestPhase.g).replace(/^GĐ \d+:\s*/, '').replace(/\s*\(.*?\)\s*$/, '').trim() || bestPhase.g;
    dyn.push(`Còn ${bestPhase.left} việc là xong "${pName}" ♥`);
  }
  // Kiểm tra Vendor người thương thả tim mà mình chưa thả
  const vds = D?.Vendor || [];
  const partnerLiked = vds.filter(r => {
    const vt = voteOf(r.id);
    return isGroom ? (vt.v && !vt.c) : (vt.c && !vt.v);
  }).length;
  if (partnerLiked > 0) {
    dyn.push(isGroom
      ? `Vợ vừa thả tim ${partnerLiked} mẫu Vendor, vào xem nè ♥`
      : `Chồng vừa thả tim ${partnerLiked} mẫu Vendor, vào xem nè ♥`);
  }
  return [...dyn, ...(isGroom ? HOME_SAYS_GROOM : HOME_SAYS)];
}
let homeSayIdx = 0, mascotCombo = 0, mascotComboTimer = null;
// Chạm Bé Hoa Hồng trong khung chăm hoa: chạy hiệu ứng và trả về câu bé nói (chạm 5 lần liền ra câu bất ngờ)
function mascotTapSay(e, img, says = buildHomeSays()) {
  mascotCombo++;
  clearTimeout(mascotComboTimer);
  mascotComboTimer = setTimeout(() => { mascotCombo = 0; }, 3200);
  const pt = pointFromEvt(e, img);
  spawnSparkBurst(pt.x, pt.y, 'mascot');
  if (mascotCombo >= 5) {
    mascotCombo = 0;
    playSfx('chime'); haptic([14, 30, 14, 30, 24]);
    spawnGateHearts();
    return getRole() === 'chong'
      ? 'Á à! Chọc bé 5 cái liền, thưởng chồng 1000 điểm ♥'
      : 'Á à! Chạm bé 5 cái liền, thưởng vợ một cái ôm ♥';
  }
  playSfx('tap'); haptic(8);
  return says[homeSayIdx++ % says.length];
}

