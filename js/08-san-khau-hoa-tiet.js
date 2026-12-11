// ---------- Chi tiết sân khấu cưới Việt ----------
function drawChampagneTower(ctx, cx, by, c2) {
  const gw = 30, gh = 28;
  const wine = ctx.createLinearGradient(0, by - 130, 0, by);
  wine.addColorStop(0, '#FFF1C2'); wine.addColorStop(1, mixHex(c2, '#E8B54E', 0.5));
  // Bàn tròn phủ khăn
  ctx.fillStyle = 'rgba(255,250,240,0.9)';
  ctx.beginPath(); ctx.ellipse(cx, by + 2, 74, 10, 0, 0, Math.PI * 2); ctx.fill();
  for (let tier = 0; tier < 4; tier++) {
    const n = 4 - tier, y = by - tier * gh;
    for (let i = 0; i < n; i++) {
      const gx = cx + (i - (n - 1) / 2) * gw;
      ctx.strokeStyle = 'rgba(255,252,244,0.85)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(gx, y - 4); ctx.lineTo(gx, y - 14); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(gx, y - 3, 7, 2, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = wine;
      ctx.beginPath(); ctx.moveTo(gx - 13, y - 24); ctx.quadraticCurveTo(gx, y - 6, gx + 13, y - 24); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(gx, y - 24, 13, 3, 0, 0, Math.PI * 2); ctx.stroke();
    }
  }
  // Ánh lấp lánh trên đỉnh tháp
  drawSpark(ctx, cx + 6, by - 4 * gh + 2, 7, '#FFFDF2');
}
function drawWeddingCake(ctx, cx, by, cols) {
  const { c0, c1, c2 } = cols;
  const icing = mixHex(c0, '#FFFFFF', 0.5);
  ctx.fillStyle = metalGrad(ctx, cx - 50, by - 8, cx + 50, by + 6, c2);
  ctx.beginPath(); ctx.ellipse(cx, by, 52, 9, 0, 0, Math.PI * 2); ctx.fill();
  [[44, 34], [33, 30], [22, 26]].reduce((y, [w, h]) => {
    const g = ctx.createLinearGradient(cx - w, 0, cx + w, 0);
    g.addColorStop(0, mixHex(icing, '#C9BBA8', 0.35)); g.addColorStop(0.4, icing); g.addColorStop(1, mixHex(icing, '#B9AA96', 0.4));
    ctx.fillStyle = g; ctx.fillRect(cx - w, y - h, w * 2, h);
    ctx.fillStyle = icing; ctx.beginPath(); ctx.ellipse(cx, y - h, w, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c1; ctx.fillRect(cx - w, y - 10, w * 2, 4);
    return y - h;
  }, by - 4);
  drawGardenRose(ctx, cx - 8, by - 96, 10, c1, mulberry32(77));
  drawGardenRose(ctx, cx + 8, by - 92, 8, mixHex(c0, '#FFFFFF', 0.3), mulberry32(78));
}
function drawLantern(ctx, cx, cy, sc, red, gold) {
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(sc, sc);
  const glow = ctx.createRadialGradient(0, 0, 6, 0, 0, 90);
  glow.addColorStop(0, 'rgba(255,190,120,0.42)'); glow.addColorStop(1, 'rgba(255,170,90,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, 90, 0, Math.PI * 2); ctx.fill();
  const body = ctx.createRadialGradient(-10, -8, 4, 0, 0, 46);
  body.addColorStop(0, mixHex(red, '#FFD9A8', 0.45)); body.addColorStop(0.6, red); body.addColorStop(1, mixHex(red, '#2A0C0C', 0.4));
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, 0, 40, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = rgbaHex(gold, 0.55); ctx.lineWidth = 1.4;
  for (const rx of [14, 28]) { ctx.beginPath(); ctx.ellipse(0, 0, rx, 34, 0, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = metalGrad(ctx, -18, -40, 18, -30, gold);
  ctx.fillRect(-18, -40, 36, 8); ctx.fillRect(-18, 32, 36, 8);
  ctx.strokeStyle = rgbaHex(red, 0.9); ctx.lineWidth = 2;
  for (let i = -8; i <= 8; i += 4) { ctx.beginPath(); ctx.moveTo(i, 40); ctx.lineTo(i * 1.2, 70); ctx.stroke(); }
  ctx.restore();
}
function drawVignette(ctx, W, H, a = 0.34) {
  const vig = ctx.createRadialGradient(W / 2, H * 0.48, W * 0.32, W / 2, H * 0.48, W * 0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, `rgba(18,10,8,${a})`);
  ctx.fillStyle = vig; ctx.fillRect(0, 0, W, H);
}
const HY_FONT = s => `700 ${s}px "Noto Serif SC","Noto Serif CJK SC","Songti SC","SimSun","Microsoft YaHei",serif`;

// ---------- Hoạ tiết & Đạo cụ Đám cưới Việt Nam Miền Bắc ----------
function drawLotus(ctx, x, y, r, petalHex, goldHex, rng) {
  ctx.save();
  ctx.translate(x, y);
  // Bóng đổ mềm tự nhiên
  ctx.fillStyle = 'rgba(20,10,8,0.18)';
  ctx.beginPath(); ctx.ellipse(r * 0.08, r * 0.14, r * 1.05, r * 0.92, 0, 0, Math.PI * 2); ctx.fill();
  const deep = mixHex(petalHex, '#3A121C', 0.34);
  const mid = mixHex(petalHex, '#FFF7F2', 0.12);
  const tip = mixHex(petalHex, '#FFFFFF', 0.45);
  // 2 lớp cánh sen mềm mại có chiều sâu thay vì cánh sao nhọn phẳng
  const layers = [
    { n: 9, len: r * 1.06, w: r * 0.44, off: 0, c0: deep, c1: petalHex, c2: tip },
    { n: 7, len: r * 0.78, w: r * 0.34, off: 0.28, c0: mixHex(petalHex, '#4A1822', 0.22), c1: mid, c2: '#FFFDF8' },
  ];
  layers.forEach(ly => {
    for (let i = 0; i < ly.n; i++) {
      const a = ly.off + (i / ly.n) * Math.PI * 2 + (rng ? (rng() - 0.5) * 0.09 : 0);
      ctx.save(); ctx.rotate(a);
      const g = ctx.createLinearGradient(0, 0, 0, -ly.len);
      g.addColorStop(0, ly.c0); g.addColorStop(0.55, ly.c1); g.addColorStop(1, ly.c2);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-ly.w, -ly.len * 0.32, -ly.w * 0.82, -ly.len * 0.82, 0, -ly.len);
      ctx.bezierCurveTo(ly.w * 0.82, -ly.len * 0.82, ly.w, -ly.len * 0.32, 0, 0);
      ctx.fill();
      ctx.strokeStyle = rgbaHex('#FFFFFF', 0.32); ctx.lineWidth = 0.8; ctx.stroke();
      ctx.restore();
    }
  });
  const cg = ctx.createRadialGradient(-r * 0.05, -r * 0.05, 1, 0, 0, r * 0.26);
  cg.addColorStop(0, '#FFF7C8'); cg.addColorStop(0.6, mixHex(goldHex, '#DFB048', 0.55)); cg.addColorStop(1, '#8C6220');
  ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function drawCoupleScrolls(ctx, lx, rx, y, h, redHex, goldHex, textHex) {
  const lines = [
    ['TRĂM', 'NĂM', 'TÌNH', 'VIÊN', 'MÃN'],
    ['BẠC', 'ĐẦU', 'NGHĨA', 'PHU', 'THÊ'],
  ];
  [lx, rx].forEach((cx, idx) => {
    ctx.save();
    ctx.shadowColor = 'rgba(18,8,6,0.38)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
    const g = ctx.createLinearGradient(cx - 32, y, cx + 32, y + h);
    g.addColorStop(0, mixHex(redHex, '#FFD5A5', 0.14)); g.addColorStop(0.5, redHex); g.addColorStop(1, mixHex(redHex, '#2E0A0C', 0.34));
    ctx.fillStyle = g;
    rrect(ctx, cx - 30, y, 60, h, 6); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = metalGrad(ctx, cx - 30, y, cx + 30, y + h, goldHex); ctx.lineWidth = 2.4;
    rrect(ctx, cx - 25, y + 6, 50, h - 12, 4); ctx.stroke();
    // Trục gỗ 2 đầu liễn
    ctx.fillStyle = metalGrad(ctx, cx - 36, y - 4, cx + 36, y + 6, goldHex);
    rrect(ctx, cx - 36, y - 4, 72, 9, 4); ctx.fill();
    rrect(ctx, cx - 36, y + h - 5, 72, 9, 4); ctx.fill();
    // Tua rua vàng đáy liễn
    ctx.strokeStyle = mixHex(goldHex, '#FFF0B8', 0.35); ctx.lineWidth = 1.6;
    for (let dx = -6; dx <= 6; dx += 3) {
      ctx.beginPath(); ctx.moveTo(cx + dx, y + h + 4); ctx.lineTo(cx + dx * 1.15, y + h + 26); ctx.stroke();
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = textHex; ctx.font = '700 15px "Playfair Display",Georgia,serif';
    const words = lines[idx];
    words.forEach((w, wi) => ctx.fillText(w, cx, y + 40 + wi * ((h - 72) / (words.length - 1))));
    ctx.restore();
  });
}
function drawIncenseBurnerSet(ctx, cx, by, goldHex) {
  ctx.save();
  // Đỉnh đồng 3 chân miền Bắc
  ctx.shadowColor = 'rgba(20,10,6,0.35)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5;
  ctx.fillStyle = metalGrad(ctx, cx - 40, by - 56, cx + 40, by, goldHex);
  // Tai đỉnh 2 bên
  ctx.strokeStyle = metalGrad(ctx, cx - 44, by - 46, cx + 44, by - 16, goldHex); ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(cx - 32, by - 28, 11, Math.PI * 0.5, Math.PI * 1.65); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx + 32, by - 28, 11, -Math.PI * 0.65, Math.PI * 0.5); ctx.stroke();
  // Chân đỉnh + thân đỉnh
  ctx.beginPath();
  ctx.moveTo(cx - 30, by - 36); ctx.quadraticCurveTo(cx - 28, by - 4, cx, by - 4);
  ctx.quadraticCurveTo(cx + 28, by - 4, cx + 30, by - 36); ctx.closePath(); ctx.fill();
  ctx.fillRect(cx - 22, by - 6, 7, 10); ctx.fillRect(cx + 15, by - 6, 7, 10);
  // Nắp đỉnh có hình nghê nhỏ
  ctx.beginPath(); ctx.ellipse(cx, by - 36, 32, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx - 24, by - 38); ctx.quadraticCurveTo(cx, by - 62, cx + 24, by - 38); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(cx, by - 56, 6, 0, Math.PI * 2); ctx.fill();
  // Đôi hạc đồng đứng trên mai rùa 2 bên (biểu tượng bàn thờ Bắc Bộ)
  for (const dir of [-1, 1]) {
    const hx = cx + dir * 68;
    ctx.fillStyle = metalGrad(ctx, hx - 14, by - 64, hx + 14, by + 4, goldHex);
    ctx.beginPath(); ctx.ellipse(hx, by + 2, 14, 5, 0, 0, Math.PI * 2); ctx.fill(); // rùa
    ctx.strokeStyle = metalGrad(ctx, hx - 10, by - 62, hx + 10, by, goldHex); ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(hx - 2, by); ctx.lineTo(hx - 2, by - 26); ctx.moveTo(hx + 3, by); ctx.lineTo(hx + 3, by - 26); ctx.stroke(); // chân hạc
    ctx.beginPath(); ctx.ellipse(hx, by - 32, 11, 7, dir * -0.25, 0, Math.PI * 2); ctx.fill(); // thân hạc
    ctx.beginPath(); ctx.moveTo(hx - dir * 4, by - 36); ctx.quadraticCurveTo(hx - dir * 10, by - 54, hx - dir * 2, by - 60); ctx.stroke(); // cổ hạc
    ctx.beginPath(); ctx.arc(hx - dir * 2, by - 60, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(hx - dir * 4, by - 60); ctx.lineTo(hx - dir * 13, by - 58); ctx.stroke(); // mỏ ngậm sen
  }
  ctx.restore();
}
function drawTrapAnHoi(ctx, cx, by, sc, redHex, goldHex, kind = 'covered', cols = null) {
  ctx.save();
  ctx.translate(cx, by); ctx.scale(sc, sc);
  const gMetal = metalGrad(ctx, -56, -8, 56, 12, goldHex);
  const deepLacq = mixHex(redHex, '#220608', 0.44);
  // Bóng đổ mềm xuống mặt bàn lụa
  ctx.fillStyle = 'rgba(22,12,8,0.26)';
  ctx.beginPath(); ctx.ellipse(2, 16, 52, 9, 0, 0, Math.PI * 2); ctx.fill();
  // Đế chân mâm sơn son thếp vàng 3D
  const baseG = ctx.createLinearGradient(-40, 2, 40, 16);
  baseG.addColorStop(0, deepLacq); baseG.addColorStop(0.42, mixHex(redHex, '#FFE4BE', 0.16)); baseG.addColorStop(1, deepLacq);
  ctx.fillStyle = baseG;
  ctx.beginPath(); ctx.moveTo(-42, 2); ctx.lineTo(-30, 15); ctx.quadraticCurveTo(0, 18, 30, 15); ctx.lineTo(42, 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = gMetal;
  ctx.beginPath(); ctx.ellipse(0, 2, 54, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = rgbaHex('#FFF7DF', 0.45); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.ellipse(0, 1, 49, 8, 0, Math.PI, Math.PI * 2); ctx.stroke();

  if (kind === 'covered' || kind === 'silk') {
    // Mâm tráp phủ khăn gấm/nhung rủ nếp mềm + chỏm nút vàng + chữ 囍 thêu nổi (đúng tráp ăn hỏi miền Bắc thực tế)
    const tg = ctx.createLinearGradient(-46, 0, 46, 0);
    tg.addColorStop(0, mixHex(redHex, '#1D0608', 0.45));
    tg.addColorStop(0.28, mixHex(redHex, '#FFE5BE', 0.22));
    tg.addColorStop(0.56, redHex);
    tg.addColorStop(0.82, mixHex(redHex, '#FFE0B4', 0.12));
    tg.addColorStop(1, mixHex(redHex, '#1D0608', 0.48));
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.moveTo(-46, 1); ctx.lineTo(-44, -26);
    ctx.bezierCurveTo(-42, -68, 42, -68, 44, -26);
    ctx.lineTo(46, 1); ctx.quadraticCurveTo(0, 8, -46, 1); ctx.closePath(); ctx.fill();
    // Nếp rủ mềm trên khăn gấm
    ctx.strokeStyle = 'rgba(255,244,220,0.16)'; ctx.lineWidth = 1.6;
    for (const fx of [-22, 0, 22]) { ctx.beginPath(); ctx.moveTo(fx * 0.4, -56); ctx.quadraticCurveTo(fx * 1.1, -24, fx, 2); ctx.stroke(); }
    // Dải viền chỉ vàng & núm chụp vàng đỉnh tráp
    ctx.fillStyle = gMetal; ctx.fillRect(-45, -26, 90, 5.5);
    ctx.beginPath(); ctx.ellipse(0, -58, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -64, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = mixHex(goldHex, '#FFF4C8', 0.48); ctx.font = HY_FONT(21); ctx.fillText('囍', 0, -10);
    if (kind === 'silk' && cols) drawGardenRose(ctx, 26, -32, 11, mixHex(cols.c0, '#FFFFFF', 0.35), mulberry32(47));
  } else if (kind === 'banhcom') {
    // Tháp hộp bánh cốm Hàng Than xanh cốm trầm sang trọng, có đổ bóng & nơ lụa
    const rows = [[4, 0], [3, -17], [2, -34], [1, -51]];
    rows.forEach(([n, ry]) => {
      for (let i = 0; i < n; i++) {
        const bx = (i - (n - 1) / 2) * 20;
        const bg = ctx.createLinearGradient(bx - 9, ry - 16, bx + 9, ry);
        bg.addColorStop(0, '#5E915B'); bg.addColorStop(0.5, '#467844'); bg.addColorStop(1, '#2D542C');
        ctx.fillStyle = bg; rrect(ctx, bx - 9, ry - 15.5, 18, 15.5, 2.5); ctx.fill();
        ctx.strokeStyle = 'rgba(255,246,216,0.55)'; ctx.lineWidth = 0.8; ctx.strokeRect(bx - 7, ry - 13.5, 14, 11.5);
        ctx.fillStyle = redHex; ctx.fillRect(bx - 1.8, ry - 15.5, 3.6, 15.5);
      }
    });
    // Hoa hồng nhỏ cài đỉnh tháp bánh cốm
    if (cols) drawGardenRose(ctx, 0, -70, 12, redHex, mulberry32(52));
  } else if (kind === 'traucau') {
    // Tráp trầu cau tươi kết quạt mềm tự nhiên + hoa hồng & nơ lụa
    const rngT = mulberry32(61);
    for (let i = 0; i < 16; i++) {
      const a = -Math.PI * 0.94 + (i / 15) * Math.PI * 0.88;
      const dist = 28 + (i % 2) * 8;
      const lx = Math.cos(a) * dist, ly = Math.sin(a) * dist - 14;
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(a + Math.PI / 2);
      const lg = ctx.createLinearGradient(-8, -14, 8, 14);
      lg.addColorStop(0, '#62905B'); lg.addColorStop(0.6, '#3D6B3C'); lg.addColorStop(1, '#224223');
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.bezierCurveTo(10, -4, 9, 10, 0, 14); ctx.bezierCurveTo(-9, 10, -10, -4, 0, -14); ctx.fill();
      ctx.restore();
    }
    // Chùm quả cau xanh bóng phía trước
    for (const [qx, qy] of [[-12, -16], [0, -24], [12, -16], [-6, -34], [6, -34], [0, -44]]) {
      const qg = ctx.createRadialGradient(qx - 3, qy - 4, 1, qx, qy, 11);
      qg.addColorStop(0, '#8BB57A'); qg.addColorStop(0.65, '#477643'); qg.addColorStop(1, '#234222');
      ctx.fillStyle = qg; ctx.beginPath(); ctx.ellipse(qx, qy, 7.5, 10.5, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Dải lụa đỏ thắt chữ 囍 & hoa nhỏ
    ctx.fillStyle = redHex; rrect(ctx, -22, -22, 44, 15, 5); ctx.fill();
    ctx.strokeStyle = rgbaHex(goldHex, 0.7); ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = mixHex(goldHex, '#FFF4C8', 0.45); ctx.font = HY_FONT(13); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('囍', 0, -14);
    if (cols) drawGardenRose(ctx, 20, -24, 9.5, mixHex(cols.c0, '#FFFFFF', 0.35), rngT);
  } else {
    // Tráp rượu & hoa tươi kết cao cấp (lịch sự, tinh tế như tráp cưới hiện đại miền Bắc)
    for (const bx of [-16, 16]) {
      const btG = ctx.createLinearGradient(bx - 8, -60, bx + 8, -4);
      btG.addColorStop(0, '#1B0E0D'); btG.addColorStop(0.4, '#4B2824'); btG.addColorStop(1, '#160B0A');
      ctx.fillStyle = btG; rrect(ctx, bx - 7.5, -54, 15, 52, 4); ctx.fill();
      ctx.fillStyle = gMetal; ctx.fillRect(bx - 3.8, -68, 7.6, 16);
      ctx.fillStyle = '#FAF4E8'; ctx.fillRect(bx - 6.5, -38, 13, 17);
      ctx.fillStyle = redHex; ctx.fillRect(bx - 6.5, -34, 13, 3.5);
    }
    if (cols) {
      drawFloralCloud(ctx, 0, -14, 34, 18, cols, 63, 0.46);
    }
  }
  ctx.restore();
}
function drawStageMoodLighting() { /* Giữ ánh sáng tự nhiên đồng nhất, không phủ lớp wash nhân tạo */ }

// Mẫu Sân khấu 2: Lễ gia tiên miền Bắc — phông Song Hỷ, đôi câu đối đỏ, đỉnh đồng & đôi hạc, đèn lồng & tráp ăn hỏi
function drawStageSongHy(ctx, W, H, k) {
  const { cols, c0, c1, c2, c3, c0Soft, c2Light, names, dateTxt, lunarTxt, FS, FB, mood } = k;
  const hyCol = isLightHex(c1) ? mixHex(c2, c3, 0.48) : mixHex(c2, '#FFF2C6', 0.4);
  const lanternRed = isLightHex(c1) ? mixHex(c1, '#B8202E', 0.65) : c1;
  // Tường phòng khách Bắc Bộ ấm áp
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, mixHex(c0, c3, 0.32));
  wall.addColorStop(0.7, mixHex(c0, c3, 0.14));
  wall.addColorStop(1, mixHex(c3, '#120C0A', 0.38));
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
  // Sàn gỗ gụ bóng nhẹ
  const fl = ctx.createLinearGradient(0, 520, 0, H);
  fl.addColorStop(0, mixHex('#85583B', c3, 0.28)); fl.addColorStop(1, mixHex('#382014', c3, 0.34));
  ctx.fillStyle = fl; ctx.fillRect(0, 520, W, H - 520);
  // Phông gấm Song Hỷ trung tâm
  ctx.save();
  ctx.shadowColor = 'rgba(14,8,6,0.45)'; ctx.shadowBlur = 32; ctx.shadowOffsetY = 10;
  const bd = ctx.createLinearGradient(0, 68, 0, 484);
  bd.addColorStop(0, mixHex(c1, '#FFF3DC', 0.14)); bd.addColorStop(0.5, c1); bd.addColorStop(1, mixHex(c1, c3, 0.32));
  ctx.fillStyle = bd; ctx.fillRect(256, 68, 568, 414);
  ctx.restore();
  // Hoa văn mây/thoi gấm chìm tinh tế
  ctx.fillStyle = rgbaHex(hyCol, 0.11);
  for (let y = 92; y < 470; y += 28) for (let x = 274 + ((y / 28) % 2) * 14; x < 810; x += 28) {
    ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x + 5, y); ctx.lineTo(x, y + 5); ctx.lineTo(x - 5, y); ctx.fill();
  }
  // Khung phông ép kim vàng 2 lớp + góc hồi văn
  ctx.strokeStyle = metalGrad(ctx, 256, 68, 824, 482, c2); ctx.lineWidth = 6.5; ctx.strokeRect(259, 71, 562, 408);
  ctx.strokeStyle = rgbaHex(c2Light, 0.58); ctx.lineWidth = 1.6; ctx.strokeRect(274, 86, 532, 378);
  // Hào quang ấm sau chữ 囍
  const halo = ctx.createRadialGradient(540, 224, 16, 540, 224, 148);
  halo.addColorStop(0, rgbaHex(c2Light, 0.42)); halo.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(540, 224, 148, 0, Math.PI * 2); ctx.fill();
  // Mề đay tròn chữ 囍 ép kim
  ctx.save();
  ctx.shadowColor = 'rgba(14,8,6,0.38)'; ctx.shadowBlur = 18;
  ctx.fillStyle = mixHex(c1, c3, 0.24);
  ctx.beginPath(); ctx.arc(540, 224, 88, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = metalGrad(ctx, 452, 136, 628, 312, c2); ctx.lineWidth = 5.5;
  ctx.beginPath(); ctx.arc(540, 224, 88, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([3, 6]); ctx.strokeStyle = rgbaHex(c2Light, 0.72); ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(540, 224, 76, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = hyCol; ctx.font = HY_FONT(106);
  ctx.fillText('囍', 540, 230);
  const ceremony = localStorage.wd_role === 'vo' ? 'LỄ VU QUY' : 'LỄ THÀNH HÔN';
  ctx.font = FB(700, 15); ctx.fillStyle = rgbaHex(hyCol, 0.94);
  drawTrackedText(ctx, ceremony, W / 2, 114, 6);
  ctx.font = FS(600, 38, true); ctx.fillStyle = hyCol;
  ctx.fillText(names, W / 2, 348, 490);
  ctx.font = FB(600, 17.5); ctx.fillStyle = rgbaHex(hyCol, 0.88);
  ctx.fillText(lunarTxt ? `${dateTxt}  ·  ${lunarTxt}` : dateTxt, W / 2, 384);
  // Rèm voan rủ 2 bên + diềm voan võng
  ctx.save(); ctx.globalAlpha = 0.92;
  drawPleatedCurtain(ctx, 112, 0, 132, 534, c0, 'l');
  drawPleatedCurtain(ctx, W - 244, 0, 132, 534, c0, 'r');
  ctx.restore();
  // Đôi câu đối đỏ truyền thống miền Bắc 2 bên phông
  drawCoupleScrolls(ctx, 212, W - 212, 118, 286, lanternRed, c2, mixHex(c2, '#FFF5D0', 0.45));
  for (let i = 0; i < 4; i++) {
    const x = i * 270;
    const sw = ctx.createLinearGradient(0, 0, 0, 96);
    sw.addColorStop(0, c0Soft); sw.addColorStop(1, mixHex(c0, c3, 0.14));
    ctx.fillStyle = sw;
    ctx.beginPath(); ctx.moveTo(x - 6, 0); ctx.quadraticCurveTo(x + 135, 136, x + 276, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgbaHex(mixHex(c0, c3, 0.4), 0.35); ctx.lineWidth = 1.4;
    for (const d of [34, 56]) { ctx.beginPath(); ctx.moveTo(x + 20, 6); ctx.quadraticCurveTo(x + 135, d + 28, x + 250, 6); ctx.stroke(); }
    drawFloralCloud(ctx, x, 10, 34, 22, cols, 210 + i, 0.48);
  }
  // Đèn lồng đỏ tua rua 2 bên
  for (const lx of [66, W - 66]) {
    ctx.strokeStyle = rgbaHex(c2, 0.8); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, 142); ctx.stroke();
    drawLantern(ctx, lx, 188, 1.02, lanternRed, c2);
  }
  // Hoa tươi kết chân phông
  drawFloralCloud(ctx, 266, 464, 90, 56, cols, 201, 1.05);
  drawFloralCloud(ctx, 814, 464, 90, 56, cols, 202, 1.05);
  // Bàn thờ gia tiên gỗ gụ chạm trổ
  const wood = ctx.createLinearGradient(0, 494, 0, 665);
  wood.addColorStop(0, '#6E3C24'); wood.addColorStop(1, '#31180F');
  ctx.fillStyle = wood; ctx.fillRect(286, 506, 508, 154);
  ctx.fillStyle = metalGrad(ctx, 268, 492, 812, 508, '#9A6943');
  ctx.fillRect(268, 492, 544, 15);
  // Yếm bàn thờ gấm màu nhấn thêu Song Hỷ viền vàng
  ctx.fillStyle = c1;
  ctx.beginPath(); ctx.moveTo(312, 507); ctx.lineTo(768, 507); ctx.lineTo(740, 622); ctx.lineTo(540, 648); ctx.lineTo(340, 622); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = metalGrad(ctx, 312, 600, 768, 648, c2); ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = hyCol; ctx.font = HY_FONT(46); ctx.fillText('囍', 540, 570);
  // Bộ đỉnh đồng + đôi hạc chầu + 3 nén nhang trầm
  drawIncenseBurnerSet(ctx, 540, 490, c2);
  [[530, -0.07], [540, 0], [550, 0.07]].forEach(([x, a]) => {
    ctx.strokeStyle = '#7A3B22'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(x, 452); ctx.lineTo(x + a * 38, 418); ctx.stroke();
    ctx.fillStyle = '#FF6A3D'; ctx.beginPath(); ctx.arc(x + a * 38, 417, 2.5, 0, Math.PI * 2); ctx.fill();
  });
  // Đôi nến long phụng đỏ chân đồng
  const flames = [];
  for (const x of [430, 650]) {
    ctx.fillStyle = metalGrad(ctx, x - 16, 440, x + 16, 492, c2);
    ctx.beginPath(); ctx.ellipse(x, 488, 16, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(x - 3, 456, 6, 32);
    ctx.fillStyle = mixHex(lanternRed, '#FFFFFF', 0.08); ctx.fillRect(x - 7, 424, 14, 32);
    drawCandleFlame(ctx, x, 420, 0.62);
    flames.push([x, 420, 0.62]);
  }
  // Đôi mâm tráp sơn son thếp vàng đặt 2 bên bàn thờ
  drawTrapAnHoi(ctx, 352, 488, 0.86, lanternRed, c2, 'covered', cols);
  drawTrapAnHoi(ctx, 728, 488, 0.86, lanternRed, c2, 'silk', cols);
  drawVignette(ctx, W, H, 0.28);
  return {
    flames,
    lights: [[66, 188, 36], [W - 66, 188, 36]],
    incense: [[540, 414]],
    shimmers: [[458, 170, 622, 286]],
    petals: true,
  };
}

// Mẫu Sân khấu 3: Rạp cưới khung không gian miền Bắc — cổng hoa biển LED, trần lụa thả dải & đèn chùm, bàn cỗ tròn 10 người
function drawStageRap(ctx, W, H, k) {
  const { cols, c0, c1, c2, c3, c0Soft, c2Light, names, dateTxt, FS, FB, mood } = k;
  const BX0 = 326, BX1 = 754, BY0 = 204, BY1 = 462;
  const hyCol = isLightHex(c1) ? mixHex(c2, c3, 0.48) : mixHex(c2, '#FFF2C6', 0.4);
  ctx.fillStyle = mixHex(c0, c3, 0.24); ctx.fillRect(0, 0, W, H);
  // Trần rạp lụa thả dải 2 tông màu đan xen hội tụ
  const N = 16;
  for (let i = 0; i < N; i++) {
    const xt0 = -120 + i * (W + 240) / N, xt1 = -120 + (i + 1) * (W + 240) / N;
    const xb0 = BX0 + i * (BX1 - BX0) / N, xb1 = BX0 + (i + 1) * (BX1 - BX0) / N;
    const g = ctx.createLinearGradient(0, 0, 0, BY0);
    const base = i % 2 ? c0Soft : mixHex(c0, c1, 0.24);
    g.addColorStop(0, mixHex(base, c3, 0.14)); g.addColorStop(1, base);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(xt0, 0); ctx.lineTo(xt1, 0); ctx.lineTo(xb1, BY0); ctx.lineTo(xb0, BY0); ctx.closePath(); ctx.fill();
  }
  // Vách rạp 2 bên xếp ly lụa mềm
  [['l', [[0, 0], [BX0, BY0], [BX0, BY1], [0, H]]], ['r', [[W, 0], [BX1, BY0], [BX1, BY1], [W, H]]]].forEach(([side, pts]) => {
    ctx.save();
    ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip();
    drawPleatedCurtain(ctx, side === 'l' ? 0 : BX1, 0, BX0, H, mixHex(c0, c3, 0.05), side);
    ctx.restore();
  });
  // Đèn chùm pha lê treo dọc giữa trần rạp (đặc trưng rạp cưới đẹp miền Bắc)
  drawChandelier(ctx, W / 2, 130, 0.56, c2);
  // Diềm voan võng màu nhấn dưới mép trần
  for (let i = 0; i < 6; i++) {
    const x = BX0 + i * 71.3;
    ctx.fillStyle = rgbaHex(c1, 0.88);
    ctx.beginPath(); ctx.moveTo(x, BY0); ctx.quadraticCurveTo(x + 35.6, BY0 + 32, x + 71.3, BY0); ctx.closePath(); ctx.fill();
  }
  // Phông sân khấu cuối rạp rực rỡ
  const bd = ctx.createLinearGradient(0, BY0, 0, BY1);
  bd.addColorStop(0, mixHex(c1, '#FFF3DF', 0.14)); bd.addColorStop(1, mixHex(c1, c3, 0.3));
  ctx.fillStyle = bd; ctx.fillRect(BX0 + 28, BY0 + 22, BX1 - BX0 - 56, BY1 - BY0 - 22);
  ctx.strokeStyle = metalGrad(ctx, BX0, BY0, BX1, BY1, c2); ctx.lineWidth = 4.5;
  ctx.strokeRect(BX0 + 28, BY0 + 22, BX1 - BX0 - 56, BY1 - BY0 - 22);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = hyCol; ctx.font = HY_FONT(80); ctx.fillText('囍', W / 2, 304);
  ctx.font = FS(600, 27, true); ctx.fillText(names, W / 2, 384, 340);
  drawFloralCloud(ctx, BX0 + 40, BY1 - 20, 56, 36, cols, 301, 0.78);
  drawFloralCloud(ctx, BX1 - 40, BY1 - 20, 56, 36, cols, 302, 0.78);
  // Nền gạch sân trải thảm đỏ rắc cánh hoa
  const fl = ctx.createLinearGradient(0, BY1, 0, H);
  fl.addColorStop(0, mixHex(c0, c3, 0.25)); fl.addColorStop(1, mixHex(c3, '#120C0A', 0.34));
  ctx.fillStyle = fl;
  ctx.beginPath(); ctx.moveTo(BX0, BY1); ctx.lineTo(BX1, BY1); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  const carpet = isLightHex(c1) ? mixHex(c1, c3, 0.35) : c1;
  const cg = ctx.createLinearGradient(0, BY1, 0, H);
  cg.addColorStop(0, mixHex(carpet, '#FFF0D8', 0.12)); cg.addColorStop(1, mixHex(carpet, '#1F090C', 0.24));
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.moveTo(504, BY1); ctx.lineTo(576, BY1); ctx.lineTo(706, H); ctx.lineTo(374, H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = metalGrad(ctx, 374, BY1, 706, H, c2); ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(504, BY1); ctx.lineTo(374, H); ctx.moveTo(576, BY1); ctx.lineTo(706, H); ctx.stroke();
  // Cánh hoa rắc dọc 2 mép thảm đỏ
  const rngP = mulberry32(339);
  for (let i = 0; i < 28; i++) {
    const t = rngP(), y = BY1 + 14 + t * (H - BY1 - 22), halfW = 36 + t * 124;
    const px = W / 2 + (i % 2 ? 1 : -1) * (halfW - 10 - rngP() * 26);
    ctx.fillStyle = i % 3 ? c0Soft : c2Light;
    ctx.beginPath(); ctx.ellipse(px, y, 4 + t * 3, 2.2 + t * 1.6, rngP() * Math.PI, 0, Math.PI * 2); ctx.fill();
  }
  // 2 dãy bàn cỗ tròn 10 người phủ khăn lụa + ghế nơ màu nhấn
  const drawTable = (x, y, s) => {
    for (const dx of [-1, 1]) {
      ctx.fillStyle = mixHex(c0Soft, '#FFFFFF', 0.4);
      rrect(ctx, x + dx * 46 * s - 9 * s, y - 34 * s, 18 * s, 40 * s, 5 * s); ctx.fill();
      ctx.fillStyle = c1; ctx.fillRect(x + dx * 46 * s - 9 * s, y - 18 * s, 18 * s, 6 * s);
    }
    const tg = ctx.createLinearGradient(x - 52 * s, 0, x + 52 * s, 0);
    tg.addColorStop(0, mixHex(c0Soft, '#B8AA98', 0.28)); tg.addColorStop(0.45, '#FFFDF8'); tg.addColorStop(1, mixHex(c0Soft, '#A89884', 0.34));
    ctx.fillStyle = tg;
    ctx.beginPath(); ctx.moveTo(x - 52 * s, y); ctx.lineTo(x - 58 * s, y + 40 * s); ctx.quadraticCurveTo(x, y + 48 * s, x + 58 * s, y + 40 * s); ctx.lineTo(x + 52 * s, y); ctx.closePath(); ctx.fill();
    // Khăn trải góc màu nhấn trên mặt bàn
    ctx.fillStyle = rgbaHex(c1, 0.85);
    ctx.beginPath(); ctx.moveTo(x - 24 * s, y + 6 * s); ctx.lineTo(x, y + 26 * s); ctx.lineTo(x + 24 * s, y + 6 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFFDF8'; ctx.beginPath(); ctx.ellipse(x, y, 52 * s, 12.5 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(x, y - 7 * s, 7.5 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = mixHex(c0, '#FFFFFF', 0.4); ctx.beginPath(); ctx.arc(x + 6 * s, y - 10 * s, 5.5 * s, 0, Math.PI * 2); ctx.fill();
  };
  [[416, 494, 0.56], [664, 494, 0.56], [296, 542, 0.82], [784, 542, 0.82], [186, 612, 1.06], [894, 612, 1.06]].forEach(t => drawTable(...t));
  // Cổng hoa tươi lớn trước rạp + biển LED "LỄ THÀNH HÔN / LỄ VU QUY"
  for (const px of [36, W - 116]) {
    const pg = ctx.createLinearGradient(px, 0, px + 80, 0);
    pg.addColorStop(0, mixHex(c0, c3, 0.28)); pg.addColorStop(0.5, c0Soft); pg.addColorStop(1, mixHex(c0, c3, 0.34));
    ctx.fillStyle = pg; ctx.fillRect(px, 130, 80, H - 130);
  }
  ctx.save();
  ctx.shadowColor = 'rgba(14,8,6,0.48)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
  const signG = ctx.createLinearGradient(0, 32, 0, 140);
  signG.addColorStop(0, mixHex(c1, '#FFE8C8', 0.16)); signG.addColorStop(1, mixHex(c1, c3, 0.28));
  ctx.fillStyle = signG; rrect(ctx, 22, 32, W - 44, 108, 24); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = metalGrad(ctx, 22, 32, W - 22, 140, c2); ctx.lineWidth = 5.5;
  rrect(ctx, 28, 38, W - 56, 96, 20); ctx.stroke();
  const title = localStorage.wd_role === 'vo' ? 'LỄ VU QUY' : 'LỄ THÀNH HÔN';
  ctx.fillStyle = hyCol; ctx.font = FS(700, 46);
  drawTrackedText(ctx, title, W / 2, 76, 10);
  ctx.font = FB(600, 18); ctx.fillStyle = rgbaHex(hyCol, 0.92);
  ctx.fillText(`${names}  ·  ${dateTxt}`, W / 2, 116, 760);
  // Hoa tươi phủ dày 2 trụ cổng & góc vòm
  [[78, 72, 122, 66, 1.25], [W - 78, 72, 122, 66, 1.25], [76, 250, 66, 72, 0.85], [W - 76, 250, 66, 72, 0.85], [76, 424, 66, 72, 0.85], [W - 76, 424, 66, 72, 0.85], [76, 600, 72, 62, 0.85], [W - 76, 600, 72, 62, 0.85]]
    .forEach(([x, y, rx, ry, d], i) => drawFloralCloud(ctx, x, y, rx, ry, cols, 320 + i, d));
  // Dây đèn vàng lấp lánh võng dưới biển cổng
  ctx.strokeStyle = rgbaHex(c2Light, 0.55); ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(130, 146); ctx.quadraticCurveTo(W / 2, 204, W - 130, 146); ctx.stroke();
  const lights = [[W / 2, 165, 28]];
  for (let i = 1; i <= 11; i++) {
    const t = i / 12, lx = 130 + (W - 260) * t, ly = 146 + 4 * t * (1 - t) * 29;
    const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, 22);
    lg.addColorStop(0, 'rgba(255,245,204,0.95)'); lg.addColorStop(0.4, 'rgba(255,212,132,0.28)'); lg.addColorStop(1, 'rgba(255,212,132,0)');
    ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFDF0'; ctx.beginPath(); ctx.arc(lx, ly, 2.8, 0, Math.PI * 2); ctx.fill();
    lights.push([lx, ly, 20]);
  }
  drawStageMoodLighting(ctx, W, H, mood, c2Light);
  drawVignette(ctx, W, H, mood === 'day' ? 0.14 : 0.28);
  return {
    flames: [],
    lights,
    shimmers: [[220, 48, 860, 128]],
    petals: true,
    hotspots: [
      { x: 540, y: 82, ci: 1, title: 'Biển cổng hoa rạp cưới', desc: 'Cổng dựng trước ngõ với biển tên & dây đèn vàng đón quan khách.' },
      { x: 540, y: 174, ci: 0, title: 'Trần rạp lụa 2 tông màu', desc: 'Rạp khung không gian miền Bắc thả lụa nền kết hợp đèn chùm pha lê.' },
      { x: 296, y: 542, ci: 0, title: 'Bàn cỗ tròn 10 người', desc: 'Khăn bàn sáng màu kèm nơ ghế & khăn góc đồng bộ màu nhấn.' },
      { x: 540, y: 572, ci: 1, title: 'Thảm đỏ rắc cánh hoa', desc: 'Lối đi trung tâm dẫn vào sân khấu chính trong rạp cưới.' },
    ],
  };
}

// Mẫu Sân khấu 4: Lễ ăn hỏi & 5 Tráp Rồng Phượng miền Bắc (sang trọng, chiều sâu kiến trúc thật)
function drawStageAnHoi(ctx, W, H, k) {
  const { cols, c0, c1, c2, c3, c0Soft, c2Light, names, dateTxt, lunarTxt, FS, FB } = k;
  const hyCol = isLightHex(c1) ? mixHex(c2, c3, 0.45) : mixHex(c2, '#FFF2C6', 0.44);
  const redTrap = isLightHex(c1) ? mixHex(c1, '#BE1E36', 0.72) : c1;
  // Tường phòng khách đón họ sang trọng có chiều sâu ánh đèn ấm
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, mixHex(c3, '#1A110E', 0.38));
  bg.addColorStop(0.55, mixHex(c0, c3, 0.28));
  bg.addColorStop(1, mixHex(c3, '#160E0B', 0.45));
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // Phào chỉ tường & ánh bokeh ấm dịu
  ctx.strokeStyle = rgbaHex(c2Light, 0.14); ctx.lineWidth = 2;
  for (const px of [210, W - 210]) ctx.strokeRect(px - 46, 95, 92, 340);
  const rngA = mulberry32(419);
  for (let i = 0; i < 18; i++) {
    const bx = rngA() * W, by = 20 + rngA() * 260, br = 12 + rngA() * 34;
    const bgg = ctx.createRadialGradient(bx, by, 1, bx, by, br);
    bgg.addColorStop(0, `rgba(255,236,188,${(0.08 + rngA() * 0.12).toFixed(2)})`);
    bgg.addColorStop(1, 'rgba(255,236,188,0)');
    ctx.fillStyle = bgg; ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
  }
  // Rèm voan xếp ly 3D 2 bên + đèn chùm pha lê nhẹ phía trên
  drawPleatedCurtain(ctx, -10, 0, 200, 480, c0, 'l');
  drawPleatedCurtain(ctx, W - 190, 0, 200, 480, c0, 'r');
  drawChandelier(ctx, 250, 8, 0.74, c2);
  drawChandelier(ctx, W - 250, 8, 0.74, c2);
  // Vòm phông phụ 2 bên tạo chiều sâu 3 lớp như sân khấu thật
  ctx.save();
  ctx.shadowColor = 'rgba(14,8,6,0.4)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
  ctx.fillStyle = mixHex(c0, c2, 0.22);
  archPath(ctx, 184, 118, 178, 338, 89, 0); ctx.fill();
  archPath(ctx, W - 362, 118, 178, 338, 89, 0); ctx.fill();
  ctx.restore();
  // Vòm phông chính Lễ Ăn Hỏi chất liệu gấm mịn có vân vải + hào quang spotlight
  ctx.save();
  ctx.shadowColor = 'rgba(14,8,6,0.46)'; ctx.shadowBlur = 32; ctx.shadowOffsetY = 10;
  const pG = ctx.createLinearGradient(250, 46, 830, 446);
  pG.addColorStop(0, mixHex(c1, '#FFF2DC', 0.14)); pG.addColorStop(0.55, c1); pG.addColorStop(1, mixHex(c1, c3, 0.34));
  ctx.fillStyle = pG;
  archPath(ctx, 254, 48, 572, 404, 286, 0); ctx.fill();
  ctx.restore();
  ctx.save();
  archPath(ctx, 254, 48, 572, 404, 286, 0); ctx.clip();
  const patA = getLinenPattern(ctx, true);
  if (patA) { ctx.fillStyle = patA; ctx.fillRect(254, 48, 572, 404); }
  const spotA = ctx.createRadialGradient(W / 2, 190, 18, W / 2, 210, 240);
  spotA.addColorStop(0, rgbaHex(c2Light, 0.24)); spotA.addColorStop(1, 'rgba(255,230,170,0)');
  ctx.fillStyle = spotA; ctx.fillRect(254, 48, 572, 404);
  ctx.restore();
  ctx.strokeStyle = metalGrad(ctx, 254, 48, 826, 452, c2); ctx.lineWidth = 6;
  archPath(ctx, 254, 48, 572, 404, 286, 0); ctx.stroke();
  ctx.strokeStyle = rgbaHex(c2Light, 0.48); ctx.lineWidth = 1.5;
  archPath(ctx, 272, 66, 536, 382, 268, 0); ctx.stroke();
  // Cụm hoa tươi dày dặn bất đối xứng ôm vòm (tự nhiên, sang trọng)
  drawFloralCloud(ctx, 266, 152, 92, 64, cols, 410, 1.15);
  drawFloralCloud(ctx, 224, 382, 102, 64, cols, 411, 1.2);
  drawFloralCloud(ctx, W - 224, 382, 102, 64, cols, 412, 1.2);
  // Chữ 囍 + LỄ ĂN HỎI + Tên cặp đôi
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = rgbaHex(hyCol, 0.92); ctx.font = FB(700, 14.5);
  drawTrackedText(ctx, 'LỄ ĐÍNH HÔN · LỄ ĂN HỎI', W / 2, 114, 5.5);
  ctx.fillStyle = hyCol; ctx.font = HY_FONT(92);
  ctx.fillText('囍', W / 2, 200);
  ctx.font = FS(600, 40, true);
  ctx.fillText(names, W / 2, 290, 470);
  ctx.font = FB(600, 17); ctx.fillStyle = rgbaHex(hyCol, 0.86);
  ctx.fillText(lunarTxt ? `${dateTxt}  ·  ${lunarTxt}` : dateTxt, W / 2, 328);
  // Đôi đèn lồng đỏ ấm áp 2 bên
  for (const lx of [84, W - 84]) {
    ctx.strokeStyle = rgbaHex(c2, 0.78); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, 134); ctx.stroke();
    drawLantern(ctx, lx, 178, 0.9, redTrap, c2);
  }
  // Bàn dài bày lễ ăn hỏi với rèm khăn bàn xếp ly thực tế + yếm bàn nhung viền vàng
  ctx.save();
  ctx.shadowColor = 'rgba(14,8,6,0.44)'; ctx.shadowBlur = 28; ctx.shadowOffsetY = 8;
  ctx.fillStyle = c0Soft;
  ctx.beginPath(); ctx.moveTo(74, 474); ctx.lineTo(W - 74, 474); ctx.lineTo(W - 44, H); ctx.lineTo(44, H); ctx.closePath(); ctx.fill();
  ctx.restore();
  // Xếp ly rủ chân bàn lụa
  ctx.save();
  ctx.beginPath(); ctx.moveTo(74, 474); ctx.lineTo(W - 74, 474); ctx.lineTo(W - 44, H); ctx.lineTo(44, H); ctx.closePath(); ctx.clip();
  drawPleatedCurtain(ctx, 44, 474, W - 88, H - 474, c0, 'l');
  ctx.restore();
  // Yếm bàn gấm màu nhấn uốn mềm + viền chỉ vàng 2 lớp
  ctx.save();
  ctx.shadowColor = 'rgba(18,8,6,0.28)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6;
  const swG = ctx.createLinearGradient(0, 492, 0, 594);
  swG.addColorStop(0, mixHex(c1, '#FFF2DC', 0.12)); swG.addColorStop(0.55, c1); swG.addColorStop(1, mixHex(c1, c3, 0.3));
  ctx.fillStyle = swG;
  ctx.beginPath(); ctx.moveTo(92, 492); ctx.lineTo(W - 92, 492); ctx.lineTo(W - 108, 566); ctx.quadraticCurveTo(W / 2, 598, 108, 566); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = metalGrad(ctx, 108, 566, W - 108, 598, c2); ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(92, 494); ctx.lineTo(108, 566); ctx.quadraticCurveTo(W / 2, 598, W - 108, 566); ctx.lineTo(W - 92, 494); ctx.stroke();
  // Mặt bàn trên phủ lụa sáng có viền vàng
  const topG = ctx.createLinearGradient(0, 444, 0, 496);
  topG.addColorStop(0, mixHex(c0Soft, '#FFFFFF', 0.55)); topG.addColorStop(1, mixHex(c0, c2, 0.14));
  ctx.fillStyle = topG;
  ctx.beginPath(); ctx.moveTo(98, 444); ctx.lineTo(W - 98, 444); ctx.lineTo(W - 74, 494); ctx.lineTo(74, 494); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = metalGrad(ctx, 74, 492, W - 74, 496, c2); ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(74, 494); ctx.lineTo(W - 74, 494); ctx.stroke();
  // 5 Tráp Ăn Hỏi miền Bắc bày trang trọng (Trầu cau · Bánh cốm Hàng Than · Tráp phủ gấm 囍 · Rượu hoa · Tráp gấm hoa)
  const traps = [
    [224, 476, 0.92, 'traucau'],
    [382, 478, 0.95, 'banhcom'],
    [540, 480, 1.06, 'covered'],
    [698, 478, 0.95, 'ruou'],
    [856, 476, 0.92, 'silk'],
  ];
  traps.forEach(([tx, ty, ts, tk]) => drawTrapAnHoi(ctx, tx, ty, ts, redTrap, c2, tk, cols));
  // 2 cốc nến thủy tinh ấm áp đặt 2 đầu bàn
  const flames = [];
  for (const cx of [128, W - 128]) {
    ctx.fillStyle = 'rgba(255,252,246,0.2)'; ctx.strokeStyle = 'rgba(255,250,240,0.48)'; ctx.lineWidth = 1.2;
    rrect(ctx, cx - 12, 424, 24, 52, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFDF7'; rrect(ctx, cx - 8, 442, 16, 32, 2); ctx.fill();
    drawCandleFlame(ctx, cx, 438, 0.62);
    flames.push([cx, 438, 0.62]);
  }
  drawVignette(ctx, W, H, 0.28);
  return {
    flames,
    lights: [[84, 178, 32], [W - 84, 178, 32], [250, 32, 28], [W - 250, 32, 28]],
    shimmers: [[440, 150, 640, 260]],
    petals: true,
  };
}

// Mẫu Bàn tiệc 1 (MỚI): Mâm cỗ cưới tròn 10 người chuẩn miền Bắc (góc nhìn trên cao lung linh!)
function drawTableMamCo(ctx, W, H, k) {
  const { cols, c0, c1, c2, c3, c0Soft, c2Light, FS, FB, mood } = k;
  const rng = mulberry32(6120);
  // Nền sàn sảnh tiệc / rạp ấm áp
  const fl = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, W * 0.62);
  fl.addColorStop(0, mixHex(c3, c0, 0.28)); fl.addColorStop(1, mixHex(c3, '#120A08', 0.56));
  ctx.fillStyle = fl; ctx.fillRect(0, 0, W, H);
  const cx = W / 2, cy = H / 2 + 6, R = 312;
  // 6 ghế bọc áo trắng thắt nơ màu nhấn quanh mâm cỗ tròn
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 6;
    const gx = cx + Math.cos(a) * (R + 30), gy = cy + Math.sin(a) * (R + 30);
    ctx.save(); ctx.translate(gx, gy); ctx.rotate(a + Math.PI / 2);
    ctx.fillStyle = mixHex(c0Soft, '#EDE5DA', 0.35);
    rrect(ctx, -46, -16, 92, 30, 12); ctx.fill();
    // Nơ ghế màu c1 thắt đẹp mắt
    ctx.fillStyle = c1; rrect(ctx, -38, -8, 76, 12, 6); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-10, -14, 12, 6, -0.35, 0, Math.PI * 2); ctx.ellipse(10, -14, 12, 6, 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // Bàn tiệc tròn lớn phủ khăn lụa c0
  ctx.save();
  ctx.shadowColor = 'rgba(12,6,4,0.48)'; ctx.shadowBlur = 36; ctx.shadowOffsetY = 12;
  const tbG = ctx.createRadialGradient(cx - 60, cy - 60, 40, cx, cy, R);
  tbG.addColorStop(0, mixHex(c0Soft, '#FFFFFF', 0.35)); tbG.addColorStop(0.75, c0); tbG.addColorStop(1, mixHex(c0, c3, 0.16));
  ctx.fillStyle = tbG; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  const pat = getLinenPattern(ctx, !isLightHex(c0));
  if (pat) { ctx.fillStyle = pat; ctx.fillRect(cx - R, cy - R, R * 2, R * 2); }
  // Khăn phủ chéo hình vuông màu nhấn c1 viền vàng (rất quen thuộc bàn tiệc nhà hàng Việt!)
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.PI / 4);
  ctx.shadowColor = 'rgba(20,10,8,0.24)'; ctx.shadowBlur = 18;
  const ovG = ctx.createLinearGradient(-195, -195, 195, 195);
  ovG.addColorStop(0, mixHex(c1, '#FFF3DE', 0.15)); ovG.addColorStop(0.55, c1); ovG.addColorStop(1, mixHex(c1, c3, 0.25));
  ctx.fillStyle = ovG; rrect(ctx, -196, -196, 392, 392, 10); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = metalGrad(ctx, -190, -190, 190, 190, c2); ctx.lineWidth = 3.5;
  rrect(ctx, -186, -186, 372, 372, 8); ctx.stroke();
  ctx.restore();
  ctx.restore();
  // Viền bàn tinh tế
  ctx.strokeStyle = rgbaHex(c2, 0.55); ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(cx, cy, R - 2, 0, Math.PI * 2); ctx.stroke();
  // 6 bộ bát đũa sứ trắng viền vàng + khăn gấp hoa sen + ly rượu chuẩn cỗ cưới miền Bắc
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 6;
    const px = cx + Math.cos(a) * 234, py = cy + Math.sin(a) * 234;
    ctx.save(); ctx.translate(px, py); ctx.rotate(a + Math.PI / 2);
    // Đĩa lót & Bát ăn sứ trắng viền vàng
    ctx.shadowColor = 'rgba(18,10,8,0.26)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
    ctx.fillStyle = '#FFFDF9'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = metalGrad(ctx, -44, -44, 44, 44, c2); ctx.lineWidth = 2.2; ctx.stroke();
    ctx.fillStyle = '#F7F3EC'; ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = rgbaHex(c2, 0.65); ctx.lineWidth = 1.4; ctx.stroke();
    // Khăn ăn gấp cánh sen màu nhấn trên đĩa
    ctx.fillStyle = c1;
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(18, -6, 12, 16); ctx.lineTo(-12, 16); ctx.quadraticCurveTo(-18, -6, 0, -18); ctx.fill();
    ctx.fillStyle = mixHex(c1, '#FFFFFF', 0.22);
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(8, 14); ctx.lineTo(-8, 14); ctx.closePath(); ctx.fill();
    // Đôi đũa sơn mài bọc đầu vàng + thìa sứ bên phải bát
    ctx.fillStyle = c3;
    ctx.fillRect(52, -34, 3.2, 68); ctx.fillRect(59, -34, 3.2, 68);
    ctx.fillStyle = metalGrad(ctx, 50, -34, 64, -18, c2);
    ctx.fillRect(52, -34, 3.2, 14); ctx.fillRect(59, -34, 3.2, 14);
    ctx.fillStyle = '#FFFDF8'; ctx.fillRect(49, 10, 16, 4.5); // gác đũa sứ
    // Chén chấm + Ly pha lê bên trái trên
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath(); ctx.arc(-44, -30, 14, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = rgbaHex(c2, 0.7); ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = rgbaHex(c1, 0.22); ctx.beginPath(); ctx.arc(-44, -30, 10, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // Mâm xoay kính trung tâm ánh sáng pha lê
  const glassG = ctx.createRadialGradient(cx - 32, cy - 32, 16, cx, cy, 142);
  glassG.addColorStop(0, 'rgba(255,255,255,0.52)'); glassG.addColorStop(0.85, 'rgba(255,250,242,0.22)'); glassG.addColorStop(1, 'rgba(255,255,255,0.45)');
  ctx.fillStyle = glassG; ctx.beginPath(); ctx.arc(cx, cy, 140, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2.4; ctx.stroke();
  // Tờ Thực đơn cỗ cưới miền Bắc đặt đẹp mắt bên phải khung hình
  ctx.save();
  ctx.translate(956, 338); ctx.rotate(0.05);
  ctx.shadowColor = 'rgba(12,6,4,0.38)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
  ctx.fillStyle = c0Soft; rrect(ctx, -92, -162, 184, 324, 10); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = metalGrad(ctx, -84, -154, 84, 154, c2); ctx.lineWidth = 2.2;
  rrect(ctx, -82, -152, 164, 304, 6); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = isLightHex(c1) ? c3 : c1; ctx.font = HY_FONT(22); ctx.fillText('囍', 0, -118);
  ctx.font = FB(700, 12); drawTrackedText(ctx, 'THỰC ĐƠN CỖ BẮC', 0, -86, 2.5);
  ctx.strokeStyle = rgbaHex(c2, 0.7); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-48, -68); ctx.lineTo(48, -68); ctx.stroke();
  const dishes = ['Nộm ngó sen tôm thịt', 'Gà ta luộc lá chanh', 'Tôm sú chiên hoàng bào', 'Bò sốt tiêu & bánh bao', 'Xôi gấc · Nem hải sản', 'Canh bóng thả thập cẩm', 'Chè hạt sen long nhãn'];
  ctx.fillStyle = '#3A2C27'; ctx.font = FB(500, 12);
  dishes.forEach((d, di) => ctx.fillText(d, 0, -40 + di * 27));
  ctx.restore();
  // 4 Nến tròn chân vàng đặt quanh bình hoa trung tâm
  const flames = [];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const nx = cx + Math.cos(a) * 104, ny = cy + Math.sin(a) * 104;
    ctx.fillStyle = metalGrad(ctx, nx - 16, ny - 16, nx + 16, ny + 16, c2);
    ctx.beginPath(); ctx.arc(nx, ny, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFDF7'; ctx.beginPath(); ctx.arc(nx, ny, 9.5, 0, Math.PI * 2); ctx.fill();
    drawCandleFlame(ctx, nx, ny - 2, 0.72);
    flames.push([nx, ny - 2, 0.72]);
  }
  // Bình hoa trung tâm rực rỡ trên mâm xoay
  drawFloralCloud(ctx, cx, cy, 88, 84, cols, 608, 1.35);
  drawStageMoodLighting(ctx, W, H, mood, c2Light);
  drawVignette(ctx, W, H, mood === 'day' ? 0.14 : 0.24);
  return {
    flames,
    lights: [],
    shimmers: [[cx - 120, cy - 120, cx + 120, cy + 120]],
    petals: true,
    hotspots: [
      { x: cx, y: cy, ci: 1, title: 'Bình hoa & Nến mâm xoay', desc: 'Cụm hoa tươi rực rỡ ở tâm bàn kết hợp 4 nến vàng tạo độ ấm cúng.' },
      { x: cx - 135, y: cy - 115, ci: 1, title: 'Khăn phủ góc & Nơ ghế', desc: 'Điểm xuyết 25% sắc nhấn lên bàn cỗ tròn để cả hội trường đồng điệu.' },
      { x: cx + 210, y: cy + 112, ci: 0, title: 'Bộ bát đũa sứ viền vàng', desc: 'Bát sứ trắng, đũa sơn mài bọc vàng & khăn ăn gấp cánh sen tinh tế.' },
      { x: 956, y: 338, ci: 2, title: 'Thực đơn cỗ cưới miền Bắc', desc: 'Gà luộc lá chanh, xôi gấc, canh bóng thả — in ép kim đồng bộ concept.' },
    ],
  };
}

// Mẫu Bàn tiệc 3 (MỚI): Bàn trà đón khách Lễ Ăn Hỏi miền Bắc (ấm trà gốm, bánh cốm xanh, bánh phu thê đỏ, hoa sen)
function drawTableBanTra(ctx, W, H, k) {
  const { cols, c0, c1, c2, c3, c0Soft, c2Light, names, FS, FB, mood } = k;
  const rng = mulberry32(7104);
  const tbG = ctx.createLinearGradient(0, 0, W, H);
  tbG.addColorStop(0, c0Soft); tbG.addColorStop(0.55, c0); tbG.addColorStop(1, mixHex(c0, c2, 0.18));
  ctx.fillStyle = tbG; ctx.fillRect(0, 0, W, H);
  const pat = getLinenPattern(ctx, !isLightHex(c0));
  if (pat) { ctx.fillStyle = pat; ctx.fillRect(0, 0, W, H); }
  // Dải khăn trải gấm màu nhấn c1 chạy dọc giữa bàn viền chỉ vàng
  ctx.save();
  ctx.shadowColor = 'rgba(20,10,8,0.22)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 8;
  const rg = ctx.createLinearGradient(0, 178, 0, 496);
  rg.addColorStop(0, mixHex(c1, '#FFF1D8', 0.14)); rg.addColorStop(0.5, c1); rg.addColorStop(1, mixHex(c1, c3, 0.25));
  ctx.fillStyle = rg; ctx.fillRect(0, 186, W, 304);
  ctx.restore();
  ctx.fillStyle = metalGrad(ctx, 0, 186, W, 200, c2);
  ctx.fillRect(0, 194, W, 5); ctx.fillRect(0, 478, W, 5);
  // Khay gỗ sơn mài tròn bên trái bày bộ ấm chén trà gốm men ngọc viền vàng
  ctx.save();
  ctx.shadowColor = 'rgba(18,10,8,0.34)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  ctx.fillStyle = mixHex(c3, '#4A2418', 0.45);
  ctx.beginPath(); ctx.arc(312, 340, 178, 0, Math.PI * 2); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = metalGrad(ctx, 134, 162, 490, 518, c2); ctx.lineWidth = 4.5; ctx.stroke();
  // Ấm trà gốm men trắng/ngọc viền vàng
  ctx.shadowColor = 'rgba(14,8,6,0.28)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 7;
  const potG = ctx.createRadialGradient(294, 316, 10, 312, 336, 72);
  potG.addColorStop(0, '#FFFFFF'); potG.addColorStop(0.7, '#EEF5EE'); potG.addColorStop(1, '#C8D8CA');
  ctx.fillStyle = potG; ctx.beginPath(); ctx.arc(312, 336, 66, 0, Math.PI * 2); ctx.fill();
  // Quai & vòi ấm
  ctx.strokeStyle = '#E6EFE6'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(246, 336); ctx.quadraticCurveTo(212, 336, 226, 316); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(378, 336); ctx.lineTo(416, 326); ctx.stroke();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = metalGrad(ctx, 260, 286, 364, 386, c2); ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(312, 336, 38, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = c2; ctx.beginPath(); ctx.arc(312, 336, 11, 0, Math.PI * 2); ctx.fill();
  // 4 chén trà xanh sen tỏa hương xung quanh ấm
  for (const [tx, ty] of [[224, 240], [392, 238], [220, 434], [396, 436]]) {
    ctx.fillStyle = '#FFFDF9'; ctx.beginPath(); ctx.arc(tx, ty, 32, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = metalGrad(ctx, tx - 32, ty - 32, tx + 32, ty + 32, c2); ctx.lineWidth = 2; ctx.stroke();
    const tea = ctx.createRadialGradient(tx - 6, ty - 6, 3, tx, ty, 24);
    tea.addColorStop(0, '#E8D994'); tea.addColorStop(1, '#B49A42');
    ctx.fillStyle = tea; ctx.beginPath(); ctx.arc(tx, ty, 22, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // Khay bánh cốm Hàng Than + bánh phu thê đỏ thắt nơ vàng ở giữa phải
  ctx.save();
  ctx.shadowColor = 'rgba(18,10,8,0.28)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 9;
  ctx.fillStyle = '#FFFDF8'; rrect(ctx, 566, 206, 250, 266, 16); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = metalGrad(ctx, 566, 206, 816, 472, c2); ctx.lineWidth = 3; rrect(ctx, 574, 214, 234, 250, 12); ctx.stroke();
  // 2 hộp bánh cốm xanh
  for (const [bx, by] of [[604, 242], [702, 242]]) {
    ctx.fillStyle = '#4B8E4C'; rrect(ctx, bx, by, 78, 78, 8); ctx.fill();
    ctx.strokeStyle = '#FFF5D0'; ctx.lineWidth = 1.6; rrect(ctx, bx + 6, by + 6, 66, 66, 5); ctx.stroke();
    ctx.fillStyle = c1; ctx.fillRect(bx + 34, by, 10, 78); ctx.fillRect(bx, by + 34, 78, 10);
    ctx.fillStyle = '#FFF7D8'; ctx.font = FB(700, 10); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('CỐM', bx + 39, by + 39);
  }
  // 2 hộp bánh phu thê đỏ chữ Hỷ
  for (const [bx, by] of [[604, 344], [702, 344]]) {
    ctx.fillStyle = '#C42235'; rrect(ctx, bx, by, 78, 78, 10); ctx.fill();
    ctx.strokeStyle = metalGrad(ctx, bx, by, bx + 78, by + 78, c2); ctx.lineWidth = 2; rrect(ctx, bx + 6, by + 6, 66, 66, 6); ctx.stroke();
    ctx.fillStyle = '#FFE8A8'; ctx.font = HY_FONT(26); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('囍', bx + 39, by + 40);
  }
  ctx.restore();
  // Bình hoa sen & hoa hồng rực rỡ ở góc phải + Thiệp cảm ơn quan khách
  drawLotus(ctx, 944, 210, 56, c1, c2, rng);
  drawLotus(ctx, 990, 294, 42, c0Soft, c2, rng);
  drawEucalyptus(ctx, 880, 244, 140, 2.4, mixHex('#4D6D53', c3, 0.2), rng);
  // Thẻ cảm ơn quan khách
  ctx.save();
  ctx.translate(932, 470); ctx.rotate(-0.08);
  ctx.shadowColor = 'rgba(18,10,8,0.24)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
  ctx.fillStyle = c0Soft; rrect(ctx, -96, -68, 192, 136, 8); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = metalGrad(ctx, -88, -60, 88, 60, c2); ctx.lineWidth = 2; rrect(ctx, -88, -60, 176, 120, 5); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = isLightHex(c1) ? c3 : c1; ctx.font = FS(700, 18, true); ctx.fillText('Cảm ơn quan khách', 0, -18);
  ctx.fillStyle = c3; ctx.font = FB(600, 12.5); ctx.fillText(names, 0, 14, 156);
  ctx.fillStyle = c2; ctx.font = FB(600, 11); ctx.fillText('♥  Lễ Ăn Hỏi  ♥', 0, 38);
  ctx.restore();
  // 2 Nến nhỏ ấm áp trên bàn trà
  const flames = [];
  for (const [nx, ny] of [[522, 118], [522, 558]]) {
    ctx.fillStyle = metalGrad(ctx, nx - 18, ny - 18, nx + 18, ny + 18, c2);
    ctx.beginPath(); ctx.arc(nx, ny, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFDF7'; ctx.beginPath(); ctx.arc(nx, ny, 11, 0, Math.PI * 2); ctx.fill();
    drawCandleFlame(ctx, nx, ny - 2, 0.78);
    flames.push([nx, ny - 2, 0.78]);
  }
  drawStageMoodLighting(ctx, W, H, mood, c2Light);
  drawVignette(ctx, W, H, mood === 'day' ? 0.12 : 0.22);
  return {
    flames,
    lights: [],
    incense: [[312, 294], [224, 218], [392, 216]],
    shimmers: [[574, 214, 808, 464]],
    petals: true,
    hotspots: [
      { x: 312, y: 336, ci: 0, title: 'Bộ ấm trà sen tiếp khách', desc: 'Ấm chén gốm men ngọc viền vàng đón hai họ dùng trà ngày ăn hỏi.' },
      { x: 691, y: 340, ci: 1, title: 'Bánh cốm & Bánh phu thê', desc: 'Đặc sản cưới hỏi Hà Nội bày gọn trên khay sứ viền vàng.' },
      { x: 944, y: 210, ci: 1, title: 'Hoa sen tươi điểm bàn', desc: 'Cụm hoa sen kết lá xanh mang trọn hồn thu cưới Bắc Bộ.' },
      { x: 120, y: 340, ci: 1, title: 'Khăn gấm trải bàn', desc: 'Dải khăn màu nhấn viền vàng làm nổi bật bộ ấm chén và khay bánh.' },
    ],
  };
}

function drawPalSceneCanvas(cv, pal, scene = 'stage', tpl = null) {
  const W = 1080, H = 675;
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const activeTpl = tpl || (S.palTpls?.[scene]) || (scene === 'stage' ? S.stageTpl : PAL_TPLS[scene]?.[0]?.[0]);
  const cs = pal.colors || [];
  const c0 = cs[0]?.hex || '#FAF7F2';
  const c1 = cs[1]?.hex || '#BE2646';
  const c2 = cs[2]?.hex || '#B89364';
  const c3 = cs[3]?.hex || '#3D2C28';
  const c4 = cs[4]?.hex || mixHex(c1, c2, 0.42);
  const cols = { c0, c1, c2, c3, c4 };
  const c0Soft = mixHex(c0, '#FFFFFF', 0.36);
  const c2Light = mixHex(c2, '#FFF9EE', 0.45);
  const inkOnC0 = isLightHex(c0) ? (isLightHex(c3) ? '#261D1A' : c3) : '#FFFBF5';
  const inkOnC3 = isLightHex(c3) ? '#261D1A' : '#FFFBF5';
  const brideName = 'Phương Thảo', groomName = 'Công Minh';
  const nameColorOnC0 = isLightHex(c0) ? (isLightHex(c1) ? mixHex(c1, '#3D1A1C', 0.4) : c1) : c2Light;
  const ampColorOnC0 = isLightHex(c0) ? mixHex(c2, inkOnC0, 0.22) : c2Light;
  const names = (localStorage.getItem('wd_story_names') || `${brideName} & ${groomName}`).slice(0, 32);
  const wdDate = parseDate(cfg('ngay_cuoi'));
  const dateTxt = wdDate ? dmy(wdDate) : '08/01/2027';
  const lunarTxt = wdDate ? alStr(wdDate) : '';
  const FS = (w, s, it = false) => `${it ? 'italic ' : ''}${w} ${s}px "Playfair Display",Georgia,serif`;
  const FB = (w, s) => `${w} ${s}px "Be Vietnam Pro",system-ui,sans-serif`;
  const mood = 'evening';
  const k = { cols, cs, c0, c1, c2, c3, c4, c0Soft, c2Light, inkOnC0, inkOnC3, names, dateTxt, lunarTxt, FS, FB, mood };

  ctx.clearRect(0, 0, W, H);
  cv._fx = null;

  // ==================== 1. SÂN KHẤU: 4 MẪU CHUẨN CƯỚI VIỆT NAM & MIỀN BẮC ====================
  if (scene === 'stage' && activeTpl !== 'vom') {
    cv._fx = activeTpl === 'songhy' ? drawStageSongHy(ctx, W, H, k) : activeTpl === 'anhoi' ? drawStageAnHoi(ctx, W, H, k) : drawStageRap(ctx, W, H, k);
    return;
  }
  if (scene === 'stage') {
    const rng = mulberry32(2027);
    // Tường đại sảnh chiều sâu ấm áp (sáng trong khi chọn Ban ngày)
    const wall = ctx.createLinearGradient(0, 0, 0, H * 0.78);
    wall.addColorStop(0, mood === 'day' ? mixHex(c0, c3, 0.25) : mixHex(c3, '#140E0C', 0.46));
    wall.addColorStop(0.55, mixHex(c3, c0, mood === 'day' ? 0.55 : 0.24));
    wall.addColorStop(1, mixHex(c3, c0, mood === 'day' ? 0.65 : 0.38));
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);

    // Phào chỉ tường đại sảnh cổ điển mờ xa
    ctx.strokeStyle = rgbaHex(c2Light, 0.16); ctx.lineWidth = 2;
    for (const px of [120, 250, 830, 960]) ctx.strokeRect(px - 44, 110, 88, 360);
    // Ánh đèn bokeh rực rỡ nền đại sảnh
    for (let i = 0; i < 30; i++) {
      const bx = rng() * W, by = 24 + rng() * 350, br = 12 + rng() * 42;
      const bg = ctx.createRadialGradient(bx, by, 1, bx, by, br);
      bg.addColorStop(0, `rgba(255,236,184,${(0.1 + rng() * 0.18).toFixed(2)})`);
      bg.addColorStop(1, 'rgba(255,234,186,0)');
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
    }

    // Rèm lụa đại sảnh 2 bên xếp ly 3D
    drawPleatedCurtain(ctx, -10, 0, 230, 520, c0, 'l');
    drawPleatedCurtain(ctx, W - 220, 0, 230, 520, c0, 'r');

    // 2 chùm đèn pha lê rủ trên trần + ánh chiếu spotlight rực rỡ xuống sân khấu
    drawChandelier(ctx, 276, 18, 0.94, c2);
    drawChandelier(ctx, W - 276, 18, 0.94, c2);
    const spot = ctx.createRadialGradient(W / 2, 100, 36, W / 2, 310, 510);
    spot.addColorStop(0, 'rgba(255,246,216,0.28)');
    spot.addColorStop(0.65, 'rgba(255,236,196,0.08)');
    spot.addColorStop(1, 'rgba(255,236,196,0)');
    ctx.fillStyle = spot; ctx.fillRect(0, 0, W, H);

    // Dây đèn cổ tích mềm vắt ngang
    ctx.strokeStyle = rgbaHex(c2Light, 0.4); ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, 42); ctx.quadraticCurveTo(W * 0.25, 96, W * 0.5, 58); ctx.quadraticCurveTo(W * 0.75, 96, W, 42); ctx.stroke();
    for (let i = 1; i <= 9; i++) {
      const t = i / 10, lx = W * t, ly = 44 + Math.sin(t * Math.PI * 2) * 14 + (t > 0.2 && t < 0.8 ? 22 : 12);
      const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, 26);
      lg.addColorStop(0, 'rgba(255,248,208,0.96)'); lg.addColorStop(0.4, 'rgba(255,212,132,0.3)'); lg.addColorStop(1, 'rgba(255,212,132,0)');
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFDF0'; ctx.beginPath(); ctx.arc(lx, ly, 3, 0, Math.PI * 2); ctx.fill();
    }

    // Sàn sân khấu 2 bậc bóng gương phản chiếu ánh sáng
    const flG = ctx.createLinearGradient(0, 505, 0, H);
    flG.addColorStop(0, mixHex(c0, c2, 0.28));
    flG.addColorStop(0.32, mixHex(c0, c3, 0.28));
    flG.addColorStop(1, mixHex(c3, '#120C0A', 0.42));
    ctx.fillStyle = flG; ctx.fillRect(0, 505, W, H - 505);
    const rw = ctx.createLinearGradient(0, 505, 0, H);
    rw.addColorStop(0, rgbaHex(c0Soft, 0.6)); rw.addColorStop(0.5, rgbaHex(c2Light, 0.28)); rw.addColorStop(1, rgbaHex(c0Soft, 0.1));
    ctx.fillStyle = rw;
    ctx.beginPath(); ctx.moveTo(355, 505); ctx.lineTo(725, 505); ctx.lineTo(860, H); ctx.lineTo(220, H); ctx.closePath(); ctx.fill();
    ctx.fillStyle = metalGrad(ctx, 140, 505, 940, 514, c2);
    ctx.fillRect(140, 504, 800, 6);
    ctx.fillStyle = rgbaHex('#000000', 0.22);
    ctx.fillRect(140, 510, 800, 4);

    // Backdrop kiến trúc 3 lớp vòm chồng rực rỡ
    ctx.save();
    ctx.shadowColor = 'rgba(12,6,4,0.44)'; ctx.shadowBlur = 28; ctx.shadowOffsetY = 10;
    const subL = ctx.createLinearGradient(210, 140, 420, 505);
    subL.addColorStop(0, mixHex(c1, '#FFF3DF', 0.16)); subL.addColorStop(1, mixHex(c1, c3, 0.42));
    ctx.fillStyle = subL; archPath(ctx, 224, 152, 230, 354, 115, 0); ctx.fill();
    const subR = ctx.createLinearGradient(640, 140, 860, 505);
    subR.addColorStop(0, mixHex(c2, '#FFF7EA', 0.26)); subR.addColorStop(1, mixHex(c2, c3, 0.35));
    ctx.fillStyle = subR; archPath(ctx, 626, 168, 230, 338, 115, 0); ctx.fill();
    ctx.restore();

    // Vòm trung tâm lớn bằng plaster cao cấp màu c0 + viền kim loại c2
    ctx.save();
    ctx.shadowColor = 'rgba(14,8,6,0.48)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 12;
    const archG = ctx.createLinearGradient(320, 96, 760, 505);
    archG.addColorStop(0, c0Soft); archG.addColorStop(0.55, c0); archG.addColorStop(1, mixHex(c0, c3, 0.12));
    ctx.fillStyle = archG; archPath(ctx, 316, 98, 448, 408, 224, 0); ctx.fill();
    ctx.restore();
    ctx.save();
    archPath(ctx, 316, 98, 448, 408, 224, 0); ctx.clip();
    const pat = getLinenPattern(ctx, !isLightHex(c0));
    if (pat) { ctx.fillStyle = pat; ctx.fillRect(316, 98, 448, 408); }
    ctx.restore();
    ctx.strokeStyle = metalGrad(ctx, 316, 98, 764, 506, c2); ctx.lineWidth = 7.5;
    archPath(ctx, 316, 98, 448, 408, 224, 0); ctx.stroke();
    ctx.strokeStyle = rgbaHex(c2, 0.48); ctx.lineWidth = 1.6;
    archPath(ctx, 336, 118, 408, 388, 204, 0); ctx.stroke();

    // Chữ tên cô dâu chú rể & ngày cưới nổi bật tinh tế
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    drawRingsEmblem(ctx, W / 2, 168, 20, c2, mixHex(c2, '#FFF4D4', 0.4));
    ctx.fillStyle = mixHex(c2, inkOnC0, 0.26);
    ctx.font = FB(700, 14);
    drawTrackedText(ctx, 'LỄ THÀNH HÔN', W / 2, 206, 5.5);
    drawCoupleNamesStacked(ctx, brideName, groomName, W / 2, 284, {
      size: 42, ampSize: 24, gap: 35, maxWidth: 344,
      nameColor: nameColorOnC0, ampColor: ampColorOnC0, shadow: true
    });
    ctx.strokeStyle = rgbaHex(c2, 0.68); ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(W / 2 - 82, 358); ctx.lineTo(W / 2 - 14, 358); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2 + 14, 358); ctx.lineTo(W / 2 + 82, 358); ctx.stroke();
    drawSpark(ctx, W / 2, 358, 5.5, c2);
    ctx.fillStyle = inkOnC0; ctx.globalAlpha = 0.88;
    ctx.font = FB(600, 20); ctx.fillText(dateTxt, W / 2, 388);
    if (lunarTxt) { ctx.font = FB(500, 14.5); ctx.globalAlpha = 0.64; ctx.fillText(`(${lunarTxt})`, W / 2, 414); }
    ctx.globalAlpha = 1;

    // Phản chiếu mờ của vòm trên sàn catwalk gương
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = c0Soft; ctx.beginPath(); ctx.ellipse(W / 2, 562, 195, 42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c1; ctx.beginPath(); ctx.ellipse(290, 560, 86, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(790, 560, 96, 28, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Cụm hoa tươi dày dặn nhiều lớp phủ vòm trên trái & chân sân khấu 2 bên
    drawFloralCloud(ctx, 286, 174, 116, 82, cols, 101, 1.35);
    drawFloralCloud(ctx, 384, 108, 80, 50, cols, 102, 0.92);
    drawFloralCloud(ctx, 286, 476, 128, 70, cols, 103, 1.3);
    drawFloralCloud(ctx, 772, 468, 150, 80, cols, 104, 1.48);
    drawFloralCloud(ctx, 852, 494, 84, 50, cols, 105, 0.88);

    // Nến trụ thủy tinh dọc 2 bên lối lên sân khấu
    const candles = [[206, 524, 58], [244, 536, 44], [362, 514, 38], [718, 514, 38], [836, 536, 46], [876, 524, 60]];
    candles.forEach(([cx, cy, ch]) => {
      ctx.save();
      ctx.fillStyle = 'rgba(255,252,246,0.18)';
      ctx.strokeStyle = 'rgba(255,250,240,0.46)'; ctx.lineWidth = 1.2;
      rrect(ctx, cx - 14, cy - ch - 18, 28, ch + 22, 4); ctx.fill(); ctx.stroke();
      const wg = ctx.createLinearGradient(cx - 10, 0, cx + 10, 0);
      wg.addColorStop(0, '#E8DFD2'); wg.addColorStop(0.45, '#FFFDF7'); wg.addColorStop(1, '#D8CEBF');
      ctx.fillStyle = wg; rrect(ctx, cx - 10, cy - ch, 20, ch, 2); ctx.fill();
      drawCandleFlame(ctx, cx, cy - ch - 4, 0.74);
      ctx.restore();
    });

    // Lối đi hoa 2 bên catwalk + tháp ly champagne & bánh cưới
    drawFloralCloud(ctx, 236, 640, 54, 26, cols, 106, 0.65);
    drawFloralCloud(ctx, 844, 640, 54, 26, cols, 107, 0.65);
    drawChampagneTower(ctx, 96, 668, c2);
    drawWeddingCake(ctx, 984, 668, cols);

    drawStageMoodLighting(ctx, W, H, mood, c2Light);
    drawVignette(ctx, W, H, mood === 'day' ? 0.14 : 0.3);
    cv._fx = {
      flames: candles.map(([cx, cy, ch]) => [cx, cy - ch - 4, 0.74]),
      lights: [
        [276, 48, 36], [W - 276, 48, 36],
        ...Array.from({ length: 9 }, (_, idx) => { const t = (idx + 1) / 10; return [W * t, 44 + Math.sin(t * Math.PI * 2) * 14 + (t > 0.2 && t < 0.8 ? 22 : 12), 22]; }),
      ],
      shimmers: [[340, 140, 740, 440], [66, 560, 126, 650]],
      petals: true,
      hotspots: [
        { x: 540, y: 274, ci: 0, title: 'Vòm chính & Tên cặp đôi', desc: 'Tông nền chiếm 60% giúp cô dâu chú rể nổi bật rạng rỡ khi lên hình.' },
        { x: 286, y: 174, ci: 1, title: 'Cụm hoa tươi điểm nhấn', desc: 'Sắc hoa chủ đạo (25%) ôm trọn khung vòm, tạo chiều sâu mềm mại.' },
        { x: 96, y: 604, ci: 2, title: 'Tháp ly Champagne ánh kim', desc: 'Ánh vàng champagne (10%) đồng bộ với đèn chùm & viền sân khấu.' },
        { x: 984, y: 606, ci: 1, title: 'Bánh cưới & Lối đi gương', desc: 'Sàn gương phản chiếu đèn pha lê, kết hợp nến trụ 2 bên lối lên.' },
      ],
    };
    return;
  }

  // ==================== 2. BÀN TIỆC: 3 MẪU (MÂM CỖ TRÒN BẮC / BÀN DÀI VIP / BÀN TRÀ ĂN HỎI) ====================
  if (scene === 'table' && activeTpl !== 'tiectoi') {
    cv._fx = activeTpl === 'bantra' ? drawTableBanTra(ctx, W, H, k) : drawTableMamCo(ctx, W, H, k);
    return;
  }
  if (scene === 'table') {
    const rng = mulberry32(4091);
    const tbG = ctx.createLinearGradient(0, 0, W, H);
    tbG.addColorStop(0, c0Soft); tbG.addColorStop(0.55, c0); tbG.addColorStop(1, mixHex(c0, c3, 0.14));
    ctx.fillStyle = tbG; ctx.fillRect(0, 0, W, H);
    const pat = getLinenPattern(ctx, !isLightHex(c0));
    if (pat) { ctx.fillStyle = pat; ctx.fillRect(0, 0, W, H); }

    // Dải lụa voan (chiffon runner) màu c2 nhún sóng mềm mại
    ctx.save();
    ctx.shadowColor = 'rgba(24,14,10,0.22)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 10;
    const runG = ctx.createLinearGradient(0, 222, 0, 456);
    runG.addColorStop(0, mixHex(c2, '#FFF9EE', 0.25)); runG.addColorStop(0.32, c2); runG.addColorStop(0.62, mixHex(c2, c3, 0.22));
    runG.addColorStop(0.84, mixHex(c2, '#FFF9EE', 0.18)); runG.addColorStop(1, mixHex(c2, c3, 0.3));
    ctx.fillStyle = runG;
    ctx.beginPath(); ctx.moveTo(0, 236);
    for (let x = 0; x <= W; x += 90) ctx.quadraticCurveTo(x + 45, 224 + Math.sin(x * 0.015) * 14, x + 90, 238 + Math.cos(x * 0.012) * 8);
    ctx.lineTo(W, 444);
    for (let x = W; x >= 0; x -= 90) ctx.quadraticCurveTo(x - 45, 454 + Math.cos(x * 0.016) * 14, x - 90, 440 + Math.sin(x * 0.014) * 8);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    for (let rk = 0; rk < 5; rk++) {
      const ry = 258 + rk * 42;
      ctx.strokeStyle = rk % 2 === 0 ? 'rgba(255,252,245,0.28)' : rgbaHex(mixHex(c2, '#1A100C', 0.45), 0.22);
      ctx.lineWidth = rk % 2 === 0 ? 3.5 : 2.5;
      ctx.beginPath(); ctx.moveTo(0, ry);
      for (let x = 0; x < W; x += 120) ctx.bezierCurveTo(x + 40, ry - 12, x + 80, ry + 12, x + 120, ry + (rk % 2 ? 4 : -4));
      ctx.stroke();
    }

    // 2 Bộ đồ ăn trang trọng hai bên trái & phải (kết hợp đũa mạ vàng & thực đơn Việt)
    const drawPlaceSetting = cx => {
      const cy = 338;
      ctx.save();
      ctx.shadowColor = 'rgba(22,14,10,0.28)'; ctx.shadowBlur = 26; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 12;
      ctx.fillStyle = metalGrad(ctx, cx - 148, cy - 148, cx + 148, cy + 148, c2);
      ctx.beginPath(); ctx.arc(cx, cy, 146, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.fillStyle = mixHex(c2, '#FFF9E8', 0.6);
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 139, cy + Math.sin(a) * 139, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.save();
      ctx.shadowColor = 'rgba(22,14,10,0.2)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6;
      const plG = ctx.createRadialGradient(cx - 35, cy - 35, 18, cx, cy, 130);
      plG.addColorStop(0, '#FFFFFF'); plG.addColorStop(0.75, '#FBF8F3'); plG.addColorStop(1, '#E8E0D4');
      ctx.fillStyle = plG; ctx.beginPath(); ctx.arc(cx, cy, 128, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      const inG = ctx.createRadialGradient(cx + 12, cy + 14, 15, cx, cy, 94);
      inG.addColorStop(0, '#FFFFFF'); inG.addColorStop(0.88, '#F6F1EA'); inG.addColorStop(1, '#DFD5C7');
      ctx.fillStyle = inG; ctx.beginPath(); ctx.arc(cx, cy, 92, 0, Math.PI * 2); ctx.fill();

      // Khăn ăn vải linen gấp tầng màu c1
      ctx.save();
      ctx.shadowColor = 'rgba(18,10,8,0.28)'; ctx.shadowBlur = 16; ctx.shadowOffsetX = 4; ctx.shadowOffsetY = 8;
      const napG = ctx.createLinearGradient(cx - 56, cy, cx + 56, cy);
      napG.addColorStop(0, mixHex(c1, '#240E10', 0.22)); napG.addColorStop(0.38, mixHex(c1, '#FFFFFF', 0.14));
      napG.addColorStop(0.72, c1); napG.addColorStop(1, mixHex(c1, '#240E10', 0.28));
      ctx.fillStyle = napG; rrect(ctx, cx - 54, cy - 116, 108, 232, 10); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - 18, cy - 114); ctx.lineTo(cx - 18, cy + 114); ctx.stroke();
      ctx.fillStyle = c3; ctx.fillRect(cx - 56, cy + 36, 112, 18);
      ctx.strokeStyle = rgbaHex(c2Light, 0.55); ctx.lineWidth = 1; ctx.strokeRect(cx - 56, cy + 36, 112, 18);

      // Thực đơn tiệc cưới tiếng Việt đặt gọn trên khăn ăn
      ctx.save();
      ctx.shadowColor = 'rgba(18,10,8,0.22)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5;
      ctx.fillStyle = '#FFFEFA'; rrect(ctx, cx - 44, cy - 94, 88, 122, 4); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = rgbaHex(c2, 0.55); ctx.lineWidth = 1.2; rrect(ctx, cx - 37, cy - 87, 74, 108, 2); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = c3; ctx.font = FS(700, 12.5, true); ctx.fillText('Thực đơn', cx, cy - 64);
      ctx.strokeStyle = rgbaHex(c2, 0.65); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx - 20, cy - 50); ctx.lineTo(cx + 20, cy - 50); ctx.stroke();
      ctx.fillStyle = rgbaHex(c3, 0.44);
      for (const [ly, lw] of [[-34, 48], [-20, 38], [-6, 50], [8, 34]]) ctx.fillRect(cx - lw / 2, cy + ly, lw, 2.2);
      drawEucalyptus(ctx, cx - 34, cy + 52, 74, -0.26, mixHex('#5E7257', c3, 0.2), rng);

      // Đôi đũa mạ vàng bên phải & thìa sứ bên trái
      ctx.save();
      ctx.shadowColor = 'rgba(18,10,8,0.22)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;
      const fg = metalGrad(ctx, cx - 180, cy - 80, cx - 164, cy + 90, c2);
      ctx.fillStyle = fg;
      rrect(ctx, cx - 178, cy - 22, 8, 108, 4); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx - 174, cy - 52, 13, 28, 0, 0, Math.PI * 2); ctx.fill();
      // Đôi đũa bọc vàng bên phải
      ctx.fillStyle = c3;
      rrect(ctx, cx + 168, cy - 92, 5.5, 178, 2.5); ctx.fill();
      rrect(ctx, cx + 178, cy - 92, 5.5, 178, 2.5); ctx.fill();
      ctx.fillStyle = metalGrad(ctx, cx + 166, cy - 92, cx + 186, cy - 54, c2);
      rrect(ctx, cx + 168, cy - 92, 5.5, 34, 2.5); ctx.fill();
      rrect(ctx, cx + 178, cy - 92, 5.5, 34, 2.5); ctx.fill();
      ctx.fillStyle = metalGrad(ctx, cx + 162, cy + 36, cx + 190, cy + 46, c2);
      rrect(ctx, cx + 163, cy + 36, 26, 8, 3); ctx.fill();
      ctx.restore();

      const drawGlass = (gx, gy, gr, liquid) => {
        ctx.save();
        ctx.fillStyle = 'rgba(20,12,8,0.12)';
        ctx.beginPath(); ctx.ellipse(gx + 10, gy + 12, gr * 0.96, gr * 0.92, 0, 0, Math.PI * 2); ctx.fill();
        const gg = ctx.createRadialGradient(gx - gr * 0.3, gy - gr * 0.3, 4, gx, gy, gr);
        gg.addColorStop(0, 'rgba(255,255,255,0.68)'); gg.addColorStop(0.55, liquid); gg.addColorStop(1, 'rgba(255,255,255,0.28)');
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.88)'; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.strokeStyle = rgbaHex(c2, 0.55); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(gx, gy, gr - 3, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(gx, gy, gr * 0.72, -Math.PI * 0.85, -Math.PI * 0.45); ctx.stroke();
        ctx.restore();
      };
      drawGlass(cx + 104, cy - 178, 36, rgbaHex(c1, 0.24));
      drawGlass(cx + 160, cy - 146, 26, 'rgba(246,220,165,0.32)');
    };
    drawPlaceSetting(220);
    drawPlaceSetting(860);

    for (const [nx, ny] of [[540, 116], [540, 560], [468, 152], [612, 524]]) {
      ctx.save();
      ctx.shadowColor = 'rgba(20,12,8,0.22)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 6;
      ctx.fillStyle = metalGrad(ctx, nx - 24, ny - 24, nx + 24, ny + 24, c2);
      ctx.beginPath(); ctx.arc(nx, ny, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFDF7'; ctx.beginPath(); ctx.arc(nx, ny, 13, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawCandleFlame(ctx, nx, ny - 2, 0.92);
    }
    drawFloralCloud(ctx, 540, 338, 152, 126, cols, 204, 1.58);
    drawStageMoodLighting(ctx, W, H, mood, c2Light);
    drawVignette(ctx, W, H, mood === 'day' ? 0.1 : 0.18);
    cv._fx = {
      flames: [[540, 114, 0.92], [540, 558, 0.92], [468, 150, 0.92], [612, 522, 0.92]],
      lights: [],
      shimmers: [[96, 210, 344, 466], [736, 210, 984, 466]],
      petals: true,
      hotspots: [
        { x: 540, y: 338, ci: 1, title: 'Cụm hoa bàn tiệc dài', desc: 'Hoa hồng, cẩm tú cầu & lá bạc trải giữa bàn tạo điểm nhấn rực rỡ.' },
        { x: 220, y: 338, ci: 1, title: 'Khăn ăn & Thực đơn ép kim', desc: 'Khăn linen gấp tầng đặt trên đĩa lót viền hạt vàng cùng đũa bọc vàng.' },
        { x: 540, y: 116, ci: 2, title: 'Nến trụ & Dải lụa runner', desc: 'Ánh nến ấm phản chiếu lên dải lụa voan tạo không khí lãng mạn.' },
      ],
    };
    return;
  }

  // ==================== 3. BỘ THIỆP MỜI CƯỚI VIỆT NAM: 3 MẪU ====================
  if (scene === 'invite') {
    const rng = mulberry32(5521);
    const surf = ctx.createLinearGradient(0, 0, W, H);
    surf.addColorStop(0, mixHex(c0, '#FAF6F0', 0.58));
    surf.addColorStop(1, mixHex(c0, c2, 0.24));
    ctx.fillStyle = surf; ctx.fillRect(0, 0, W, H);
    const pat = getLinenPattern(ctx, false);
    if (pat) { ctx.fillStyle = pat; ctx.fillRect(0, 0, W, H); }
    // Bóng nắng xiên & bóng lá dịu dàng
    ctx.save();
    const sunG = ctx.createLinearGradient(0, 0, W * 0.75, H * 0.85);
    sunG.addColorStop(0, 'rgba(255,248,232,0.44)'); sunG.addColorStop(0.5, 'rgba(255,248,232,0)'); sunG.addColorStop(1, 'rgba(42,26,18,0.12)');
    ctx.fillStyle = sunG; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(42,28,20,0.06)';
    for (let i = 0; i < 6; i++) {
      ctx.save(); ctx.translate(80 + i * 38, 40 + i * 28); ctx.rotate(-0.55 + i * 0.14);
      ctx.beginPath(); ctx.ellipse(0, 0, 95, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    ctx.restore();

    // --- Mẫu Thiệp 1 (MỚI): Thiệp Song Hỷ ép kim truyền thống miền Bắc + tua rua lụa + nhẫn cưới ---
    if (activeTpl === 'thiepsonghy') {
      const hyCol = isLightHex(c1) ? mixHex(c2, c3, 0.48) : mixHex(c2, '#FFF3CC', 0.44);
      drawEucalyptus(ctx, 34, 62, 220, 0.58, mixHex('#4F6D52', c3, 0.18), rng);
      drawEucalyptus(ctx, W - 36, H - 54, 220, -2.44, mixHex('#4F6D52', c3, 0.18), rng);
      drawLotus(ctx, 128, 126, 48, c1, c2, rng);
      drawLotus(ctx, W - 124, H - 122, 52, c1, c2, rng);

      // 1. Bao thiệp đỏ/màu chính cắt hoa văn ép kim vàng chữ 囍 nghiêng trái
      ctx.save();
      ctx.translate(328, 340); ctx.rotate(-0.08);
      ctx.shadowColor = 'rgba(24,10,8,0.34)'; ctx.shadowBlur = 32; ctx.shadowOffsetX = 10; ctx.shadowOffsetY = 18;
      const envG = ctx.createLinearGradient(-185, -236, 185, 236);
      envG.addColorStop(0, mixHex(c1, '#FFF1D4', 0.14)); envG.addColorStop(0.55, c1); envG.addColorStop(1, mixHex(c1, '#1E080A', 0.28));
      ctx.fillStyle = envG; rrect(ctx, -184, -236, 368, 472, 10); ctx.fill();
      ctx.shadowColor = 'transparent';
      // Khung viền hoa văn hồi văn ép kim vàng
      ctx.strokeStyle = metalGrad(ctx, -170, -222, 170, 222, c2); ctx.lineWidth = 4;
      rrect(ctx, -166, -218, 332, 436, 6); ctx.stroke();
      ctx.strokeStyle = rgbaHex(c2Light, 0.55); ctx.lineWidth = 1.4;
      rrect(ctx, -154, -206, 308, 412, 4); ctx.stroke();
      // Họa tiết mây tròn & chữ 囍 ép kim nổi bật chính giữa bao thiệp
      ctx.strokeStyle = metalGrad(ctx, -96, -126, 96, 66, c2); ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(0, -30, 94, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([4, 6]); ctx.strokeStyle = rgbaHex(c2Light, 0.72); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(0, -30, 82, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = hyCol; ctx.font = HY_FONT(104); ctx.fillText('囍', 0, -24);
      ctx.font = FB(700, 14); drawTrackedText(ctx, 'TRÂN TRỌNG KÍNH MỜI', 0, 108, 4.5);
      ctx.font = FS(600, 22, true); ctx.fillText('Lễ Thành Hôn', 0, 148);
      // Dây tua rua lụa gắn thẻ ngọc rủ bên góc dưới trái bao thiệp
      ctx.strokeStyle = metalGrad(ctx, -138, 176, -122, 270, c2); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-130, 176); ctx.lineTo(-130, 212); ctx.stroke();
      ctx.fillStyle = mixHex(c2, '#FFF2C2', 0.45); ctx.beginPath(); ctx.arc(-130, 218, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = c1; ctx.lineWidth = 2.4;
      for (let t = -8; t <= 8; t += 4) { ctx.beginPath(); ctx.moveTo(-130 + t * 0.4, 228); ctx.lineTo(-130 + t * 1.4, 274); ctx.stroke(); }
      ctx.restore();

      // 2. Tấm thiệp lót giấy mỹ thuật c0 nghiêng nhẹ phải
      ctx.save();
      ctx.translate(698, 336); ctx.rotate(0.05);
      ctx.shadowColor = 'rgba(22,12,8,0.3)'; ctx.shadowBlur = 34; ctx.shadowOffsetX = 10; ctx.shadowOffsetY = 18;
      const cardG = ctx.createLinearGradient(-192, -244, 192, 244);
      cardG.addColorStop(0, c0Soft); cardG.addColorStop(1, mixHex(c0, c2, 0.1));
      ctx.fillStyle = cardG; rrect(ctx, -188, -242, 376, 484, 8); ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = metalGrad(ctx, -172, -226, 172, 226, c2); ctx.lineWidth = 2.8;
      archPath(ctx, -168, -222, 336, 444, 168, 4); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isLightHex(c1) ? c3 : c1; ctx.font = HY_FONT(32); ctx.fillText('囍', 0, -158);
      ctx.fillStyle = mixHex(c2, inkOnC0, 0.25); ctx.font = FB(700, 12.5);
      drawTrackedText(ctx, 'TRÂN TRỌNG KÍNH MỜI', 0, -110, 4.5);
      ctx.fillStyle = isLightHex(c0) ? (isLightHex(c1) ? mixHex(c1, '#3A1418', 0.4) : c1) : c2Light;
      ctx.font = FS(600, 36, true); ctx.fillText(names, 0, -48, 300);
      ctx.strokeStyle = rgbaHex(c2, 0.65); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-72, -6); ctx.lineTo(72, -6); ctx.stroke();
      drawSpark(ctx, 0, -6, 5.5, c2);
      ctx.fillStyle = inkOnC0; ctx.font = FB(700, 21); ctx.fillText(dateTxt, 0, 34);
      if (lunarTxt) { ctx.fillStyle = rgbaHex(inkOnC0, 0.68); ctx.font = FB(500, 14); ctx.fillText(`(Nhằm ngày ${lunarTxt})`, 0, 62); }
      ctx.fillStyle = rgbaHex(inkOnC0, 0.78); ctx.font = FB(600, 13.5);
      ctx.fillText('Dự bữa cơm thân mật & Lễ Thành Hôn', 0, 108);
      ctx.fillStyle = rgbaHex(inkOnC0, 0.66); ctx.font = FS(400, 17, true);
      ctx.fillText('Sự hiện diện của Quý khách là niềm vinh hạnh', 0, 146);
      ctx.restore();

      // 3. Đôi nhẫn cưới vàng lấp lánh ở giữa dưới
      ctx.save();
      ctx.translate(496, 578);
      ctx.shadowColor = 'rgba(24,14,10,0.28)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 6;
      ctx.lineWidth = 7; ctx.strokeStyle = metalGrad(ctx, -36, -30, 12, 24, c2);
      ctx.beginPath(); ctx.arc(-14, 0, 24, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = metalGrad(ctx, -6, -24, 44, 28, c2);
      ctx.beginPath(); ctx.arc(16, 4, 24, 0, Math.PI * 2); ctx.stroke();
      drawSpark(ctx, -28, -18, 9, '#FFFDF5');
      ctx.restore();
      drawStageMoodLighting(ctx, W, H, mood, c2Light);
      cv._fx = {
        flames: [], lights: [[468, 560, 22]],
        shimmers: [[220, 180, 440, 420], [560, 140, 840, 480]],
        petals: true,
        hotspots: [
          { x: 328, y: 310, ci: 1, title: 'Bao thiệp Song Hỷ ép kim', desc: 'Mẫu thiệp truyền thống miền Bắc sang trọng, cực hợp gửi họ hàng & người lớn.' },
          { x: 698, y: 310, ci: 0, title: 'Thiệp lót giấy mỹ thuật', desc: 'Nền sáng in đầy đủ ngày dương lịch & âm lịch theo nếp cưới Việt.' },
          { x: 496, y: 578, ci: 2, title: 'Chi tiết ép kim & Nhẫn vàng', desc: 'Ánh vàng champagne (10%) làm nổi bật đường viền và chữ Hỷ.' },
        ],
      };
      return;
    }

    // --- Mẫu Thiệp 3 (MỚI): Thiệp gập ruy băng lụa 2 miền (Nhà Trai – Nhà Gái + thẻ Dresscode mini) ---
    if (activeTpl === 'thieplua') {
      drawEucalyptus(ctx, 42, H - 54, 240, -0.52, mixHex('#587054', c3, 0.2), rng);
      drawEucalyptus(ctx, W - 44, 58, 220, 2.52, mixHex('#587054', c3, 0.2), rng);
      drawGardenRose(ctx, 136, H - 122, 46, c1, rng);
      drawGardenRose(ctx, W - 128, 128, 44, c1, rng);
      drawGardenRose(ctx, W - 184, 96, 28, c0Soft, rng);

      // Thiệp gập đôi buộc dải ruy băng lụa c1 bên trái
      ctx.save();
      ctx.translate(370, 336); ctx.rotate(-0.04);
      ctx.shadowColor = 'rgba(24,14,10,0.3)'; ctx.shadowBlur = 32; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 16;
      ctx.fillStyle = c0Soft; rrect(ctx, -210, -236, 420, 472, 8); ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = metalGrad(ctx, -196, -222, 196, 222, c2); ctx.lineWidth = 2.4;
      rrect(ctx, -192, -218, 384, 436, 5); ctx.stroke();
      // Dải ruy băng lụa màu c1 quấn ngang thân thiệp + nút thắt nơ mềm
      const ribG = ctx.createLinearGradient(-212, -32, 212, 32);
      ribG.addColorStop(0, mixHex(c1, '#1F080A', 0.24)); ribG.addColorStop(0.5, mixHex(c1, '#FFF3DF', 0.16)); ribG.addColorStop(1, c1);
      ctx.fillStyle = ribG; ctx.fillRect(-212, -24, 424, 46);
      // Cánh nơ lụa + 2 đuôi nơ
      ctx.fillStyle = mixHex(c1, '#FFF4E0', 0.1);
      ctx.beginPath(); ctx.ellipse(-42, -2, 46, 20, -0.25, 0, Math.PI * 2); ctx.ellipse(42, -2, 46, 20, 0.25, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = c1; ctx.lineWidth = 16; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-8, 12); ctx.quadraticCurveTo(-36, 86, -64, 134); ctx.moveTo(8, 12); ctx.quadraticCurveTo(36, 88, 56, 138); ctx.stroke();
      // Thẻ tên giấy mỹ thuật gài trên nơ
      ctx.save(); ctx.shadowColor = 'rgba(20,10,8,0.22)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5;
      ctx.fillStyle = '#FFFDF9'; rrect(ctx, -112, -166, 224, 118, 6); ctx.fill(); ctx.restore();
      ctx.strokeStyle = rgbaHex(c2, 0.65); ctx.lineWidth = 1.4; rrect(ctx, -104, -158, 208, 102, 4); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = mixHex(c2, inkOnC0, 0.25); ctx.font = FB(700, 11.5); drawTrackedText(ctx, 'THIỆP MỜI CƯỚI', 0, -134, 4);
      ctx.fillStyle = isLightHex(c1) ? c3 : c1; ctx.font = FS(600, 26, true); ctx.fillText(names, 0, -96, 192);
      ctx.fillStyle = inkOnC0; ctx.font = FB(600, 14); ctx.fillText(dateTxt, 0, -68);
      drawBabysBreath(ctx, 0, 2, 44, rng);
      ctx.restore();

      // Thẻ Thông tin Nhà Trai · Nhà Gái bên trên phải
      ctx.save();
      ctx.translate(806, 222); ctx.rotate(0.05);
      ctx.shadowColor = 'rgba(22,12,8,0.26)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12;
      ctx.fillStyle = c3; rrect(ctx, -156, -134, 312, 268, 8); ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = rgbaHex(c2Light, 0.55); ctx.lineWidth = 1.6; rrect(ctx, -142, -120, 284, 240, 4); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = c2Light; ctx.font = FB(700, 12); drawTrackedText(ctx, 'NHÀ TRAI  ·  NHÀ GÁI', 0, -82, 3.5);
      ctx.fillStyle = inkOnC3; ctx.font = FS(600, 24, true); ctx.fillText('Lịch trình ngày vui', 0, -38);
      ctx.strokeStyle = rgbaHex(c2, 0.55); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-64, -10); ctx.lineTo(64, -10); ctx.stroke();
      ctx.fillStyle = rgbaHex(inkOnC3, 0.86); ctx.font = FB(500, 13.5);
      ctx.fillText('08:30 · Lễ Vu Quy & Đón dâu', 0, 24);
      ctx.fillText('11:00 · Khai tiệc chung vui', 0, 52);
      ctx.fillStyle = c2Light; ctx.font = FB(600, 13);
      ctx.fillText(lunarTxt ? `${dateTxt} (${lunarTxt})` : dateTxt, 0, 88);
      ctx.restore();

      // Thẻ Dresscode mini in đúng 4 chấm màu ở góc dưới phải
      ctx.save();
      ctx.translate(794, 496); ctx.rotate(-0.04);
      ctx.shadowColor = 'rgba(22,12,8,0.24)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10;
      ctx.fillStyle = '#FFFDF9'; rrect(ctx, -156, -86, 312, 172, 10); ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = rgbaHex(c2, 0.52); ctx.lineWidth = 1.6; rrect(ctx, -146, -76, 292, 152, 6); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = c3; ctx.font = FB(700, 12); drawTrackedText(ctx, 'GỢI Ý TRANG PHỤC · DRESSCODE', 0, -44, 2.2);
      const swN = Math.min(cs.length, 4);
      for (let i = 0; i < swN; i++) {
        const sx = (i - (swN - 1) / 2) * 58;
        ctx.fillStyle = cs[i].hex; ctx.beginPath(); ctx.arc(sx, 12, 22, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(36,28,26,0.18)'; ctx.lineWidth = 1.5; ctx.stroke();
      }
      ctx.fillStyle = rgbaHex(c3, 0.72); ctx.font = FS(400, 14, true);
      ctx.fillText('Cùng lưu giữ những khung hình thật rực rỡ ♥', 0, 54);
      ctx.restore();
      drawStageMoodLighting(ctx, W, H, mood, c2Light);
      cv._fx = {
        flames: [], lights: [],
        shimmers: [[220, 140, 540, 480], [660, 120, 940, 320]],
        petals: true,
        hotspots: [
          { x: 370, y: 336, ci: 1, title: 'Ruy băng lụa & Hoa baby', desc: 'Dải lụa mềm buộc nơ tay tạo cảm giác nâng niu ngay khi khách mở thiệp.' },
          { x: 806, y: 222, ci: 3, title: 'Thẻ lịch trình Nhà Trai – Gái', desc: 'Tiện báo giờ đón dâu & khai tiệc, rất hợp đám cưới tổ chức 2 miền.' },
          { x: 794, y: 496, ci: 2, title: 'Thẻ Dresscode kẹp kèm thiệp', desc: 'In sẵn chấm màu gợi ý giúp bạn bè chọn đồ chụp ảnh cực ăn ý.' },
        ],
      };
      return;
    }

    // --- Mẫu Thiệp 2: Thiệp vòm mỹ thuật + Phong bì lót họa tiết + Dấu sáp chữ Hỷ ---
    drawEucalyptus(ctx, 38, 56, 210, 0.62, mixHex('#5E7257', c3, 0.18), rng);
    drawEucalyptus(ctx, W - 40, H - 48, 220, -2.42, mixHex('#5E7257', c3, 0.18), rng);
    drawGardenRose(ctx, 134, 122, 46, c1, rng);
    drawGardenRose(ctx, 92, 180, 32, c0Soft, rng);
    drawGardenRose(ctx, W - 122, H - 118, 48, c1, rng);
    drawGardenRose(ctx, W - 180, H - 84, 30, c2Light, rng);

    ctx.save();
    ctx.translate(290, 355); ctx.rotate(-0.14);
    ctx.shadowColor = 'rgba(28,16,12,0.28)'; ctx.shadowBlur = 32; ctx.shadowOffsetX = 10; ctx.shadowOffsetY = 18;
    const envG = ctx.createLinearGradient(-210, -130, 210, 150);
    envG.addColorStop(0, mixHex(c1, '#FFFFFF', 0.1)); envG.addColorStop(1, mixHex(c1, '#1E0B0E', 0.22));
    ctx.fillStyle = envG; rrect(ctx, -206, -124, 412, 268, 8); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-206, -124); ctx.lineTo(0, -256); ctx.lineTo(206, -124); ctx.closePath();
    ctx.fillStyle = mixHex(c1, '#1B0A0D', 0.14); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.beginPath(); ctx.moveTo(-184, -124); ctx.lineTo(0, -236); ctx.lineTo(184, -124); ctx.closePath();
    ctx.fillStyle = c0Soft; ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.moveTo(-184, -124); ctx.lineTo(0, -236); ctx.lineTo(184, -124); ctx.closePath(); ctx.clip();
    ctx.strokeStyle = rgbaHex(c2, 0.35); ctx.lineWidth = 1.6;
    for (let r = 34; r <= 190; r += 26) { ctx.beginPath(); ctx.arc(0, -124, r, Math.PI, 0); ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle = rgbaHex('#FFFFFF', 0.08);
    ctx.beginPath(); ctx.moveTo(-206, 144); ctx.lineTo(0, 6); ctx.lineTo(206, 144); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgbaHex('#FFFFFF', 0.16); ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-206, -124); ctx.lineTo(0, 16); ctx.lineTo(206, -124); ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(852, 362); ctx.rotate(0.09);
    ctx.shadowColor = 'rgba(24,14,10,0.28)'; ctx.shadowBlur = 28; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 16;
    const rsvpG = ctx.createLinearGradient(-130, -170, 130, 170);
    rsvpG.addColorStop(0, mixHex(c3, '#FFFFFF', 0.08)); rsvpG.addColorStop(1, mixHex(c3, '#0E0908', 0.25));
    ctx.fillStyle = rsvpG; rrect(ctx, -124, -168, 248, 336, 6); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = rgbaHex(c2Light, 0.55); ctx.lineWidth = 1.6; rrect(ctx, -108, -152, 216, 304, 3); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = c2Light; ctx.font = FB(700, 13);
    drawTrackedText(ctx, 'THIỆP BÁO HỶ', 10, -96, 3.5);
    ctx.fillStyle = inkOnC3; ctx.font = FS(600, 25, true); ctx.fillText(dateTxt, 10, -44);
    ctx.strokeStyle = rgbaHex(c2, 0.6); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-30, -14); ctx.lineTo(50, -14); ctx.stroke();
    ctx.fillStyle = rgbaHex(inkOnC3, 0.84); ctx.font = FB(500, 14);
    ctx.fillText('Sự hiện diện của bạn', 10, 18);
    ctx.fillText('là niềm vui của tụi mình', 10, 42);
    const ribG2 = ctx.createLinearGradient(-124, 86, 124, 114);
    ribG2.addColorStop(0, mixHex(c2, '#1A100A', 0.2)); ribG2.addColorStop(0.5, c2Light); ribG2.addColorStop(1, c2);
    ctx.fillStyle = ribG2; ctx.fillRect(-125, 92, 250, 24);
    ctx.restore();

    ctx.save();
    ctx.translate(524, 336); ctx.rotate(0.02);
    ctx.shadowColor = 'rgba(24,14,10,0.32)'; ctx.shadowBlur = 36; ctx.shadowOffsetX = 10; ctx.shadowOffsetY = 20;
    const cardG = ctx.createLinearGradient(-190, -250, 190, 250);
    cardG.addColorStop(0, c0Soft); cardG.addColorStop(1, mixHex(c0, c2, 0.08));
    ctx.fillStyle = cardG; rrect(ctx, -186, -244, 372, 488, 6); ctx.fill();
    ctx.shadowColor = 'transparent';
    const cPat = getLinenPattern(ctx, !isLightHex(c0));
    if (cPat) { ctx.fillStyle = cPat; rrect(ctx, -186, -244, 372, 488, 6); ctx.fill(); }
    ctx.strokeStyle = metalGrad(ctx, -166, -224, 166, 224, c2); ctx.lineWidth = 2.6;
    archPath(ctx, -164, -222, 328, 444, 164, 4); ctx.stroke();
    ctx.strokeStyle = rgbaHex(c2, 0.38); ctx.lineWidth = 1.1;
    archPath(ctx, -154, -212, 308, 424, 154, 2); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    drawRingsEmblem(ctx, 0, -152, 19, c2, mixHex(c2, '#FFF2D0', 0.45));
    ctx.fillStyle = mixHex(c2, inkOnC0, 0.25); ctx.font = FB(700, 12);
    drawTrackedText(ctx, 'THIỆP MỜI CƯỚI', 0, -114, 4.5);
    drawCoupleNamesStacked(ctx, brideName, groomName, 0, -38, {
      size: 34, ampSize: 20, gap: 30, maxWidth: 260,
      nameColor: nameColorOnC0, ampColor: ampColorOnC0
    });
    ctx.strokeStyle = rgbaHex(c2, 0.65); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-58, 30); ctx.lineTo(58, 30); ctx.stroke();
    drawSpark(ctx, 0, 30, 4.5, c2);
    ctx.fillStyle = inkOnC0; ctx.font = FB(700, 20); ctx.fillText(dateTxt, 0, 64);
    if (lunarTxt) { ctx.fillStyle = rgbaHex(inkOnC0, 0.66); ctx.font = FB(500, 13.5); ctx.fillText(lunarTxt, 0, 90); }
    ctx.fillStyle = rgbaHex(inkOnC0, 0.72); ctx.font = FS(400, 17, true); ctx.fillText('Trân trọng kính mời', 0, 130);

    ctx.save();
    ctx.translate(-128, 174);
    ctx.shadowColor = 'rgba(20,8,6,0.34)'; ctx.shadowBlur = 14; ctx.shadowOffsetX = 4; ctx.shadowOffsetY = 7;
    const waxG = ctx.createRadialGradient(-14, -14, 6, 0, 0, 44);
    waxG.addColorStop(0, mixHex(c1, '#FFFFFF', 0.34)); waxG.addColorStop(0.5, c1); waxG.addColorStop(1, mixHex(c1, '#1A0709', 0.44));
    ctx.fillStyle = waxG; ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * Math.PI * 2, rad = 39 + Math.sin(a * 3) * 2.8 + Math.cos(a * 5) * 1.8;
      i === 0 ? ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad) : ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath(); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = rgbaHex(mixHex(c1, '#1A0709', 0.55), 0.7); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, 0, 27, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.42)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 33, -Math.PI * 0.85, -Math.PI * 0.35); ctx.stroke();
    ctx.fillStyle = mixHex(c1, '#FFF8EE', 0.6); ctx.font = HY_FONT(22); ctx.fillText('囍', 0, 2);
    ctx.restore();
    ctx.restore();

    ctx.save();
    ctx.translate(182, 566);
    ctx.shadowColor = 'rgba(24,14,10,0.26)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 6;
    ctx.lineWidth = 7; ctx.strokeStyle = metalGrad(ctx, -36, -30, 12, 24, c2);
    ctx.beginPath(); ctx.arc(-14, 0, 24, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = metalGrad(ctx, -6, -24, 44, 28, c2);
    ctx.beginPath(); ctx.arc(16, 4, 24, 0, Math.PI * 2); ctx.stroke();
    drawSpark(ctx, -28, -18, 9, '#FFFDF5');
    ctx.restore();
    drawStageMoodLighting(ctx, W, H, mood, c2Light);
    cv._fx = {
      flames: [], lights: [[154, 548, 22]],
      shimmers: [[370, 130, 680, 520]],
      petals: true,
      hotspots: [
        { x: 524, y: 310, ci: 0, title: 'Thiệp giấy cotton ép kim', desc: 'Khung vòm ánh vàng tinh xảo giúp tấm thiệp sang trọng và ăn ảnh.' },
        { x: 396, y: 508, ci: 1, title: 'Dấu sáp niêm phong chữ 囍', desc: 'Dấu sáp 3D màu chủ đạo tạo điểm nhấn vừa cổ điển vừa hiện đại.' },
        { x: 852, y: 340, ci: 3, title: 'Thẻ Báo Hỷ tông trầm', desc: 'Sắc chiều sâu (5%) tạo độ tương phản sang trọng cho bộ thiệp.' },
      ],
    };
    return;
  }

  // ==================== 4. TRANG PHỤC & DRESSCODE: 3 MẪU (ÁO DÀI ĂN HỎI / TIỆC TỐI / ĐỘI BÊ TRÁP) ====================
  const rng = mulberry32(8088);
  const bgG = ctx.createLinearGradient(0, 0, W, H * 0.82);
  bgG.addColorStop(0, mixHex(c0, '#FFFFFF', 0.45));
  bgG.addColorStop(0.65, mixHex(c0, '#F5EFE6', 0.35));
  bgG.addColorStop(1, mixHex(c0, c2, 0.16));
  ctx.fillStyle = bgG; ctx.fillRect(0, 0, W, H);
  const sPat = getLinenPattern(ctx, false);
  if (sPat) { ctx.fillStyle = sPat; ctx.fillRect(0, 0, W, H); }

  const nicheG = ctx.createLinearGradient(0, 44, 0, 540);
  nicheG.addColorStop(0, rgbaHex(mixHex(c3, c0, 0.65), 0.16)); nicheG.addColorStop(1, rgbaHex(c0Soft, 0.04));
  ctx.fillStyle = nicheG; archPath(ctx, 56, 42, 740, 496, 370, 0); ctx.fill();
  ctx.strokeStyle = rgbaHex(c2, 0.36); ctx.lineWidth = 2; archPath(ctx, 56, 42, 740, 496, 370, 0); ctx.stroke();

  const floorG = ctx.createLinearGradient(0, 534, 0, H);
  floorG.addColorStop(0, mixHex(c0, c2, 0.18)); floorG.addColorStop(1, mixHex(c0, c3, 0.16));
  ctx.fillStyle = floorG; ctx.fillRect(0, 534, W, H - 534);
  ctx.strokeStyle = rgbaHex(c2, 0.35); ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, 534); ctx.lineTo(W, 534); ctx.stroke();

  ctx.save();
  const beam = ctx.createLinearGradient(0, 0, W * 0.65, H);
  beam.addColorStop(0, 'rgba(255,250,238,0.44)'); beam.addColorStop(1, 'rgba(255,250,238,0)');
  ctx.fillStyle = beam;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(360, 0); ctx.lineTo(680, H); ctx.lineTo(140, H); ctx.closePath(); ctx.fill();
  ctx.restore();

  // Helper vẽ Áo dài cưới / ăn hỏi Việt Nam tinh tế (cô dâu có mấn đội đầu & hoa sen vàng, chú rể có chữ Hỷ trước ngực)
  const drawAoDai = (cx, col, pantsCol, kind = 'bride') => {
    const sh = mixHex(col, '#1C0D0C', 0.34), hi = mixHex(col, '#FFFFFF', 0.38);
    ctx.save();
    ctx.fillStyle = 'rgba(26,16,12,0.18)';
    ctx.beginPath(); ctx.ellipse(cx, 548, kind === 'bride' ? 68 : 54, 11, 0, 0, Math.PI * 2); ctx.fill();
    // Móc treo kim loại hoặc Mấn đội đầu ngọc trai cho cô dâu
    if (kind === 'bride') {
      ctx.save();
      ctx.shadowColor = 'rgba(20,10,8,0.22)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
      const manG = ctx.createLinearGradient(cx - 38, 74, cx + 38, 108);
      manG.addColorStop(0, sh); manG.addColorStop(0.45, hi); manG.addColorStop(1, col);
      ctx.fillStyle = manG;
      ctx.beginPath(); ctx.ellipse(cx, 94, 38, 17, 0, Math.PI, 0); ctx.lineTo(cx + 34, 108); ctx.quadraticCurveTo(cx, 115, cx - 34, 108); ctx.closePath(); ctx.fill();
      ctx.shadowColor = 'transparent';
      // Hạt ngọc trai đính quanh vành mấn
      ctx.fillStyle = '#FFFDF5';
      for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.arc(cx + i * 9.5, 97 + Math.abs(i) * 1.1, 2.4, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    } else {
      ctx.strokeStyle = metalGrad(ctx, cx - 20, 88, cx + 20, 122, c2); ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(cx, 98, 9, Math.PI, 0); ctx.lineTo(cx + 9, 108); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 107); ctx.lineTo(cx - 44, 134); ctx.moveTo(cx, 107); ctx.lineTo(cx + 44, 134); ctx.stroke();
    }
    ctx.shadowColor = 'rgba(24,14,10,0.24)'; ctx.shadowBlur = 22; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 10;
    const isMale = kind === 'groom' || kind === 'groomsman';
    // Quần lụa ống rộng / quần âu
    const ptG = ctx.createLinearGradient(cx - 38, 320, cx + 38, 544);
    ptG.addColorStop(0, mixHex(pantsCol, '#1D110E', 0.24)); ptG.addColorStop(0.5, pantsCol); ptG.addColorStop(1, mixHex(pantsCol, '#1D110E', 0.3));
    ctx.fillStyle = ptG;
    if (isMale) {
      ctx.beginPath(); ctx.moveTo(cx - 34, 332); ctx.lineTo(cx + 34, 332); ctx.lineTo(cx + 28, 544); ctx.lineTo(cx + 6, 544); ctx.lineTo(cx, 392); ctx.lineTo(cx - 6, 544); ctx.lineTo(cx - 28, 544); ctx.closePath(); ctx.fill();
    } else {
      ctx.beginPath(); ctx.moveTo(cx - 32, 310); ctx.lineTo(cx + 32, 310); ctx.lineTo(cx + 48, 544); ctx.lineTo(cx + 6, 544); ctx.lineTo(cx, 380); ctx.lineTo(cx - 6, 544); ctx.lineTo(cx - 48, 544); ctx.closePath(); ctx.fill();
    }
    // Thân & tà áo dài
    const bodyG = ctx.createLinearGradient(cx - 56, 132, cx + 56, 512);
    bodyG.addColorStop(0, sh); bodyG.addColorStop(0.35, hi); bodyG.addColorStop(0.68, col); bodyG.addColorStop(1, sh);
    ctx.fillStyle = bodyG;
    if (isMale) {
      // Áo dài gấm nam vai đứng, tà suông ngang đầu gối
      ctx.beginPath();
      ctx.moveTo(cx - 16, 120); ctx.lineTo(cx + 16, 120); ctx.lineTo(cx + 48, 140);
      ctx.lineTo(cx + 60, 322); ctx.lineTo(cx + 43, 324); ctx.lineTo(cx + 37, 218);
      ctx.lineTo(cx + 42, 434); ctx.lineTo(cx - 42, 434);
      ctx.lineTo(cx - 37, 218); ctx.lineTo(cx - 43, 324); ctx.lineTo(cx - 60, 322);
      ctx.lineTo(cx - 48, 140); ctx.closePath(); ctx.fill();
    } else {
      // Áo dài nữ cổ trụ, tay dài thon, chiết eo, tà dài thướt tha xẻ tà 2 bên
      const flapW = kind === 'bride' ? 62 : 48;
      const flapY = kind === 'bride' ? 536 : 514;
      ctx.beginPath();
      ctx.moveTo(cx - 13, 122); ctx.lineTo(cx + 13, 122); ctx.lineTo(cx + 38, 142);
      ctx.lineTo(cx + 52, 318); ctx.lineTo(cx + 38, 320); ctx.lineTo(cx + 28, 212);
      ctx.quadraticCurveTo(cx + 22, 248, cx + 26, 266);
      ctx.bezierCurveTo(cx + 42, 358, cx + flapW, 452, cx + flapW, flapY);
      ctx.quadraticCurveTo(cx, flapY + 12, cx - flapW, flapY);
      ctx.bezierCurveTo(cx - flapW, 452, cx - 42, 358, cx - 26, 266);
      ctx.quadraticCurveTo(cx - 22, 248, cx - 28, 212);
      ctx.lineTo(cx - 38, 320); ctx.lineTo(cx - 52, 318); ctx.lineTo(cx - 38, 142);
      ctx.closePath(); ctx.fill();
    }
    ctx.shadowColor = 'transparent';
    // Cổ trụ áo dài viền vàng ánh kim
    ctx.fillStyle = metalGrad(ctx, cx - 16, 118, cx + 16, 134, c2);
    rrect(ctx, cx - (isMale ? 16 : 13), 118, isMale ? 32 : 26, 13, 3); ctx.fill();
    // Hoa văn thêu nổi đặc trưng áo dài cưới Việt Nam
    if (kind === 'bride') {
      // Họa tiết hoa sen & chim phượng ánh kim dọc ngực & tà
      drawLotus(ctx, cx, 204, 18, mixHex(c2, '#FFF5CC', 0.45), c2);
      ctx.strokeStyle = rgbaHex(c2Light, 0.72); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cx, 224); ctx.quadraticCurveTo(cx + 16, 320, cx - 6, 468); ctx.stroke();
      for (const [fx, fy] of [[cx + 10, 312], [cx - 8, 396], [cx + 8, 462]]) drawSpark(ctx, fx, fy, 5.5, c2Light);
      // Viền gấu tà ánh vàng
      ctx.strokeStyle = metalGrad(ctx, cx - 56, 520, cx + 56, 540, c2); ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx - 56, 530); ctx.quadraticCurveTo(cx, 542, cx + 56, 530); ctx.stroke();
    } else if (kind === 'groom') {
      // Huy hiệu tròn chữ 囍 / rồng ẩn ép kim trước ngực chú rể
      ctx.strokeStyle = metalGrad(ctx, cx - 24, 174, cx + 24, 222, c2); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, 198, 22, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = mixHex(c2, '#FFF3C4', 0.45); ctx.font = HY_FONT(22); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('囍', cx, 200);
      ctx.strokeStyle = rgbaHex(c2Light, 0.55); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - 40, 426); ctx.lineTo(cx + 40, 426); ctx.stroke();
    } else {
      // Khuy tàu & đường thêu nhẹ cho đội bê tráp
      ctx.strokeStyle = rgbaHex(c2Light, 0.65); ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(cx + 6, 134); ctx.quadraticCurveTo(cx + 22, 162, cx + 24, 212); ctx.stroke();
      if (!isMale) drawSpark(ctx, cx, 210, 5, c2Light);
    }
    ctx.restore();
  };

  const drawGown = (cx, col, sashCol, style) => {
    const sh = mixHex(col, '#1E110E', 0.34), hi = mixHex(col, '#FFFFFF', 0.42);
    ctx.save();
    ctx.fillStyle = 'rgba(26,16,12,0.18)';
    ctx.beginPath(); ctx.ellipse(cx, 548, style === 'maxi' ? 76 : 58, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = metalGrad(ctx, cx - 20, 90, cx + 20, 125, c2); ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(cx, 98, 9, Math.PI, 0); ctx.lineTo(cx + 9, 108); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 107); ctx.lineTo(cx - 44, 135); ctx.moveTo(cx, 107); ctx.lineTo(cx + 44, 135); ctx.stroke();
    ctx.shadowColor = 'rgba(24,14,10,0.22)'; ctx.shadowBlur = 22; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 10;
    const skirtW = style === 'maxi' ? 76 : style === 'slip' ? 52 : 66;
    const hemY = style === 'slip' ? 526 : 546;
    const bodG = ctx.createLinearGradient(cx - 34, 140, cx + 34, 240);
    bodG.addColorStop(0, sh); bodG.addColorStop(0.36, hi); bodG.addColorStop(0.7, col); bodG.addColorStop(1, sh);
    ctx.fillStyle = bodG;
    ctx.beginPath();
    if (style === 'maxi') { ctx.moveTo(cx - 28, 152); ctx.quadraticCurveTo(cx - 14, 136, cx, 154); ctx.quadraticCurveTo(cx + 14, 136, cx + 28, 152); }
    else { ctx.moveTo(cx - 28, 146); ctx.quadraticCurveTo(cx, 174, cx + 28, 146); }
    ctx.lineTo(cx + 24, 248); ctx.lineTo(cx - 24, 248); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = mixHex(col, '#241410', 0.25); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx - 24, 148); ctx.lineTo(cx - 22, 124); ctx.moveTo(cx + 24, 148); ctx.lineTo(cx + 22, 124); ctx.stroke();
    const skG = ctx.createLinearGradient(cx - skirtW, 248, cx + skirtW, hemY);
    skG.addColorStop(0, sh); skG.addColorStop(0.3, hi); skG.addColorStop(0.65, col); skG.addColorStop(1, sh);
    ctx.fillStyle = skG;
    ctx.beginPath(); ctx.moveTo(cx - 24, 248); ctx.lineTo(cx + 24, 248);
    ctx.bezierCurveTo(cx + 42, 340, cx + skirtW * 0.96, 440, cx + skirtW, hemY);
    ctx.quadraticCurveTo(cx, hemY + 14, cx - skirtW, hemY);
    ctx.bezierCurveTo(cx - skirtW * 0.96, 440, cx - 42, 340, cx - 24, 248); ctx.closePath(); ctx.fill();
    ctx.shadowColor = 'transparent';
    const pleats = style === 'slip' ? 4 : 7;
    for (let i = 1; i < pleats; i++) {
      const t = i / pleats, tx = cx - 22 + t * 44, bx = cx - skirtW * 0.92 + t * skirtW * 1.84;
      const pg = ctx.createLinearGradient(bx - 12, 0, bx + 12, 0);
      pg.addColorStop(0, rgbaHex(sh, 0.36)); pg.addColorStop(0.5, rgbaHex(hi, 0.34)); pg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.strokeStyle = pg; ctx.lineWidth = style === 'slip' ? 14 : 10;
      ctx.beginPath(); ctx.moveTo(tx, 250); ctx.quadraticCurveTo((tx + bx) / 2, 390, bx, hemY + 4); ctx.stroke();
    }
    const sG = ctx.createLinearGradient(cx - 26, 240, cx + 26, 256);
    sG.addColorStop(0, mixHex(sashCol, '#1C0E0A', 0.25)); sG.addColorStop(0.45, mixHex(sashCol, '#FFF8EE', 0.32)); sG.addColorStop(1, sashCol);
    ctx.fillStyle = sG; rrect(ctx, cx - 26, 241, 52, 13, 4); ctx.fill();
    ctx.restore();
  };

  const drawSuit = (cx, col, tieCol) => {
    const sh = mixHex(col, '#0C0808', 0.38), hi = mixHex(col, '#FFFFFF', 0.26);
    ctx.save();
    ctx.fillStyle = 'rgba(26,16,12,0.18)'; ctx.beginPath(); ctx.ellipse(cx, 548, 56, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = metalGrad(ctx, cx - 20, 90, cx + 20, 125, c2); ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(cx, 98, 9, Math.PI, 0); ctx.lineTo(cx + 9, 108); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 107); ctx.lineTo(cx - 46, 135); ctx.moveTo(cx, 107); ctx.lineTo(cx + 46, 135); ctx.stroke();
    ctx.shadowColor = 'rgba(22,14,10,0.25)'; ctx.shadowBlur = 22; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 10;
    const ptG = ctx.createLinearGradient(cx - 38, 330, cx + 38, 546);
    ptG.addColorStop(0, sh); ptG.addColorStop(0.4, col); ptG.addColorStop(1, sh);
    ctx.fillStyle = ptG;
    ctx.beginPath(); ctx.moveTo(cx - 36, 326); ctx.lineTo(cx + 36, 326); ctx.lineTo(cx + 30, 544); ctx.lineTo(cx + 6, 544);
    ctx.lineTo(cx, 386); ctx.lineTo(cx - 6, 544); ctx.lineTo(cx - 30, 544); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgbaHex(hi, 0.28); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx - 18, 344); ctx.lineTo(cx - 18, 540); ctx.moveTo(cx + 18, 344); ctx.lineTo(cx + 18, 540); ctx.stroke();
    const jkG = ctx.createLinearGradient(cx - 56, 130, cx + 56, 340);
    jkG.addColorStop(0, sh); jkG.addColorStop(0.35, hi); jkG.addColorStop(0.68, col); jkG.addColorStop(1, sh);
    ctx.fillStyle = jkG;
    ctx.beginPath(); ctx.moveTo(cx - 48, 136); ctx.quadraticCurveTo(cx, 122, cx + 48, 136);
    ctx.lineTo(cx + 62, 332); ctx.lineTo(cx + 42, 334); ctx.lineTo(cx + 38, 224);
    ctx.lineTo(cx + 38, 346); ctx.lineTo(cx + 2, 340); ctx.lineTo(cx, 330); ctx.lineTo(cx - 2, 340);
    ctx.lineTo(cx - 38, 346); ctx.lineTo(cx - 38, 224); ctx.lineTo(cx - 42, 334); ctx.lineTo(cx - 62, 332); ctx.closePath(); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(cx - 20, 130); ctx.lineTo(cx + 20, 130); ctx.lineTo(cx, 232); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mixHex(col, '#0B0707', 0.28);
    ctx.beginPath(); ctx.moveTo(cx - 20, 130); ctx.lineTo(cx - 34, 178); ctx.lineTo(cx - 2, 236); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 20, 130); ctx.lineTo(cx + 34, 178); ctx.lineTo(cx + 2, 236); ctx.closePath(); ctx.fill();
    ctx.fillStyle = tieCol;
    ctx.beginPath(); ctx.moveTo(cx - 6, 134); ctx.lineTo(cx + 6, 134); ctx.lineTo(cx + 8, 218); ctx.lineTo(cx, 232); ctx.lineTo(cx - 8, 218); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 15, 198); ctx.lineTo(cx + 31, 194); ctx.lineTo(cx + 29, 204); ctx.lineTo(cx + 15, 204); ctx.closePath(); ctx.fill();
    drawGardenRose(ctx, cx - 22, 182, 8.5, tieCol, rng);
    ctx.fillStyle = metalGrad(ctx, cx - 5, 250, cx + 5, 290, c2);
    ctx.beginPath(); ctx.arc(cx, 256, 3.6, 0, Math.PI * 2); ctx.arc(cx, 286, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  let dressHotspots = [];
  if (activeTpl === 'aodai') {
    // Đôi Áo dài ăn hỏi cô dâu chú rể + Đôi Áo dài bê tráp nam-nữ
    drawAoDai(174, c1, c0Soft, 'bride');
    drawAoDai(346, c1, c3, 'groom');
    drawAoDai(516, c0Soft, c2, 'bridesmaid');
    drawAoDai(674, c2, c3, 'groomsman');
    // Chữ 囍 mờ nghệ thuật phía sau hốc vòm
    ctx.save(); ctx.globalAlpha = 0.08; ctx.fillStyle = c1; ctx.font = HY_FONT(220); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('囍', 426, 260); ctx.restore();
    dressHotspots = [
      { x: 174, y: 240, ci: 1, title: 'Áo dài cô dâu & Mấn ngọc', desc: 'Áo dài gấm lụa phối mấn đội đầu & hoa sen thêu vàng chuẩn lễ ăn hỏi.' },
      { x: 346, y: 220, ci: 1, title: 'Áo dài gấm chú rể', desc: 'Đồng bộ sắc màu với cô dâu, thêu chữ 囍 ánh kim nổi bật.' },
      { x: 516, y: 270, ci: 0, title: 'Áo dài đội bê tráp', desc: 'Tông sáng dịu tôn nhân vật chính, chụp ảnh hai họ siêu hài hoà.' },
      { x: 908, y: 286, ci: 1, title: 'Bó hoa sen / hoa hồng cầm tay', desc: 'Bó hoa cưới buộc ruy băng lụa kết nối tất cả sắc màu chủ đạo.' },
    ];
  } else if (activeTpl === 'betrap') {
    // Đội hình 5 trang phục bê tráp & phù dâu – phù rể
    drawAoDai(142, c0Soft, c2, 'bridesmaid');
    drawGown(290, c1, c2Light, 'maxi');
    drawAoDai(442, c2, c0Soft, 'bridesmaid');
    drawAoDai(588, c0Soft, c3, 'groomsman');
    drawSuit(732, c3, c1);
    dressHotspots = [
      { x: 142, y: 270, ci: 0, title: 'Áo dài bê tráp nữ', desc: 'Màu nền nhẹ nhàng tươi sáng, chụp ảnh ngoài trời cực ăn ảnh.' },
      { x: 290, y: 280, ci: 1, title: 'Đầm phù dâu / Khách nữ', desc: 'Sắc nhấn chủ đạo tạo điểm hút mắt cho bức hình tập thể.' },
      { x: 732, y: 240, ci: 3, title: 'Vest phù rể / Khách nam', desc: 'Màu trầm lịch lãm phối cà vạt & hoa cài áo cùng tông hoa cưới.' },
    ];
  } else {
    // Váy cưới & Dresscode tiệc tối
    drawGown(176, c0Soft, c2, 'gown');
    drawGown(352, c1, c2Light, 'maxi');
    drawGown(512, c2, c0Soft, 'slip');
    drawSuit(676, c3, c1);
    dressHotspots = [
      { x: 176, y: 280, ci: 0, title: 'Váy cưới cô dâu', desc: 'Sắc ngọc trai/kem tôn da sáng bừng dưới ánh đèn sảnh tiệc tối.' },
      { x: 352, y: 290, ci: 1, title: 'Đầm dạ hội Dresscode', desc: 'Khách nữ diện màu nhấn & vàng champagne lên ảnh cực sang trọng.' },
      { x: 676, y: 230, ci: 3, title: 'Vest chú rể cài hoa ngực', desc: 'Tông trầm tạo chiều sâu, nhấn bằng cà vạt & hoa hồng cùng màu cưới.' },
      { x: 908, y: 286, ci: 1, title: 'Bó hoa cưới cầm tay', desc: 'Kết hợp đủ 4 tông màu bảng màu với dải ruy băng lụa thướt tha.' },
    ];
  }

  // Bục đá marble bên phải đặt Bó hoa cưới cầm tay lộng lẫy + ruy băng lụa rủ
  ctx.save();
  ctx.fillStyle = 'rgba(26,16,12,0.2)';
  ctx.beginPath(); ctx.ellipse(908, 556, 98, 16, 0, 0, Math.PI * 2); ctx.fill();
  const plinG = ctx.createLinearGradient(824, 380, 992, 554);
  plinG.addColorStop(0, '#FFFFFF'); plinG.addColorStop(0.45, '#F5EFE7'); plinG.addColorStop(1, '#DED5C8');
  ctx.fillStyle = plinG; rrect(ctx, 826, 388, 164, 166, 8); ctx.fill();
  ctx.strokeStyle = rgbaHex(c2, 0.45); ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(826, 404); ctx.lineTo(990, 404); ctx.stroke();
  ctx.fillStyle = mixHex(c2, '#FFF7EA', 0.25);
  ctx.beginPath(); ctx.moveTo(892, 326); ctx.lineTo(878, 412); ctx.lineTo(938, 412); ctx.lineTo(924, 326); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = c1; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(902, 362); ctx.bezierCurveTo(868, 422, 888, 476, 858, 534); ctx.stroke();
  ctx.strokeStyle = c2; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(914, 362); ctx.bezierCurveTo(946, 428, 922, 482, 956, 536); ctx.stroke();
  ctx.restore();
  if (activeTpl === 'aodai') {
    drawFloralCloud(ctx, 908, 286, 108, 92, cols, 404, 1.2);
    drawLotus(ctx, 908, 258, 36, c1, c2, rng);
    drawLotus(ctx, 864, 294, 28, c0Soft, c2, rng);
    drawLotus(ctx, 952, 294, 28, c0Soft, c2, rng);
  } else {
    drawFloralCloud(ctx, 908, 286, 114, 96, cols, 404, 1.48);
  }

  // Dải nhãn màu Dresscode tinh tế phía dưới sàn
  const pillCount = Math.min(cs.length, 5);
  const pillW = 178, pillGap = 16;
  const totalW = pillCount * pillW + (pillCount - 1) * pillGap;
  const startX = (W - totalW) / 2;
  ctx.textBaseline = 'middle';
  for (let i = 0; i < pillCount; i++) {
    const px = startX + i * (pillW + pillGap), py = 598;
    ctx.save();
    ctx.shadowColor = 'rgba(24,14,10,0.12)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
    ctx.fillStyle = 'rgba(255,254,251,0.94)'; rrect(ctx, px, py, pillW, 44, 22); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = rgbaHex(c2, 0.38); ctx.lineWidth = 1.2; rrect(ctx, px, py, pillW, 44, 22); ctx.stroke();
    ctx.fillStyle = cs[i].hex; ctx.beginPath(); ctx.arc(px + 24, py + 22, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(36,28,26,0.18)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = '#271F1C'; ctx.textAlign = 'left'; ctx.font = FB(600, 15);
    ctx.fillText((cs[i].label || 'Màu ' + (i + 1)).slice(0, 14), px + 46, py + 23);
  }
  drawStageMoodLighting(ctx, W, H, mood, c2Light);
  cv._fx = {
    flames: [], lights: [],
    shimmers: [[130, 140, 220, 520], [830, 220, 980, 360]],
    petals: true,
    hotspots: dressHotspots,
  };
}

const PAL_TPLS = {
  stage: [
    ['vom', 'Vòm hoa sảnh tiệc', 'Tiệc nhà hàng: vòm 3D, đèn chùm pha lê, lối đi gương, tháp ly & bánh cưới'],
    ['songhy', 'Gia tiên miền Bắc', 'Phòng gia tiên: phông Song Hỷ 囍, đôi câu đối đỏ, đỉnh đồng & đôi hạc, tráp lễ'],
    ['rap', 'Rạp cưới miền Bắc', 'Rạp khung không gian: cổng hoa biển LED, trần lụa đèn chùm, bàn cỗ tròn & thảm đỏ'],
    ['anhoi', 'Lễ ăn hỏi & Tráp', 'Đón đoàn nhà trai: phông vòm gấm chữ 囍, 5 tráp rồng phượng & bánh cốm Hàng Than'],
  ],
  table: [
    ['mamco', 'Mâm cỗ tròn Bắc', 'Bàn cỗ tròn 10 người: khăn phủ góc, bát đũa sứ viền vàng, khăn hoa sen & thực đơn Bắc'],
    ['tiectoi', 'Bàn dài sảnh tiệc', 'Tiệc tối sang trọng: dải lụa chiffon, đĩa lót viền vàng, đũa mạ vàng & ánh nến'],
    ['bantra', 'Bàn trà ăn hỏi', 'Bàn tiếp hai họ: ấm trà men ngọc, bánh cốm xanh, bánh phu thê đỏ & hoa sen'],
  ],
  invite: [
    ['thiepsonghy', 'Song Hỷ ép kim', 'Bao thiệp đỏ ép kim chữ 囍 & dây tua rua, thiệp lót ghi ngày dương – âm lịch'],
    ['thiepmythuat', 'Thiệp vòm mỹ thuật', 'Phong bì lót họa tiết, thiệp cotton ép kim vàng, dấu sáp 3D chữ 囍 & thẻ Báo Hỷ'],
    ['thieplua', 'Thiệp lụa 2 miền', 'Thiệp buộc ruy băng lụa kẹp hoa baby, lịch Nhà Trai – Nhà Gái & thẻ Dresscode'],
  ],
  dress: [
    ['aodai', 'Áo dài ăn hỏi', 'Áo dài lụa gấm cô dâu mấn ngọc, áo dài chữ 囍 chú rể, đôi bê tráp & hoa sen'],
    ['tiectoi_dc', 'Váy cưới & Tiệc tối', 'Váy cưới cô dâu, Vest chú rể cài hoa, đầm dạ hội khách mời & bó hoa cầm tay'],
    ['betrap', 'Đội bê tráp & Phù dâu', 'Đội hình 5 trang phục phối chuẩn tỉ lệ 60–25–10–5 giúp ảnh tập thể hài hoà'],
  ],
};
const STAGE_TPLS = PAL_TPLS.stage;
function curPalTpl(sc = S.palScene || 'stage') {
  const list = PAL_TPLS[sc] || PAL_TPLS.stage;
  const saved = S.palTpls?.[sc] || (sc === 'stage' ? S.stageTpl : '');
  return list.some(t => t[0] === saved) ? saved : list[0][0];
}
function syncPalPreviewDOM() {
  const pal = getPalDraft();
  const sc = S.palScene || 'stage';
  const studio = $('#palStudio');
  if (studio) {
    studio.style.setProperty('--pal-c1', pal.colors[1]?.hex || '#BE2646');
    studio.style.setProperty('--pal-c2', pal.colors[2]?.hex || '#B89364');
  }
  const cv = $('#palSceneCv');
  if (cv) {
    drawPalSceneCanvas(cv, pal, sc, curPalTpl(sc));
    startPalCandleFx(cv, sc);
    drawStageThumbs();
  }
  const ratio = $('#palRatioBar');
  if (ratio) {
    const weights = palWeights(pal.colors.length);
    const segs = [...ratio.children];
    if (segs.length === pal.colors.length) {
      pal.colors.forEach((c, i) => {
        const seg = segs[i];
        seg.style.flex = String(weights[i] || 8);
        seg.style.background = c.hex;
        seg.style.color = isLightHex(c.hex) ? '#241c1a' : '#fff';
        const inp = seg.querySelector('input[type="color"]');
        if (inp && document.activeElement !== inp && inp.value.toLowerCase() !== c.hex.toLowerCase()) inp.value = c.hex;
        const sp = seg.querySelector('span');
        if (sp) sp.textContent = `${weights[i]}%`;
      });
    } else {
      ratio.innerHTML = pal.colors.map((c, i) => `<label class="pal-ratio-seg" style="flex:${weights[i] || 8};background:${esc(c.hex)};color:${isLightHex(c.hex) ? '#241c1a' : '#fff'}" title="Chạm để đổi ${esc(c.label || ('màu ' + (i + 1)))}"><input type="color" value="${esc(c.hex)}" data-pal-color="${i}" aria-label="Đổi ${esc(c.label || ('màu ' + (i + 1)))}"><span>${weights[i]}%</span></label>`).join('');
    }
  }
  const detDots = document.querySelectorAll('.pal-det-toggle .pal-qdots i');
  if (detDots.length === pal.colors.length) pal.colors.forEach((c, i) => { detDots[i].style.background = c.hex; });
  const pin = $('#palPinLink');
  if (pin) pin.href = pinterestUrlForPalette(pal);
  const ttl = $('#palStudioName');
  if (ttl) ttl.textContent = pal.name || 'Bảng màu ngày cưới';
  document.querySelectorAll('.pal-qchip').forEach((b, i) => b.classList.toggle('on', PALETTE_PRESETS[i]?.name === pal.name));
}
let thumbTimer = 0;
function drawStageThumbs() {
  clearTimeout(thumbTimer);
  const sc = S.palScene || 'stage';
  const queue = [...document.querySelectorAll('[data-tpl-thumb]')];
  const off = document.createElement('canvas');
  const next = () => {
    const c = queue.shift();
    if (!c || !document.body.contains(c)) return;
    drawPalSceneCanvas(off, getPalDraft(), sc, c.dataset.tplThumb);
    c.getContext('2d').drawImage(off, 0, 0, c.width, c.height);
    thumbTimer = setTimeout(next, 28);
  };
  thumbTimer = setTimeout(next, 180);
}
function setStageTpl(k) {
  const sc = S.palScene || 'stage';
  const list = PAL_TPLS[sc] || PAL_TPLS.stage;
  if (!list.some(t => t[0] === k) || k === curPalTpl(sc)) return;
  S.palTpls[sc] = k;
  if (sc === 'stage') S.stageTpl = k;
  try { localStorage['wd_' + sc + '_tpl'] = k; } catch {}
  const i = list.findIndex(t => t[0] === k);
  document.querySelectorAll('.pal-tpl').forEach(b => b.classList.toggle('on', b.dataset.stageTpl === k));
  document.querySelectorAll('.pal-dots i').forEach((d, j) => d.classList.toggle('on', j === i));
  const hint = $('#palTplHint');
  if (hint) hint.innerHTML = `${list[i][2]} · <i>vuốt ảnh để đổi mẫu</i>`;
  $('.pal-tpl.on')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  const cv = $('#palSceneCv');
  if (cv) {
    drawPalSceneCanvas(cv, getPalDraft(), sc, k);
    startPalCandleFx(cv, sc);
    if (!prefersReduced()) { cv.classList.remove('pal-swap'); void cv.offsetWidth; cv.classList.add('pal-swap'); }
  }
  playSfx('paper'); haptic(8);
}
function spawnPalCanvasBurst(nx, ny) {
  if (!FX.palBursts) FX.palBursts = [];
  const pal = getPalDraft();
  const cs = (pal.colors || []).map(c => c.hex);
  const cols = [cs[1] || '#BE2646', cs[2] || '#D4A24C', '#FFF7D6', cs[0] || '#FAF7F2', '#FF9AB5'];
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.4;
    const sp = 1.5 + Math.random() * 4;
    FX.palBursts.push({
      x: nx, y: ny, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.3,
      r: 3.2 + Math.random() * 4.5, rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 0.16,
      col: cols[i % cols.length], kind: i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'petal' : 'spark', life: 1,
    });
  }
}
function downloadPalMockup(srcCv) {
  const cv = srcCv || $('#palSceneCv');
  if (!cv) return;
  const sc = S.palScene || 'stage', tpl = curPalTpl(sc);
  const off = document.createElement('canvas');
  drawPalSceneCanvas(off, getPalDraft(), sc, tpl);
  const a = document.createElement('a');
  a.download = `gu-cuoi-${sc}-${tpl}.png`;
  a.href = off.toDataURL('image/png');
  a.click();
  playSfx('chime'); haptic(12);
  toast('Đã lưu ảnh mô phỏng gửi bên trang trí ♥');
}
function openPalFullscreen() {
  const pal = getPalDraft(), sc = S.palScene || 'stage', tpl = curPalTpl(sc);
  const list = PAL_TPLS[sc] || PAL_TPLS.stage;
  const cur = list.find(t => t[0] === tpl) || list[0];
  $('#palFsModal')?.remove();
  const wrap = document.createElement('div');
  wrap.className = 'pal-fs'; wrap.id = 'palFsModal';
  wrap.innerHTML = `<div class="pal-fs-top">
      <div><b>${esc(pal.name || 'Bảng màu ngày cưới')}</b><small>${esc(cur[1])} · Chạm ảnh để thả hoa</small></div>
      <button type="button" class="pal-st-btn" id="palFsClose" aria-label="Đóng">✕</button>
    </div>
    <div class="pal-fs-stage"><canvas id="palFsCv" width="1080" height="675"></canvas></div>
    <div class="pal-fs-acts">
      <button type="button" id="palFsNext">Đổi mẫu ›</button>
      <button type="button" class="pri" id="palFsDl">Lưu ảnh PNG ♥</button>
    </div>`;
  document.body.appendChild(wrap);
  const fcv = wrap.querySelector('#palFsCv');
  const redrawFs = () => {
    const tNow = curPalTpl(S.palScene || 'stage');
    const cNow = (PAL_TPLS[S.palScene || 'stage'] || PAL_TPLS.stage).find(t => t[0] === tNow);
    drawPalSceneCanvas(fcv, getPalDraft(), S.palScene || 'stage', tNow);
    startPalCandleFx(fcv, S.palScene || 'stage');
    wrap.querySelector('.pal-fs-top small').textContent = `${cNow[1]} · Chạm ảnh để thả hoa`;
  };
  redrawFs();
  fcv.addEventListener('pointerdown', e => {
    const r = fcv.getBoundingClientRect();
    spawnPalCanvasBurst((e.clientX - r.left) / r.width * 1080, (e.clientY - r.top) / r.height * 675);
    playSfx('heart'); haptic(10);
  });
  wrap.querySelector('#palFsNext').onclick = () => {
    const s = S.palScene || 'stage', ls = PAL_TPLS[s];
    const i = ls.findIndex(t => t[0] === curPalTpl(s));
    setStageTpl(ls[(i + 1) % ls.length][0]);
    redrawFs();
  };
  wrap.querySelector('#palFsDl').onclick = () => downloadPalMockup(fcv);
  const close = () => { wrap.remove(); const mainCv = $('#palSceneCv'); if (mainCv) startPalCandleFx(mainCv, S.palScene || 'stage'); };
  wrap.querySelector('#palFsClose').onclick = close;
  wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
}
function bindStageSwipe() {
  const st = $('#palStage');
  if (!st) return;
  let x0 = null, y0 = 0, t0 = 0;
  st.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    x0 = e.clientX; y0 = e.clientY; t0 = Date.now();
  });
  st.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0, dt = Date.now() - t0;
    x0 = null;
    if (Math.abs(dx) >= 40 && Math.abs(dx) >= Math.abs(dy) * 1.4) {
      const sc = S.palScene || 'stage', list = PAL_TPLS[sc] || PAL_TPLS.stage;
      const i = list.findIndex(t => t[0] === curPalTpl(sc));
      setStageTpl(list[(i + (dx < 0 ? 1 : -1) + list.length) % list.length][0]);
      return;
    }
    if (Math.hypot(dx, dy) < 16 && dt < 360) {
      const cv = $('#palSceneCv');
      if (cv) {
        const r = cv.getBoundingClientRect();
        spawnPalCanvasBurst((e.clientX - r.left) / r.width * 1080, (e.clientY - r.top) / r.height * 675);
        playSfx('heart'); haptic(10);
      }
    }
  });
  st.addEventListener('pointercancel', () => { x0 = null; });
}
const PAL_NOTE_TAGS = [
  'Đèn vàng ấm',
  'Hoa tươi chủ đạo',
  'Nhiều lá xanh tự nhiên',
  'Lụa rủ & nến trụ',
  'Hạn chế kim tuyến',
  'Phong cách tối giản',
];
function palWeights(n) {
  return n === 3 ? [60, 28, 12] : n === 5 ? [52, 22, 12, 8, 6] : [60, 25, 10, 5];
}
function hasPalNoteTag(note, tag) {
  return String(note || '').toLowerCase().includes(tag.toLowerCase());
}
function autoGrowPalNote(ta) {
  if (!ta) return;
  ta.style.height = 'auto';
  ta.style.height = Math.max(66, Math.min(200, ta.scrollHeight)) + 'px';
}
function syncPalNoteTags(note) {
  document.querySelectorAll('[data-pal-tag]').forEach(b => {
    const tag = b.dataset.palTag;
    const on = hasPalNoteTag(note, tag);
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.textContent = (on ? '✓ ' : '+ ') + tag;
  });
}
function togglePalNoteTag(tag) {
  const pal = getPalDraft();
  let cur = String(pal.note || '').trim();
  const escRe = tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(?:^|[\\s,;·•-]+)${escRe}(?=$|[\\s,;·•.])`, 'i');
  if (hasPalNoteTag(cur, tag)) {
    cur = cur.replace(re, '')
      .replace(/^[\s,;·•-]+|[\s,;·•-]+$/g, '')
      .replace(/\s*([,;·])\s*([,;·])+/g, '$1 ')
      .replace(/\s{2,}/g, ' ')
      .trim();
  } else {
    cur = cur ? `${cur.replace(/[.,;·\s]+$/, '')} · ${tag}` : tag;
  }
  pal.note = cur;
  const ta = $('[data-pal-note]');
  if (ta) { ta.value = cur; autoGrowPalNote(ta); }
  syncPalNoteTags(cur);
  haptic(6);
  schedulePalAutoSave(450);
}
function buildPalBriefText(pal) {
  const weights = palWeights(pal.colors.length);
  const wd = parseDate(cfg('ngay_cuoi'));
  const lines = [`🎨 BẢNG MÀU CƯỚI: ${pal.name || 'Bảng màu ngày cưới'}`];
  if (wd) lines.push(`📅 Ngày cưới: ${dmy(wd)} (${alStr(wd)})`);
  lines.push(...pal.colors.map((c, i) => `• ${weights[i] || 8}% — ${c.label || 'Màu ' + (i + 1)}: ${c.hex.toUpperCase()}`));
  if (pal.note && pal.note.trim()) lines.push(`📝 Ghi chú decor: ${pal.note.trim()}`);
  return lines.join('\n');
}
function paletteView() {
  const pal = getPalDraft();
  const sc = S.palScene || 'stage';
  const list = PAL_TPLS[sc] || PAL_TPLS.stage;
  const activeTpl = curPalTpl(sc);
  const activeMeta = list.find(t => t[0] === activeTpl) || list[0];
  const weights = palWeights(pal.colors.length);
  const refImgUrl = pal.refImg || palTempImg;
  const scenes = [['stage', 'Sân khấu'], ['table', 'Bàn tiệc'], ['invite', 'Thiệp mời'], ['dress', 'Trang phục']];
  const c1 = pal.colors[1]?.hex || '#BE2646', c2 = pal.colors[2]?.hex || '#B89364';
  const fsSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;
  return `<div class="pal-studio" id="palStudio" style="--pal-c1:${esc(c1)};--pal-c2:${esc(c2)}">
      <div class="pal-studio-hd">
        <div class="sp" style="min-width:0"><b id="palStudioName">${esc(pal.name || 'Bảng màu ngày cưới')}</b></div>
        <div class="pal-hd-acts">
          <button type="button" class="pal-hd-btn sub" data-pal-presets-open title="Xem đủ ${PALETTE_PRESETS.length} gợi ý phối màu cưới">Đổi gu ▾</button>
          <button type="button" class="pal-hd-btn" data-pal-rotate title="Đảo vai trò màu nền / màu nhấn">↻ Đảo màu</button>
        </div>
      </div>
      <div class="pal-qstrip" id="palQStrip" aria-label="Gợi ý phối màu cưới">
        ${PALETTE_PRESETS.map((p, idx) => `<button type="button" class="pal-qchip ${pal.name === p.name ? 'on' : ''}" data-pal-preset="${idx}">
          <span class="pal-qdots" aria-hidden="true">${p.colors.slice(0, 4).map(c => `<i style="background:${esc(c.hex)}"></i>`).join('')}</span>
          <span>${esc(p.name)}</span>
        </button>`).join('')}
      </div>
      <div class="pal-stage" id="palStage">
        <canvas id="palSceneCv" width="1080" height="675"></canvas>
        <div class="pal-stage-bar">
          <button type="button" class="pal-st-btn" data-pal-fs title="Xem toàn màn hình" aria-label="Xem toàn màn hình">${fsSvg}</button>
          <button type="button" class="pal-st-btn" data-pal-snap title="Lưu ảnh mô phỏng PNG" aria-label="Lưu ảnh mô phỏng">${icon('dl', 'i xs')}</button>
        </div>
        <div class="pal-dots">${list.map(([k]) => `<i class="${activeTpl === k ? 'on' : ''}"></i>`).join('')}</div>
      </div>
      <div class="pal-scenes">
        ${scenes.map(([k, l]) => `<button type="button" class="pal-sc ${sc === k ? 'on' : ''}" data-pal-sc="${k}">${l}</button>`).join('')}
      </div>
      <div class="pal-tpls">${list.map(([k, l]) => `<button type="button" class="pal-tpl ${activeTpl === k ? 'on' : ''}" data-stage-tpl="${k}"><canvas width="216" height="135" data-tpl-thumb="${k}"></canvas><span>${esc(l)}</span></button>`).join('')}</div>
      <div class="pal-tpl-hint" id="palTplHint">${esc(activeMeta[2])} · <i>vuốt ảnh để đổi mẫu</i></div>
      <div class="pal-ratio-wrap">
        <div class="pal-ratio-top">
          <span>Tỉ lệ màu · chạm ô để đổi màu</span>
          <span class="pal-ratio-meta"><b>${pal.colors.length} sắc màu</b>${pal.colors.length < 5 ? `<button type="button" class="pal-add-mini" data-pal-add title="Thêm màu phụ">+ Thêm</button>` : ''}</span>
        </div>
        <div class="pal-ratio-bar" id="palRatioBar">${pal.colors.map((c, i) => `<label class="pal-ratio-seg" style="flex:${weights[i] || 8};background:${esc(c.hex)};color:${isLightHex(c.hex) ? '#241c1a' : '#fff'}" title="Chạm để đổi ${esc(c.label || ('màu ' + (i + 1)))}"><input type="color" value="${esc(c.hex)}" data-pal-color="${i}" aria-label="Đổi ${esc(c.label || ('màu ' + (i + 1)))}"><span>${weights[i]}%</span></label>`).join('')}</div>
      </div>
      <div class="pal-tools">
        <input type="file" accept="image/*" id="palImgFile" hidden>
        <button type="button" class="btn o" data-pal-extract>${icon('cam', 'i s')}Lấy màu từ ảnh</button>
        <button type="button" class="btn" data-pal-dresscard>${icon('dl', 'i s')}Thẻ Dresscode PNG</button>
      </div>
      <a class="pal-pin-btn" id="palPinLink" href="${esc(pinterestUrlForPalette(pal))}" target="_blank" rel="noopener">${icon('link', 'i xs')}Xem ảnh cưới thật trên Pinterest ↗</a>
      ${refImgUrl ? `<div class="pal-ref-box">
        <button type="button" class="pal-ref-thumb" data-pal-refview aria-label="Xem ảnh cảm hứng">${refImgUrl.startsWith('data:') ? `<img src="${refImgUrl}" alt="">` : imgTag(refImgUrl)}</button>
        <div class="sp" style="min-width:0">
          <b style="display:block;font-size:12.5px;color:#241c1a">Ảnh cảm hứng bảng màu</b>
          <small style="font-size:11.5px;color:var(--ink3)">${pal.refImg ? 'Đã lưu đồng bộ hai máy ♥' : 'Đang xem thử trên máy này'}</small>
          <div class="pal-ref-acts">
            ${!pal.refImg && palTempImg ? `<button type="button" class="pill g sm" data-pal-refsave>Lưu lên Drive</button>` : ''}
            <button type="button" class="pill sm" data-pal-refclr>Bỏ ảnh</button>
          </div>
        </div>
      </div>` : ''}
    </div>
    <div class="card pal-note-card">
      <div class="row">
        <b class="sp pal-note-ttl">Ghi chú &amp; gửi bên trang trí</b>
        <span class="pal-save-st" id="palSaveSt">✓ Đã tự lưu</span>
      </div>
      <div class="pal-field">
        <label for="palNameIn">Tên concept</label>
        <input id="palNameIn" type="text" value="${esc(pal.name)}" data-pal-name placeholder="Vd: Ngọc trai & Đỏ nhung…">
      </div>
      <div class="pal-field">
        <label for="palNoteIn">Ghi chú cho bên trang trí / hoa cưới</label>
        <textarea id="palNoteIn" data-pal-note placeholder="Vd: Hoa hồng kem + lá bạc, ánh đèn vàng ấm, hạn chế kim tuyến…">${esc(pal.note || '')}</textarea>
        <div class="pal-tags" aria-label="Gợi ý dặn bên trang trí">
          ${PAL_NOTE_TAGS.map(t => {
            const on = hasPalNoteTag(pal.note, t);
            return `<button type="button" class="pal-tag ${on ? 'on' : ''}" data-pal-tag="${esc(t)}" aria-pressed="${on ? 'true' : 'false'}">${on ? '✓ ' : '+ '}${esc(t)}</button>`;
          }).join('')}
        </div>
      </div>
      <button type="button" class="pal-det-toggle ${S.palDetOpen ? 'on' : ''}" data-pal-det-toggle aria-expanded="${S.palDetOpen ? 'true' : 'false'}">
        <span class="pal-qdots" aria-hidden="true">${pal.colors.map(c => `<i style="background:${esc(c.hex)}"></i>`).join('')}</span>
        <span class="sp">Chỉnh tên màu, thứ tự &amp; copy HEX</span>
        <span class="pal-det-chev">${S.palDetOpen ? '▴' : '▾'}</span>
      </button>
      ${S.palDetOpen ? `<div class="pal-rows">
        ${pal.colors.map((c, idx) => `<div class="pal-row">
          <label class="pal-row-sw" data-pal-row-sw="${idx}" style="background:${esc(c.hex)}" title="Chạm để đổi màu">
            <input type="color" value="${esc(c.hex)}" data-pal-color="${idx}" aria-label="Chọn màu ${idx + 1}">
          </label>
          <div class="pal-row-mid">
            <span class="pal-row-role">${esc(PAL_ROLES[idx] || 'Sắc màu')}</span>
            <input type="text" value="${esc(c.label)}" data-pal-lbl="${idx}" placeholder="Vd: Màu hoa, Dresscode…">
          </div>
          <button type="button" class="pal-row-hex" data-copy-hex="${esc(c.hex)}" data-pal-hex-lbl="${idx}" title="Chạm để copy mã màu">${esc(c.hex.toUpperCase())}</button>
          <div class="pal-row-acts">
            ${idx > 0 ? `<button type="button" class="pal-sw-mv" data-pal-mv="${idx}" title="Đẩy màu này lên ưu tiên cao hơn" aria-label="Đẩy lên">↑</button>` : ''}
            ${pal.colors.length > 3 ? `<button type="button" class="pal-row-del" data-pal-del="${idx}" title="Bỏ màu này" aria-label="Bỏ màu">✕</button>` : ''}
          </div>
        </div>`).join('')}
        ${pal.colors.length < 5 ? `<button type="button" class="pal-row-add" data-pal-add>+ Thêm màu phụ (tối đa 5 màu)</button>` : ''}
      </div>` : ''}
      <div class="pal-note-ft">
        <button type="button" class="btn" data-pal-copy>${icon('copy', 'i s')}Copy gửi Zalo</button>
        <button type="button" class="btn o" data-pal-share title="Chia sẻ nhanh qua Zalo / Messenger">${icon('share', 'i s')}Chia sẻ</button>
      </div>
    </div>`;
}
function openPalPresetsSheet() {
  const pal = getPalDraft();
  openSheet(`<form><div class="hdl"></div>
    <div class="row">
      <b class="sp sh-t">Gợi ý phối màu cưới (${PALETTE_PRESETS.length})</b>
      <button type="button" class="pal-hd-btn sub" data-pal-surprise title="Chọn ngẫu nhiên một gu màu">Ngẫu nhiên</button>
      <button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button>
    </div>
    <div class="pal-sh-sub">Chạm một bảng màu để xem thử ngay trên sân khấu, bàn tiệc &amp; thiệp mời.</div>
    <div class="pal-presets">
      ${PALETTE_PRESETS.map((p, idx) => `<button type="button" class="pal-preset ${pal.name === p.name ? 'on' : ''}" data-pal-preset="${idx}">
        <div class="pal-preset-bars">${p.colors.map(c => `<i style="background:${esc(c.hex)}"></i>`).join('')}</div>
        <b>${esc(p.name)}</b>
        <small>${esc(p.note)}</small>
      </button>`).join('')}
    </div>
  </form>`);
}

// Xuất ảnh Thẻ Dresscode ngày cưới (PNG 4:5 hoặc Story 9:16) gửi bạn bè / khách mời
function drawDresscodeCanvas(cv, opt) {
  const W = 1080, H = opt.ratio === 'story' ? 1920 : 1350;
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const isStory = opt.ratio === 'story';
  const cs = opt.pal.colors || [];
  const c0 = cs[0]?.hex || '#FAF7F2';
  const c1 = cs[1]?.hex || '#BE2646';
  const c2 = cs[2]?.hex || '#B89364';
  const c3 = cs[3]?.hex || '#3D2C28';
  const darkBg = !isLightHex(c0);
  const paper1 = darkBg ? '#FDF9F2' : mixHex(c0, '#FFFFFF', 0.42);
  const paper2 = darkBg ? '#F4ECE0' : mixHex(c0, c2, 0.14);
  const ink = isLightHex(c3) ? '#261D1A' : c3;
  const accent = isLightHex(c1) ? mixHex(c1, '#5A1A26', 0.45) : c1;
  const gold = isLightHex(c2) ? mixHex(c2, '#7A5B36', 0.35) : c2;
  const mute = mixHex(ink, paper1, 0.38);
  const FS = (w, s, it = false) => `${it ? 'italic ' : ''}${w} ${s}px "Playfair Display",Georgia,serif`;
  const FB = (w, s) => `${w} ${s}px "Be Vietnam Pro",system-ui,sans-serif`;

  // Nền giấy lụa + vân mịn
  const g = ctx.createLinearGradient(0, 0, W * 0.85, H);
  g.addColorStop(0, paper1); g.addColorStop(1, paper2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const grain = getStoryGrain(ctx, false);
  if (grain) { ctx.fillStyle = grain; ctx.fillRect(0, 0, W, H); }

  // Cành lá & khung viền vàng 2 lớp
  drawBotanicalSprig(ctx, 24, 24, isStory ? 1.1 : 0.9, false, false, gold, 0.3);
  drawBotanicalSprig(ctx, W - 24, 24, isStory ? 1.1 : 0.9, true, false, gold, 0.22);
  drawBotanicalSprig(ctx, W - 24, H - 24, isStory ? 1.1 : 0.9, true, true, gold, 0.3);
  drawBotanicalSprig(ctx, 24, H - 24, isStory ? 1.1 : 0.9, false, true, gold, 0.22);

  ctx.strokeStyle = mixHex(gold, paper1, 0.35); ctx.lineWidth = 2.4;
  if (isStory) archPath(ctx, 64, 68, W - 128, H - 136, 476, 36);
  else rrect(ctx, 52, 52, W - 104, H - 104, 42);
  ctx.stroke();
  ctx.strokeStyle = mixHex(gold, paper1, 0.58); ctx.lineWidth = 1.3;
  if (isStory) archPath(ctx, 82, 86, W - 164, H - 172, 458, 26);
  else rrect(ctx, 68, 68, W - 136, H - 136, 32);
  ctx.stroke();

  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const topY = isStory ? 236 : 158;
  drawRingsEmblem(ctx, W / 2, topY, isStory ? 34 : 28, gold, gold);

  const eyeY = topY + (isStory ? 76 : 58);
  ctx.fillStyle = mute;
  ctx.font = FB(700, isStory ? 23 : 20);
  drawTrackedText(ctx, 'WEDDING DRESSCODE', W / 2, eyeY, isStory ? 8 : 6.5);

  const titleY = eyeY + (isStory ? 90 : 70);
  ctx.fillStyle = accent;
  ctx.font = FS(600, isStory ? 74 : 60, true);
  ctx.fillText('Gợi ý trang phục', W / 2, titleY);

  const nameY = titleY + (isStory ? 86 : 66);
  if (opt.names) {
    ctx.fillStyle = ink;
    ctx.font = FS(500, isStory ? 44 : 36, false);
    ctx.fillText(opt.names.trim(), W / 2, nameY);
  }
  const dateY = nameY + (opt.names ? (isStory ? 56 : 44) : 10);
  if (opt.dateTxt) {
    ctx.fillStyle = mute;
    ctx.font = FB(500, isStory ? 27 : 23);
    ctx.fillText(opt.dateTxt, W / 2, dateY);
  }

  // Vẽ minh họa váy & vest mini theo tone màu
  const silY = dateY + (isStory ? 136 : 94);
  const drawMiniDress = (cx, cy, sc, col) => {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
    ctx.fillStyle = col;
    ctx.strokeStyle = 'rgba(36,28,26,0.16)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-14, -42); ctx.quadraticCurveTo(0, -48, 14, -42);
    ctx.lineTo(18, -8); ctx.lineTo(36, 62); ctx.quadraticCurveTo(0, 72, -36, 62);
    ctx.lineTo(-18, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = gold; ctx.fillRect(-18, -10, 36, 6);
    ctx.restore();
  };
  const drawMiniSuit = (cx, cy, sc, col, tieCol) => {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
    ctx.fillStyle = col;
    ctx.strokeStyle = 'rgba(36,28,26,0.18)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-22, -44); ctx.quadraticCurveTo(0, -50, 22, -44);
    ctx.lineTo(25, 10); ctx.lineTo(16, 66); ctx.lineTo(3, 66); ctx.lineTo(0, 20);
    ctx.lineTo(-3, 66); ctx.lineTo(-16, 66); ctx.lineTo(-25, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.moveTo(-8, -44); ctx.lineTo(8, -44); ctx.lineTo(0, -18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = tieCol;
    ctx.beginPath(); ctx.moveTo(-3, -40); ctx.lineTo(3, -40); ctx.lineTo(4, -20); ctx.lineTo(0, -14); ctx.lineTo(-4, -20); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  const sc = isStory ? 1.45 : 1.15;
  drawMiniDress(W / 2 - (isStory ? 148 : 118), silY, sc, c1);
  drawMiniDress(W / 2 - (isStory ? 44 : 36), silY, sc * 0.94, c2);
  drawMiniSuit(W / 2 + (isStory ? 60 : 48), silY, sc, c3, c1);
  drawMiniDress(W / 2 + (isStory ? 158 : 126), silY, sc * 0.92, c0);

  // Dải vòng tròn sắc màu lớn + tên màu bên dưới
  const swY = silY + (isStory ? 278 : 204);
  const n = cs.length;
  const swR = n >= 5 ? (isStory ? 74 : 66) : (isStory ? 88 : 78);
  const gap = n >= 5 ? (isStory ? 176 : 166) : (isStory ? 210 : 196);
  const startX = W / 2 - ((n - 1) * gap) / 2;
  cs.forEach((c, idx) => {
    const cx = startX + idx * gap;
    ctx.save();
    ctx.shadowColor = 'rgba(36,24,20,0.16)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
    ctx.fillStyle = c.hex;
    ctx.beginPath(); ctx.arc(cx, swY, swR, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Ánh lụa mềm trên vòng tròn
    const hl = ctx.createRadialGradient(cx - swR * 0.3, swY - swR * 0.3, swR * 0.1, cx, swY, swR);
    hl.addColorStop(0, 'rgba(255,255,255,0.32)'); hl.addColorStop(1, 'rgba(0,0,0,0.06)');
    ctx.fillStyle = hl; ctx.beginPath(); ctx.arc(cx, swY, swR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, swY, swR, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = mixHex(gold, paper1, 0.3); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, swY, swR + 7, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = ink;
    ctx.font = FB(600, isStory ? 25 : 22);
    ctx.fillText((c.label || 'Màu ' + (idx + 1)).slice(0, 15), cx, swY + swR + (isStory ? 44 : 38));
    ctx.fillStyle = mute;
    ctx.font = FB(500, isStory ? 19 : 17);
    ctx.fillText(c.hex.toUpperCase(), cx, swY + swR + (isStory ? 74 : 64));
  });

  // Đường phân cách + lời nhắn cho khách mời
  const divY = swY + swR + (isStory ? 156 : 122);
  ctx.strokeStyle = mixHex(gold, paper1, 0.35); ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(W / 2 - 220, divY); ctx.lineTo(W / 2 - 30, divY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(W / 2 + 30, divY); ctx.lineTo(W / 2 + 220, divY); ctx.stroke();
  drawSpark(ctx, W / 2, divY, 10, gold);

  if (opt.note) {
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.88;
    ctx.font = FS(400, isStory ? 38 : 31, true);
    drawWrapped(ctx, opt.note.trim(), W / 2, divY + (isStory ? 84 : 62), W - 210, isStory ? 54 : 44, 3);
    ctx.globalAlpha = 1;
  }

  // Dòng kết
  const footY = H - (isStory ? 128 : 96);
  ctx.fillStyle = mute;
  ctx.font = FS(400, isStory ? 27 : 22, true);
  const footTxt = opt.pal.name || 'Hẹn gặp bạn trong ngày vui của tụi mình';
  const fw = ctx.measureText(footTxt).width;
  ctx.fillText(footTxt, W / 2 + 12, footY);
  drawHeart(ctx, W / 2 - fw / 2 - 12, footY - 4, 9, accent);
}
function openDresscodeCard() {
  const pal = getPalDraft();
  const wdDate = parseDate(cfg('ngay_cuoi'));
  const dateTxt = wdDate ? `${wdDate.toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' })} · ${alStr(wdDate)}` : '';
  const presets = [
    'Rất mong cả nhà diện trang phục theo bảng màu gợi ý để tụi mình có những bức hình kỷ niệm thật rực rỡ nhé ♥',
    'Trang phục lịch sự, nhẹ nhàng theo các gam màu trên — cảm ơn bạn đã chung vui cùng chúng mình ♥',
    'Mặc thật xinh theo tone màu gợi ý để chụp ảnh thật ăn ý cùng cô dâu chú rể nha ♥',
  ];
  const opt = {
    ratio: 'feed',
    pal,
    names: localStorage.getItem('wd_story_names') || 'Phương Thảo & Công Minh',
    dateTxt,
    note: presets[0],
  };
  openSheet(`<form class="sh-wide"><div class="hdl"></div>
    <div class="row"><b class="sp sh-t">Thẻ Dresscode gửi khách mời</b><button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button></div>
    <div class="st-stage"><canvas id="dcCv"></canvas></div>
    <div class="pillbar" id="dcRatio">
      <button type="button" class="on" data-dr="feed">Thẻ gửi Zalo / Ảnh dọc (4:5)</button>
      <button type="button" data-dr="story">Story dọc (9:16)</button>
    </div>
    <label>Tên hai vợ chồng</label>
    <input type="text" id="dcNames" maxlength="40" value="${esc(opt.names)}" placeholder="Vd: Phương Thảo & Công Minh">
    <label>Lời nhắn gợi ý khách mời</label>
    <input type="text" id="dcNote" maxlength="120" value="${esc(opt.note)}">
    <div class="st-presets" id="dcPresets">${presets.map(p => `<button type="button">${esc(p)}</button>`).join('')}</div>
    <div class="qa" style="margin-top:14px">
      <button type="button" class="btn" id="dcSave">${icon('dl', 'i s')}Tải ảnh PNG</button>
      <button type="button" class="btn o" id="dcShare">${icon('share', 'i s')}Chia sẻ ngay</button>
    </div>
  </form>`);
  const cv = $('#dcCv');
  const redraw = () => drawDresscodeCanvas(cv, opt);
  document.fonts?.ready.then(redraw);
  redraw();

  $('#dcRatio').onclick = e => {
    const b = e.target.closest('[data-dr]'); if (!b) return;
    opt.ratio = b.dataset.dr;
    $('#dcRatio').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    redraw();
  };
  $('#dcNames').oninput = e => { opt.names = e.target.value; localStorage.setItem('wd_story_names', opt.names); redraw(); };
  $('#dcNote').oninput = e => { opt.note = e.target.value; redraw(); };
  $('#dcPresets').onclick = e => { const b = e.target.closest('button'); if (!b) return; opt.note = b.textContent; $('#dcNote').value = opt.note; redraw(); };

  const getFname = () => `dresscode-dam-cuoi-${opt.ratio}.png`;
  const exportBlob = () => new Promise((res, rej) => cv.toBlob(b => b ? res(b) : rej(new Error('Không tạo được ảnh')), 'image/png'));
  const dlBlob = blob => {
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = getFname(); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast('Đã lưu thẻ Dresscode ♥');
  };
  $('#dcSave').onclick = () => exportBlob().then(dlBlob).catch(e => toast('Lỗi lưu ảnh: ' + e.message, 'err'));
  $('#dcShare').onclick = async () => {
    try {
      const blob = await exportBlob();
      const file = new File([blob], getFname(), { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: 'Dresscode ngày cưới ♥' });
      else dlBlob(blob);
    } catch (e) { if (e?.name !== 'AbortError') toast('Không chia sẻ được: ' + e.message, 'err'); }
  };
}

// Playlist nhạc cưới
const MUSIC_PARTS = ['Đón khách', 'Vào lễ đường', 'Rót rượu & Cắt bánh', 'Tiệc & Giao lưu', 'Cảm ơn & Kết tiệc'];
const MUSIC_SUGGESTIONS = [
  { phan_doan: 'Đón khách', ten_bai: 'Một Nhà', ca_si: 'Da LAB', ghi_chu: 'Vui tươi, gần gũi lúc khách tới check-in' },
  { phan_doan: 'Đón khách', ten_bai: 'Nơi Này Có Anh', ca_si: 'Sơn Tùng M-TP', ghi_chu: 'Ngọt ngào, rộn ràng không khí cưới' },
  { phan_doan: 'Đón khách', ten_bai: 'Can’t Help Falling In Love', ca_si: 'Kina Grannis', ghi_chu: 'Acoustic nhẹ nhàng, sang trọng' },
  { phan_doan: 'Vào lễ đường', ten_bai: 'Ngày Đầu Tiên', ca_si: 'Đức Phúc', ghi_chu: 'Bắt đầu mở cửa lúc điệp khúc' },
  { phan_doan: 'Vào lễ đường', ten_bai: 'Lễ Đường', ca_si: 'Kai Đinh', ghi_chu: 'Lời ca siêu xúc động cho bước chân cô dâu' },
  { phan_doan: 'Vào lễ đường', ten_bai: 'A Thousand Years', ca_si: 'Christina Perri', ghi_chu: 'Kinh điển, trang trọng và lãng mạn' },
  { phan_doan: 'Vào lễ đường', ten_bai: 'Beautiful In White', ca_si: 'Shane Filan', ghi_chu: 'Nhẹ nhàng, cổ điển không bao giờ lỗi mốt' },
  { phan_doan: 'Rót rượu & Cắt bánh', ten_bai: 'Hơn Cả Yêu', ca_si: 'Đức Phúc', ghi_chu: 'Cảm xúc dâng trào lúc trao nhẫn / rót rượu' },
  { phan_doan: 'Rót rượu & Cắt bánh', ten_bai: 'Perfect', ca_si: 'Ed Sheeran', ghi_chu: 'Lãng mạn, êm dịu cho khoảnh khắc chung đôi' },
  { phan_doan: 'Tiệc & Giao lưu', ten_bai: 'Cưới Nhau Đi (Yes I Do)', ca_si: 'Bùi Anh Tuấn & Hiền Hồ', ghi_chu: 'Sôi động, vui vẻ lúc đi chúc từng bàn' },
  { phan_doan: 'Tiệc & Giao lưu', ten_bai: 'Marry You', ca_si: 'Bruno Mars', ghi_chu: 'Khuấy động không khí tiệc tối' },
  { phan_doan: 'Cảm ơn & Kết tiệc', ten_bai: 'Until I Found You', ca_si: 'Stephen Sanchez', ghi_chu: 'Ấm áp, dư âm đẹp lúc tiễn khách' },
];
function getMusic() {
  const arr = getJsonCfg('wedding_music', []);
  return Array.isArray(arr) ? arr : [];
}
function saveSong(song) {
  const list = getMusic();
  const clean = {
    id: song.id || uid(),
    phan_doan: song.phan_doan || MUSIC_PARTS[0],
    ten_bai: (song.ten_bai || '').trim(),
    ca_si: (song.ca_si || '').trim(),
    link: safeUrl(song.link || ''),
    ghi_chu: (song.ghi_chu || '').trim(),
    fav: !!song.fav,
  };
  const i = list.findIndex(x => String(x.id) === String(clean.id));
  if (i < 0) list.push(clean); else list[i] = clean;
  saveJsonCfg('wedding_music', list);
}
function delSong(id) {
  saveJsonCfg('wedding_music', getMusic().filter(x => String(x.id) !== String(id)));
}
function toggleSongFav(id, pt = null) {
  const list = getMusic();
  const s = list.find(x => String(x.id) === String(id));
  if (!s) return;
  s.fav = !s.fav;
  FX.justVoteKey = `song|${id}`;
  saveJsonCfg('wedding_music', list);
  if (s.fav) {
    playSfx('heart'); haptic(12);
    if (pt) spawnSparkBurst(pt.x, pt.y, 'heart');
    toast('Đã chốt phát bài "' + s.ten_bai + '" ♥');
  } else {
    playSfx('tap'); haptic(8);
  }
}
function songPlayUrl(s) {
  const u = safeUrl(s.link);
  return u || `https://www.youtube.com/results?search_query=${encodeURIComponent([s.ten_bai, s.ca_si].filter(Boolean).join(' '))}`;
}
function musicCard(s) {
  return `<div class="mu-card ${s.fav ? 'fav' : ''}" data-medit="${esc(s.id)}">
    <div class="mu-ic">${icon('music')}</div>
    <div class="sp" style="min-width:0">
      <div class="t">${esc(s.ten_bai || 'Chưa đặt tên bài')}</div>
      <div class="m">${esc(s.ca_si || 'Chưa ghi ca sĩ')}</div>
      <div class="meta">
        <span class="tag soft">${esc(s.phan_doan || 'Khác')}</span>
        ${s.fav ? '<span class="tag r">♥ Chốt phát</span>' : ''}
      </div>
      ${s.ghi_chu ? `<div class="ck-note">${esc(s.ghi_chu)}</div>` : ''}
    </div>
    <div class="mu-actions">
      <a class="mu-play" href="${esc(songPlayUrl(s))}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${icon('play', 'i xs')}Nghe</a>
      <button type="button" class="mu-fav ${s.fav ? 'on' : ''}${FX.justVoteKey === `song|${s.id}` ? ' pop' : ''}" data-mfav="${esc(s.id)}" aria-label="Chốt phát bài này">${s.fav ? '♥' : '♡'}</button>
    </div>
  </div>`;
}
function musicList() {
  const all = getMusic();
  const list = all.filter(s => (S.muf === 'Tất cả' ? true : S.muf === 'Chốt phát' ? s.fav : s.phan_doan === S.muf) && match(s));
  if (!list.length) {
    return all.length
      ? empty('Không có bài hát nào khớp bộ lọc')
      : `<div class="empty"><img src="${IMG('mascot/wave')}" alt="" loading="lazy">
          <b>Chưa chọn bài nhạc nào cho ngày trọng đại</b><br>
          <span style="font-size:13px">Gom sẵn nhạc đón khách, vào lễ đường, rót rượu để gửi anh MC / âm thanh nhé!</span>
          <div style="margin-top:14px"><button type="button" class="btn sm" data-msug>${icon('spark', 'i s')}Xem 12 bài nhạc cưới hay</button></div>
        </div>`;
  }
  const parts = [...new Set([...MUSIC_PARTS, ...list.map(s => s.phan_doan || 'Khác')])].filter(p => list.some(s => (s.phan_doan || 'Khác') === p));
  return parts.map(p => {
    const rows = list.filter(s => (s.phan_doan || 'Khác') === p);
    return `<h3><span>${esc(p)}</span><span>${rows.length} bài</span></h3>` + rows.map(musicCard).join('');
  }).join('');
}
function musicView() {
  const all = getMusic(), favN = all.filter(s => s.fav).length;
  const covered = MUSIC_PARTS.filter(p => all.some(s => s.phan_doan === p)).length;
  return `<div class="card hero compact"><img class="art s" src="${IMG('mic')}" alt="">
    <small>Playlist nhạc ngày cưới</small>
    <div class="big" style="font-size:30px">${all.length} <span style="font-size:16px;font-weight:600;opacity:.92">bài · ${covered}/${MUSIC_PARTS.length} phân đoạn</span></div>
    <div class="qa" style="margin-top:12px">
      <button type="button" class="btn o sm" data-msug>${icon('spark', 'i s')}Gợi ý bài hay</button>
      ${all.length ? `<button type="button" class="btn o sm" data-mcopy>${icon('copy', 'i s')}Copy gửi MC</button>` : ''}
    </div>
  </div>` +
    chips('muf', [
      ['Tất cả', `Tất cả (${all.length})`],
      ...(favN ? [['Chốt phát', `♥ Chốt phát (${favN})`]] : []),
      ...MUSIC_PARTS.map(p => [p, `${p} (${all.filter(s => s.phan_doan === p).length})`]),
    ]) +
    (all.length ? search('Tìm tên bài hát, ca sĩ, ghi chú…') : '') +
    `<div id="list">${musicList()}</div>` +
    `<button class="fab" data-mnew="${esc(MUSIC_PARTS.includes(S.muf) ? S.muf : MUSIC_PARTS[0])}" aria-label="Thêm bài hát">${icon('plus')}</button>`;
}
function openSongForm(song, isNew) {
  const s = { id: uid(), phan_doan: MUSIC_PARTS[0], ten_bai: '', ca_si: '', link: '', ghi_chu: '', fav: false, ...song };
  const sh = openSheet(`<form><div class="hdl"></div>
    <div class="row"><b class="sp sh-t">${isNew ? 'Thêm bài nhạc cưới' : 'Sửa bài nhạc'}</b><button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button></div>
    <label>Phân đoạn phát nhạc</label>
    <div class="opts" role="radiogroup">${MUSIC_PARTS.map(p => `<label><input type="radio" name="phan_doan" value="${esc(p)}" ${p === s.phan_doan ? 'checked' : ''}><span>${esc(p)}</span></label>`).join('')}</div>
    <label>Tên bài hát</label>
    <input name="ten_bai" value="${esc(s.ten_bai)}" placeholder="Vd: Ngày Đầu Tiên, A Thousand Years…">
    <label>Ca sĩ / Bản phối</label>
    <input name="ca_si" value="${esc(s.ca_si)}" placeholder="Vd: Đức Phúc, Piano cover…">
    <label>Link nghe thử (YouTube / Spotify — tuỳ chọn)</label>
    <input name="link" type="url" value="${esc(s.link)}" placeholder="Bỏ trống vẫn bấm Nghe tìm trên YouTube được">
    <label>Ghi chú cho MC / Âm thanh</label>
    <textarea name="ghi_chu" placeholder="Vd: Bắt đầu phát từ 0:45 lúc mở cửa vào lễ đường…">${esc(s.ghi_chu)}</textarea>
    <label class="st-chk" style="margin-top:12px"><input type="checkbox" name="fav" ${s.fav ? 'checked' : ''}>Đánh dấu ♥ Chốt phát bài này</label>
    <div class="ft"><button class="btn w">Lưu bài hát</button>${isNew ? '' : `<button type="button" class="btn d" data-mdel>Xoá</button>`}</div>
  </form>`);
  const form = sh.querySelector('form');
  form.onsubmit = e => {
    e.preventDefault();
    const ten = form.elements.ten_bai.value.trim();
    if (!ten) { toast('Vui lòng nhập tên bài hát', 'err'); form.elements.ten_bai.focus(); return; }
    closeSheet();
    saveSong({
      id: s.id,
      phan_doan: form.elements.phan_doan.value || MUSIC_PARTS[0],
      ten_bai: ten,
      ca_si: form.elements.ca_si.value.trim(),
      link: form.elements.link.value.trim(),
      ghi_chu: form.elements.ghi_chu.value.trim(),
      fav: form.elements.fav.checked,
    });
    toast(isNew ? 'Đã thêm vào Playlist ♥' : 'Đã lưu bài hát');
  };
  sh.querySelector('[data-mdel]')?.addEventListener('click', () => {
    openConfirm({ title: 'Xoá bài hát này?', msg: s.ten_bai ? `“${s.ten_bai}” sẽ được gỡ khỏi playlist nhạc cưới.` : 'Bài hát sẽ được gỡ khỏi playlist nhạc cưới.', okText: 'Xoá', cancelText: 'Giữ lại', danger: true, img: 'mic' }).then(ok => {
      if (!ok) return;
      const prev = { ...s };
      closeSheet();
      delSong(s.id);
      toast('Đã xoá bài hát', () => { saveSong(prev); toast('Đã khôi phục'); });
    });
  });
}
function openSongSuggestions() {
  const renderSug = () => {
    const cur = getMusic();
    const has = t => cur.some(x => x.ten_bai.toLowerCase() === t.toLowerCase());
    return MUSIC_SUGGESTIONS.map((s, idx) => `<div class="mu-sug-row">
      <div class="sp" style="min-width:0">
        <div class="t" style="font-size:14.5px">${esc(s.ten_bai)}</div>
        <div class="m" style="font-size:12.5px">${esc(s.ca_si)} · <b style="color:var(--red-d)">${esc(s.phan_doan)}</b></div>
        <div style="font-size:12px;color:var(--ink3);margin-top:2px">${esc(s.ghi_chu)}</div>
      </div>
      ${has(s.ten_bai) ? `<span class="tag g">Đã có ✓</span>` : `<button type="button" class="btn sm" data-add-sug="${idx}">+ Thêm</button>`}
    </div>`).join('');
  };
  const sh = openSheet(`<form><div class="hdl"></div>
    <div class="row"><b class="sp sh-t">Gợi ý nhạc cưới hay ♥</b><button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button></div>
    <p style="font-size:12.5px;color:var(--mute);margin:6px 0 10px">Chạm <b>+ Thêm</b> để bỏ nhanh vào Playlist của hai vợ chồng nhé.</p>
    <div id="sugList">${renderSug()}</div>
  </form>`);
  sh.querySelector('form').onclick = e => {
    const b = e.target.closest('[data-add-sug]');
    if (!b) return;
    const s = MUSIC_SUGGESTIONS[Number(b.dataset.addSug)];
    if (!s) return;
    saveSong({ ...s, id: uid(), fav: false });
    toast('Đã thêm "' + s.ten_bai + '" ♥');
    const box = $('#sugList');
    if (box) box.innerHTML = renderSug();
  };
}
