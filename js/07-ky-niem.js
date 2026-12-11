// ---------- Kỷ niệm & Gu cưới (Nhật ký, Bảng màu tiệc, Playlist nhạc cưới — đồng bộ CaiDat) ----------
function getJsonCfg(key, fallback) {
  try {
    const raw = cfg(key);
    if (!raw) return fallback;
    const v = JSON.parse(raw);
    return v ?? fallback;
  } catch { return fallback; }
}
function saveJsonCfg(key, val, silent = false) {
  save('CaiDat', { key, value: JSON.stringify(val) }, silent);
}

const DIARY_MOCS = ['Thử váy cưới', 'Chọn nhẫn', 'Gặp mặt 2 nhà', 'Chụp ảnh cưới', 'Đặt tiệc', 'Đi xem ngày', 'Hoa & Trang trí', 'Khoảnh khắc nhỏ'];
const DIARY_MOODS = ['Hạnh phúc', 'Hồi hộp', 'Xúc động', 'Cười xỉu', 'Bất ngờ', 'Thư giãn'];
function getDiary() {
  const arr = getJsonCfg('wedding_diary', []);
  return (Array.isArray(arr) ? arr : []).slice().sort((a, b) => String(b.ngay || '').localeCompare(String(a.ngay || '')));
}
function saveDiaryItem(item) {
  const list = getDiary();
  const clean = {
    id: item.id || uid(),
    ngay: item.ngay || iso(new Date()),
    moc: item.moc || 'Khoảnh khắc nhỏ',
    tieu_de: (item.tieu_de || '').trim(),
    cam_xuc: item.cam_xuc || 'Hạnh phúc',
    nguoi_viet: item.nguoi_viet || '2 Vợ chồng',
    anh: parseImgs(item.anh).join('\n'),
    noi_dung: (item.noi_dung || '').trim(),
  };
  const i = list.findIndex(x => String(x.id) === String(clean.id));
  if (i < 0) list.unshift(clean); else list[i] = clean;
  saveJsonCfg('wedding_diary', list);
}
function delDiaryItem(id) {
  const list = getDiary().filter(x => String(x.id) !== String(id));
  saveJsonCfg('wedding_diary', list);
}
function diaryCard(r) {
  const imgs = parseImgs(r.anh);
  const dt = parseDate(r.ngay);
  const dateLbl = dt ? `${dmy(dt)} · ${alStr(dt)}` : (r.ngay || 'Kỷ niệm');
  const shown = imgs.slice(0, 3), extra = Math.max(0, imgs.length - 3);
  const photoGrid = shown.length
    ? `<div class="dk-photos c${shown.length}">${shown.map((u, idx) => `<button type="button" class="dk-ph" data-lb="Diary|${esc(r.id)}|${idx}" aria-label="Xem ảnh kỷ niệm ${idx + 1}">${imgTag(u)}${idx === shown.length - 1 && extra ? `<span class="dk-ph-more">+${extra}</span>` : ''}</button>`).join('')}</div>`
    : '';
  return `<article class="dk-card" data-dedit="${esc(r.id)}">
    <div class="dk-head">
      <span class="dk-date">${icon('lich', 'i xs')}${esc(dateLbl)}</span>
      <div class="dk-badges">
        ${r.moc ? `<span class="tag soft">${esc(r.moc)}</span>` : ''}
        ${r.cam_xuc ? `<span class="tag r">♥ ${esc(r.cam_xuc)}</span>` : ''}
      </div>
    </div>
    ${photoGrid}
    <div class="dk-title">${esc(r.tieu_de || r.moc || 'Khoảnh khắc đáng nhớ')}</div>
    ${r.noi_dung ? `<div class="dk-body">${esc(r.noi_dung)}</div>` : ''}
    <div class="dk-ft">
      <span class="dk-who">${icon('user', 'i xs')}${esc(r.nguoi_viet || '2 Vợ chồng')}</span>
      ${imgs.length ? `<button type="button" class="dk-story-btn" data-dstory="${esc(imgs[0])}">${icon('cam', 'i xs')}Làm thiệp ảnh</button>` : ''}
    </div>
  </article>`;
}
function diaryList() {
  const all = getDiary();
  const list = all.filter(r => (S.df === 'Tất cả' || r.moc === S.df) && match(r));
  if (!list.length) {
    if (all.length) return empty('Chưa có kỷ niệm nào khớp bộ lọc');
    const quick = [
      ['Chọn nhẫn', 'Hôm hai vợ chồng đi chọn nhẫn cưới'],
      ['Thử váy cưới', 'Lần đầu thử váy cưới'],
      ['Gặp mặt 2 nhà', 'Buổi gặp mặt thân mật của hai gia đình'],
      ['Chụp ảnh cưới', 'Ngày chụp bộ ảnh pre-wedding'],
    ];
    return `<div class="empty"><img src="${IMG('mascot/wave')}" alt="" loading="lazy">
      <b>Cuốn nhật ký cưới của tụi mình còn trang giấy trắng ♥</b><br>
      <span style="font-size:13px">Lưu lại ảnh thật và vài dòng cảm xúc ở mỗi cột mốc đáng nhớ nhé!</span>
      <div class="dk-suggest">${quick.map(([m, t]) => `<button type="button" data-dnew="${esc(m)}|${esc(t)}">+ ${esc(m)}</button>`).join('')}</div>
    </div>`;
  }
  return `<div class="dk-tl">${list.map(diaryCard).join('')}</div>`;
}
function diaryView() {
  const all = getDiary(), imgN = sum(all, r => parseImgs(r.anh).length);
  const mocs = sortByPreferredOrder([...new Set(all.map(r => r.moc).filter(Boolean))], DIARY_MOCS);
  if (S.df !== 'Tất cả' && !mocs.includes(S.df)) S.df = 'Tất cả';
  return `<div class="card hero compact"><img class="art s" src="${IMG('heart')}" alt="">
    <small>Nhật ký chuẩn bị cưới</small>
    <div class="big" style="font-size:30px">${all.length} <span style="font-size:16px;font-weight:600;opacity:.92">khoảnh khắc · ${imgN} ảnh</span></div>
    <div style="font-size:12.5px;opacity:.9;margin-top:6px">Mỗi buổi đi chọn nhẫn, thử váy hay dạm ngõ đều đáng được giữ lại ♥</div>
  </div>` +
    (mocs.length ? chips('df', [['Tất cả', `Tất cả (${all.length})`], ...mocs.map(m => [m, `${m} (${all.filter(r => r.moc === m).length})`])]) : '') +
    (all.length ? search('Tìm tiêu đề, cảm xúc, câu chuyện…') : '') +
    `<div id="list">${diaryList()}</div>` +
    `<button class="fab" data-dnew="|" aria-label="Thêm kỷ niệm mới">${icon('plus')}</button>`;
}
function openDiaryForm(item, isNew) {
  const defWho = getRole() === 'vo' ? 'Vợ' : getRole() === 'chong' ? 'Chồng' : '2 Vợ chồng';
  const r = { id: uid(), ngay: iso(new Date()), moc: 'Khoảnh khắc nhỏ', tieu_de: '', cam_xuc: 'Hạnh phúc', nguoi_viet: defWho, anh: '', noi_dung: '', ...item };
  const sh = openSheet(`<form><div class="hdl"></div>
    <div class="row"><b class="sp sh-t">${isNew ? 'Ghi lại kỷ niệm ♥' : 'Sửa kỷ niệm'}</b><button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button></div>
    ${dateField('ngay', 'Ngày kỷ niệm', r.ngay, 'dateiso')}
    <label>Tiêu đề khoảnh khắc</label>
    <input name="tieu_de" value="${esc(r.tieu_de)}" placeholder="Vd: Lần đầu vợ mặc thử chiếc váy công chúa…">
    <label>Cột mốc</label>
    <div class="opts" role="radiogroup">${DIARY_MOCS.map(m => `<label><input type="radio" name="moc" value="${esc(m)}" ${m === r.moc ? 'checked' : ''}><span>${esc(m)}</span></label>`).join('')}</div>
    <label>Cảm xúc hôm đó</label>
    <div class="opts" role="radiogroup">${DIARY_MOODS.map(m => `<label><input type="radio" name="cam_xuc" value="${esc(m)}" ${m === r.cam_xuc ? 'checked' : ''}><span>♥ ${esc(m)}</span></label>`).join('')}</div>
    <label>Ai viết dòng này?</label>
    <div class="opts" role="radiogroup">${['Vợ', 'Chồng', '2 Vợ chồng'].map(w => `<label><input type="radio" name="nguoi_viet" value="${esc(w)}" ${w === r.nguoi_viet ? 'checked' : ''}><span>${esc(w)}</span></label>`).join('')}</div>
    ${photosField('anh', 'Ảnh kỷ niệm thật của hai vợ chồng', r.anh)}
    <label>Vài dòng tâm sự / kỷ niệm đáng nhớ</label>
    <textarea name="noi_dung" style="min-height:92px" placeholder="Viết lại điều gì làm hai vợ chồng cười mãi không quên…">${esc(r.noi_dung)}</textarea>
    <div class="ft"><button class="btn w">Lưu kỷ niệm ♥</button>${isNew ? '' : `<button type="button" class="btn d" data-ddel>Xoá</button>`}</div>
  </form>`);
  const form = sh.querySelector('form');
  const isUploading = bindPhotoUpload(form, () => form.elements.tieu_de?.value || 'Ảnh kỷ niệm');
  form.onsubmit = e => {
    e.preventDefault();
    if (isUploading()) { toast('Đang tải ảnh lên Drive, đợi chút nhé…', 'err'); return; }
    const out = {
      id: r.id,
      ngay: form.elements.ngay.value.trim() || iso(new Date()),
      tieu_de: form.elements.tieu_de.value.trim(),
      moc: form.elements.moc.value || 'Khoảnh khắc nhỏ',
      cam_xuc: form.elements.cam_xuc.value || 'Hạnh phúc',
      nguoi_viet: form.elements.nguoi_viet.value || '2 Vợ chồng',
      anh: form.elements.anh.value,
      noi_dung: form.elements.noi_dung.value.trim(),
    };
    if (!out.tieu_de && !out.noi_dung && !parseImgs(out.anh).length) {
      toast('Hãy nhập tiêu đề, tâm sự hoặc thêm ít nhất 1 ảnh nhé', 'err');
      form.elements.tieu_de?.focus();
      return;
    }
    closeSheet();
    saveDiaryItem(out);
    if (isNew) spawnGateHearts();
    toast(isNew ? 'Đã lưu thêm một kỷ niệm đẹp ♥' : 'Đã cập nhật kỷ niệm ♥');
  };
  sh.querySelector('[data-ddel]')?.addEventListener('click', () => {
    openConfirm({ title: 'Xoá kỷ niệm này?', msg: 'Bạn vẫn có thể hoàn tác ngay sau khi xoá nhé.', okText: 'Xoá', cancelText: 'Giữ lại', danger: true, img: 'mascot/think' }).then(ok => {
      if (!ok) return;
      const prev = { ...r };
      closeSheet();
      delDiaryItem(r.id);
      toast('Đã xoá kỷ niệm', () => { saveDiaryItem(prev); toast('Đã khôi phục'); });
    });
  });
}

// Bảng màu tiệc cưới + Phòng thử 4 bối cảnh + Tách màu từ ảnh + Pinterest + Thẻ Dresscode PNG
const PALETTE_PRESETS = [
  { name: 'Ngọc trai & Đỏ nhung', pinQ: 'burgundy ivory champagne gold wedding reception decor', note: 'Sang trọng, ấm áp — hợp cả lễ gia tiên lẫn tiệc tối ánh đèn vàng.', colors: [{ hex: '#FAF7F2', label: 'Nền ngọc trai' }, { hex: '#BE2646', label: 'Đỏ hoa hồng' }, { hex: '#B89364', label: 'Vàng champagne' }, { hex: '#3D2C28', label: 'Nâu trầm' }] },
  { name: 'Trắng sữa & Xanh Olive', pinQ: 'sage olive green ivory cream wedding reception decor', note: 'Tự nhiên, tinh khôi kiểu vườn cưới — nhiều lá bạc & hoa trắng kem.', colors: [{ hex: '#F9F7F2', label: 'Trắng kem' }, { hex: '#6B7F5E', label: 'Xanh olive' }, { hex: '#C7B299', label: 'Be cát' }, { hex: '#2F3A2B', label: 'Xanh rêu đậm' }] },
  { name: 'Hồng phấn & Vàng đồng', pinQ: 'blush pink champagne gold romantic wedding decor', note: 'Ngọt ngào, mềm mại, siêu sáng da khi chụp ảnh cô dâu.', colors: [{ hex: '#FFF6F8', label: 'Hồng sương' }, { hex: '#E397AA', label: 'Hồng pastel' }, { hex: '#C8A27A', label: 'Vàng đồng' }, { hex: '#7D4E57', label: 'Hồng đất đậm' }] },
  { name: 'Đỏ truyền thống & Vàng kim', pinQ: 'red and gold elegant wedding ceremony banquet decor', note: 'Đậm nét Á Đông, rực rỡ cho lễ ăn hỏi & rước dâu hai họ.', colors: [{ hex: '#FFF8EE', label: 'Kem lụa' }, { hex: '#A61C2B', label: 'Đỏ son' }, { hex: '#D4A24C', label: 'Vàng kim' }, { hex: '#5B1F1F', label: 'Đỏ rượu vang' }] },
  { name: 'Dusty Blue & Kem lụa', pinQ: 'dusty blue ivory champagne wedding table decor', note: 'Thanh lịch, hiện đại, nhẹ mắt và cực kỳ ăn ảnh tiệc tối.', colors: [{ hex: '#F7F5F0', label: 'Trắng ngà' }, { hex: '#7B9BB2', label: 'Xanh dusty' }, { hex: '#D6C3A5', label: 'Champagne nhạt' }, { hex: '#354B5E', label: 'Xanh navy dịu' }] },
  { name: 'Cam cháy & Đất ấm', pinQ: 'terracotta burnt orange cream wedding reception decor', note: 'Ấm cúng, lãng mạn kiểu tiệc thu–đông nhiều nến và hoa khô.', colors: [{ hex: '#FAF3EB', label: 'Kem ấm' }, { hex: '#C96A4B', label: 'Cam đất' }, { hex: '#D9A066', label: 'Mật ong' }, { hex: '#5C3A2E', label: 'Nâu gỗ' }] },
  { name: 'Sen hồng & Lụa ngà', pinQ: 'vietnamese lotus pink ivory gold traditional wedding decor', note: 'Đằm thắm nét Hà Nội — hoa sen hồng rực rỡ trên nền lụa ngà & lá sen xanh.', colors: [{ hex: '#FFF9F4', label: 'Lụa ngà' }, { hex: '#D95479', label: 'Hồng sen' }, { hex: '#D6A454', label: 'Vàng ánh nắng' }, { hex: '#2D4E40', label: 'Xanh lá sen' }] },
  { name: 'Cốm thu & Vàng nắng', pinQ: 'mint sage green gold ivory vietnamese autumn wedding decor', note: 'Nhẹ nhàng mùa cưới thu miền Bắc — cốm non tươi mát, ánh vàng sang trọng.', colors: [{ hex: '#FBF9F2', label: 'Kem cốm' }, { hex: '#7FA374', label: 'Xanh cốm non' }, { hex: '#D4A553', label: 'Vàng nắng thu' }, { hex: '#493528', label: 'Nâu gỗ trầm' }] },
];
const PAL_ROLES = ['60% Nền / Khăn bàn', '25% Hoa / Chính', '10% Điểm nhấn', '5% Chữ / Chiều sâu', 'Sắc nhấn phụ'];
function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
  if (!m) return [250, 247, 242];
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex(r, g, b) {
  const c = v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`.toUpperCase();
}
function mixHex(h1, h2, t = 0.5) {
  const [r1, g1, b1] = hexToRgb(h1), [r2, g2, b2] = hexToRgb(h2);
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return [h, s, l];
}
function isLightHex(hex) {
  const [r, g, b] = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) > 158;
}
function colorNameEn(hex) {
  const [r, g, b] = hexToRgb(hex), [h, s, l] = rgbToHsl(r, g, b);
  if (l > 0.9) return 'ivory cream';
  if (l < 0.18) return 'charcoal';
  if (s < 0.14) return l > 0.65 ? 'champagne beige' : 'warm taupe';
  if (h < 15 || h >= 342) return l > 0.68 ? 'blush pink' : l < 0.36 ? 'burgundy' : 'rose red';
  if (h < 32) return l > 0.72 ? 'peach cream' : l < 0.35 ? 'chocolate brown' : 'terracotta';
  if (h < 52) return l > 0.65 ? 'champagne gold' : 'warm gold';
  if (h < 78) return l > 0.6 ? 'soft olive' : 'olive green';
  if (h < 155) return s < 0.32 ? 'sage green' : l < 0.35 ? 'emerald green' : 'eucalyptus green';
  if (h < 228) return l < 0.36 ? 'navy blue' : 'dusty blue';
  if (h < 285) return l > 0.68 ? 'lavender' : 'plum';
  return l > 0.65 ? 'dusty rose' : 'mauve';
}
function pinterestUrlForPalette(pal) {
  const preset = PALETTE_PRESETS.find(p => p.name === pal.name && p.colors.every((c, i) => pal.colors[i]?.hex.toUpperCase() === c.hex.toUpperCase()));
  if (preset?.pinQ) return `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(preset.pinQ)}`;
  const words = [...new Set(pal.colors.slice(0, 4).map(c => colorNameEn(c.hex)))].slice(0, 3);
  return `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(words.join(' ') + ' wedding decor palette')}`;
}
function extractColorsFromImage(file, k = 4) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không đọc được ảnh'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Định dạng ảnh không hỗ trợ'));
      img.onload = () => {
        const maxSide = 72;
        const r = Math.min(1, maxSide / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
        const w = Math.max(12, Math.round((img.naturalWidth || img.width) * r));
        const h = Math.max(12, Math.round((img.naturalHeight || img.height) * r));
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        const ctx = cv.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;
        const pts = [];
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 180) continue;
          pts.push([data[i], data[i + 1], data[i + 2]]);
        }
        if (pts.length < k) return reject(new Error('Ảnh không đủ dữ liệu màu'));
        const dist2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
        // Chọn tâm ban đầu phân tán tối đa (farthest-point seeding) để các màu không bị trùng nhau
        const centers = [pts[Math.floor(pts.length / 2)].slice()];
        while (centers.length < k) {
          let best = pts[0], bestD = -1;
          for (let i = 0; i < pts.length; i += 2) {
            const p = pts[i];
            let md = Infinity;
            for (const c of centers) md = Math.min(md, dist2(p, c));
            const [, sat] = rgbToHsl(p[0], p[1], p[2]);
            const score = md * (1 + sat * 0.45);
            if (score > bestD) { bestD = score; best = p; }
          }
          centers.push(best.slice());
        }
        for (let iter = 0; iter < 8; iter++) {
          const sums = Array.from({ length: k }, () => [0, 0, 0, 0]);
          for (const p of pts) {
            let bi = 0, bd = Infinity;
            for (let j = 0; j < k; j++) { const d = dist2(p, centers[j]); if (d < bd) { bd = d; bi = j; } }
            sums[bi][0] += p[0]; sums[bi][1] += p[1]; sums[bi][2] += p[2]; sums[bi][3]++;
          }
          for (let j = 0; j < k; j++) {
            if (sums[j][3] > 0) centers[j] = [sums[j][0] / sums[j][3], sums[j][1] / sums[j][3], sums[j][2] / sums[j][3]];
          }
        }
        const items = centers.map(c => {
          const hex = rgbToHex(c[0], c[1], c[2]);
          const [, s, l] = rgbToHsl(c[0], c[1], c[2]);
          return { hex, s, l };
        });
        // Sắp theo vai trò cưới: Nền sáng nhất -> Hoa/Chính rực nhất -> Nhấn trung tính -> Chiều sâu tối nhất
        const pool = items.slice();
        const pick = fn => { let bi = 0; for (let i = 1; i < pool.length; i++) if (fn(pool[i]) > fn(pool[bi])) bi = i; return pool.splice(bi, 1)[0]; };
        const bgC = pick(x => x.l - x.s * 0.25);
        const darkC = pick(x => -x.l);
        const mainC = pick(x => x.s + (1 - Math.abs(x.l - 0.5)) * 0.35);
        const subC = pool[0] || mainC;
        resolve({
          colors: [
            { hex: bgC.hex, label: 'Nền / Khăn bàn' },
            { hex: mainC.hex, label: 'Hoa / Màu chính' },
            { hex: subC.hex, label: 'Điểm nhấn' },
            { hex: darkC.hex, label: 'Chữ / Chiều sâu' },
          ],
          dataUrl: reader.result,
        });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
function getPalette() {
  const saved = getJsonCfg('wedding_palette', null);
  if (saved && Array.isArray(saved.colors) && saved.colors.length >= 2) return saved;
  return JSON.parse(JSON.stringify(PALETTE_PRESETS[0]));
}
let palDraft = null, palTempImg = '', palSaveTimer = 0, palDirty = false;
function getPalDraft() {
  if (!palDraft) palDraft = JSON.parse(JSON.stringify(getPalette()));
  return palDraft;
}
function setPalSaveBadge(state) {
  const el = $('#palSaveSt');
  if (!el) return;
  el.classList.toggle('saving', state === 'saving');
  el.textContent = state === 'saving' ? 'Đang lưu…' : '✓ Đã tự lưu';
}
function cancelPalAutoSave() {
  clearTimeout(palSaveTimer);
  palSaveTimer = 0;
  palDirty = false;
}
function schedulePalAutoSave(delay = 650) {
  palDirty = true;
  setPalSaveBadge('saving');
  clearTimeout(palSaveTimer);
  palSaveTimer = setTimeout(() => flushPalAutoSave(), delay);
}
function flushPalAutoSave() {
  clearTimeout(palSaveTimer);
  palSaveTimer = 0;
  if (!palDirty || !palDraft) return;
  palDirty = false;
  saveJsonCfg('wedding_palette', palDraft, true);
  setPalSaveBadge('saved');
}
// Phòng thử phối màu 1080×675 High-DPI Studio Canvas (4 bối cảnh thực tế giàu ánh sáng, chất liệu & hoa lá)
function rgbaHex(hex, a = 1) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
let palLinenCache = null;
function getLinenPattern(ctx, dark = false) {
  const key = dark ? 'd' : 'l';
  palLinenCache = palLinenCache || {};
  if (palLinenCache[key]) return palLinenCache[key];
  const g = document.createElement('canvas');
  g.width = g.height = 96;
  const x = g.getContext('2d');
  const rng = mulberry32(dark ? 9127 : 3187);
  for (let y = 0; y < 96; y += 3) {
    x.fillStyle = dark ? 'rgba(255,248,238,0.028)' : 'rgba(62,44,34,0.026)';
    x.fillRect(0, y, 96, 1);
  }
  for (let xx = 0; xx < 96; xx += 4) {
    x.fillStyle = dark ? 'rgba(255,248,238,0.022)' : 'rgba(62,44,34,0.02)';
    x.fillRect(xx, 0, 1, 96);
  }
  for (let i = 0; i < 420; i++) {
    const a = (dark ? 0.04 : 0.032) * rng();
    x.fillStyle = dark ? `rgba(255,246,232,${a.toFixed(3)})` : `rgba(54,36,26,${a.toFixed(3)})`;
    x.fillRect(rng() * 96, rng() * 96, 1.4, 1.4);
  }
  return (palLinenCache[key] = ctx.createPattern(g, 'repeat'));
}
function metalGrad(ctx, x1, y1, x2, y2, c2) {
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  g.addColorStop(0, mixHex(c2, '#FFF9EA', 0.52));
  g.addColorStop(0.28, mixHex(c2, '#C89B5B', 0.25));
  g.addColorStop(0.54, mixHex(c2, '#FFF5D8', 0.6));
  g.addColorStop(0.8, mixHex(c2, '#4A331C', 0.35));
  g.addColorStop(1, mixHex(c2, '#FFF3D4', 0.42));
  return g;
}
function drawEucalyptus(ctx, x, y, len, ang, leafHex, rng) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  const darkL = mixHex(leafHex, '#1A2419', 0.35);
  const lightL = mixHex(leafHex, '#EDF4E8', 0.32);
  const curve = (rng() - 0.5) * len * 0.22;
  ctx.strokeStyle = darkL;
  ctx.lineWidth = Math.max(1.6, len * 0.018);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, curve, len, curve * 0.55);
  ctx.stroke();
  const pairs = 6;
  for (let i = 1; i <= pairs; i++) {
    const t = i / (pairs + 0.5);
    const px = len * t, py = 2 * (1 - t) * t * curve + t * t * curve * 0.55;
    const ls = len * (0.145 - t * 0.06);
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(side * (0.72 + (rng() - 0.5) * 0.16) - t * 0.2);
      const lg = ctx.createLinearGradient(0, -ls * 0.4, ls, ls * 0.4);
      lg.addColorStop(0, darkL); lg.addColorStop(0.55, leafHex); lg.addColorStop(1, lightL);
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(ls * 0.35, -ls * 0.55, ls * 0.92, -ls * 0.38, ls * 1.12, 0);
      ctx.bezierCurveTo(ls * 0.92, ls * 0.38, ls * 0.35, ls * 0.55, 0, 0);
      ctx.fill();
      ctx.strokeStyle = rgbaHex(lightL, 0.32);
      ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(ls * 0.12, 0); ctx.lineTo(ls * 0.85, 0); ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();
}
function drawGardenRose(ctx, x, y, r, baseHex, rng) {
  ctx.save();
  ctx.translate(x, y);
  const deep = mixHex(baseHex, '#210F11', 0.42);
  const mid = baseHex;
  const rim = mixHex(baseHex, '#FFFBF4', 0.42);
  const core = mixHex(baseHex, '#3D1519', 0.5);
  // Bóng đổ mềm dưới bông hoa
  ctx.fillStyle = 'rgba(20,10,8,0.24)';
  ctx.beginPath(); ctx.ellipse(r * 0.12, r * 0.18, r * 1.05, r * 0.95, 0, 0, Math.PI * 2); ctx.fill();
  // 3 lớp cánh hồng xoắn tự nhiên (ngoài -> giữa -> tâm)
  const rings = [
    { n: 7, rad: r * 0.58, pr: r * 0.54, cIn: deep, cOut: mid, edge: rim },
    { n: 6, rad: r * 0.36, pr: r * 0.42, cIn: mixHex(baseHex, '#1F0E10', 0.3), cOut: mixHex(baseHex, '#FFF8EE', 0.16), edge: rim },
    { n: 5, rad: r * 0.17, pr: r * 0.27, cIn: core, cOut: mid, edge: mixHex(baseHex, '#FFF6E8', 0.28) },
  ];
  rings.forEach((rg, ri) => {
    const off = rng() * Math.PI * 2;
    for (let i = 0; i < rg.n; i++) {
      const a = off + (i / rg.n) * Math.PI * 2 + (rng() - 0.5) * 0.25;
      const px = Math.cos(a) * rg.rad, py = Math.sin(a) * rg.rad;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(a + Math.PI / 2);
      const pg = ctx.createRadialGradient(0, rg.pr * 0.25, rg.pr * 0.08, 0, -rg.pr * 0.15, rg.pr * 1.1);
      pg.addColorStop(0, rg.cIn); pg.addColorStop(0.62, rg.cOut); pg.addColorStop(1, rg.edge);
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.moveTo(-rg.pr * 0.78, rg.pr * 0.22);
      ctx.bezierCurveTo(-rg.pr * 0.96, -rg.pr * 0.55, -rg.pr * 0.32, -rg.pr * 0.98, 0, -rg.pr * 0.86);
      ctx.bezierCurveTo(rg.pr * 0.32, -rg.pr * 0.98, rg.pr * 0.96, -rg.pr * 0.55, rg.pr * 0.78, rg.pr * 0.22);
      ctx.bezierCurveTo(rg.pr * 0.35, rg.pr * 0.52, -rg.pr * 0.35, rg.pr * 0.52, -rg.pr * 0.78, rg.pr * 0.22);
      ctx.fill();
      if (ri < 2) {
        ctx.strokeStyle = rgbaHex(rg.edge, 0.48);
        ctx.lineWidth = Math.max(0.8, r * 0.032);
        ctx.beginPath();
        ctx.arc(0, -rg.pr * 0.12, rg.pr * 0.74, -Math.PI * 0.82, -Math.PI * 0.18);
        ctx.stroke();
      }
      ctx.restore();
    }
  });
  // Tâm hoa xoắn ấm
  const cg = ctx.createRadialGradient(-r * 0.04, -r * 0.04, 1, 0, 0, r * 0.22);
  cg.addColorStop(0, mixHex(baseHex, '#FFF2D6', 0.45));
  cg.addColorStop(0.65, core);
  cg.addColorStop(1, rgbaHex(deep, 0));
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function drawHydrangea(ctx, x, y, r, baseHex, rng) {
  ctx.save();
  ctx.translate(x, y);
  const sh = mixHex(baseHex, '#261B18', 0.25), hi = mixHex(baseHex, '#FFFFFF', 0.45);
  for (let i = 0; i < 16; i++) {
    const a = rng() * Math.PI * 2, d = Math.sqrt(rng()) * r * 0.82;
    const fx = Math.cos(a) * d, fy = Math.sin(a) * d, fs = r * (0.2 + rng() * 0.12);
    const col = fy < 0 ? hi : (fx > 0 ? baseHex : sh);
    ctx.save();
    ctx.translate(fx, fy); ctx.rotate(rng() * Math.PI);
    ctx.fillStyle = rgbaHex(col, 0.9);
    for (let p = 0; p < 4; p++) {
      ctx.rotate(Math.PI / 2);
      ctx.beginPath(); ctx.ellipse(fs * 0.55, 0, fs * 0.55, fs * 0.36, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = rgbaHex(mixHex(baseHex, '#F4D59A', 0.5), 0.7);
    ctx.beginPath(); ctx.arc(0, 0, fs * 0.18, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
function drawBabysBreath(ctx, x, y, spread, rng) {
  ctx.save();
  ctx.translate(x, y);
  for (let i = 0; i < 14; i++) {
    const a = rng() * Math.PI * 2, d = (0.3 + rng() * 0.75) * spread;
    const px = Math.cos(a) * d, py = Math.sin(a) * d;
    ctx.strokeStyle = 'rgba(130,145,120,0.38)';
    ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(px * 0.5, py * 0.5 - 8, px, py); ctx.stroke();
    ctx.fillStyle = 'rgba(255,253,247,0.92)';
    ctx.beginPath(); ctx.arc(px, py, 2.4 + rng() * 2.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function drawFloralCloud(ctx, cx, cy, rx, ry, cols, seed, density = 1) {
  const rng = mulberry32(seed);
  const { c0, c1, c2, c3, c4 } = cols;
  const leafCol = mixHex('#586B52', c3, 0.22);
  const leafAlt = mixHex('#768A6E', c2, 0.25);
  const c0Soft = mixHex(c0, '#FFFFFF', 0.35);
  const c2Soft = mixHex(c2, '#FFF9EE', 0.28);
  // 1. Bóng đổ tạo chiều sâu 3D
  ctx.save();
  const shG = ctx.createRadialGradient(cx + 8, cy + 12, rx * 0.15, cx + 8, cy + 12, Math.max(rx, ry) * 1.15);
  shG.addColorStop(0, 'rgba(18,10,8,0.3)'); shG.addColorStop(1, 'rgba(18,10,8,0)');
  ctx.fillStyle = shG;
  ctx.beginPath(); ctx.ellipse(cx + 8, cy + 12, rx * 1.15, ry * 1.12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // 2. Cành lá bạch đàn tỏa tự nhiên
  const brN = Math.round(8 * density);
  for (let i = 0; i < brN; i++) {
    const a = (i / brN) * Math.PI * 2 + (rng() - 0.5) * 0.45;
    const len = (rx * 0.65 + ry * 0.45) * (0.72 + rng() * 0.48);
    drawEucalyptus(ctx, cx + Math.cos(a) * rx * 0.15, cy + Math.sin(a) * ry * 0.15, len, a, i % 2 ? leafCol : leafAlt, rng);
  }
  // 3. Cụm cẩm tú cầu làm nền bông xốp
  const hydN = Math.round(4 * density);
  for (let i = 0; i < hydN; i++) {
    const a = rng() * Math.PI * 2, d = 0.25 + rng() * 0.45;
    drawHydrangea(ctx, cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, Math.min(rx, ry) * (0.38 + rng() * 0.16), i % 2 ? c0Soft : c2Soft, rng);
  }
  // 4. Hoa hồng vườn nhiều lớp (c1 chủ đạo + c0 kem + c4/c2 nhấn)
  const paletteCycle = [c1, c1, c0Soft, c4, c1, c2Soft, c0Soft, c1];
  const roseN = Math.round(8 * density);
  for (let i = 0; i < roseN; i++) {
    const a = (i / roseN) * Math.PI * 2 + (rng() - 0.5) * 0.5;
    const d = i < 2 ? rng() * 0.24 : 0.28 + rng() * 0.52;
    const rr = Math.min(rx, ry) * (i < 3 ? 0.32 + rng() * 0.08 : 0.22 + rng() * 0.1);
    drawGardenRose(ctx, cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, rr, paletteCycle[i % paletteCycle.length], rng);
  }
  // 5. Hoa baby trắng lấp lánh
  drawBabysBreath(ctx, cx, cy, Math.max(rx, ry) * 0.92, rng);
}
function drawCandleFlame(ctx, x, y, sc = 1) {
  ctx.save();
  ctx.translate(x, y);
  const g1 = ctx.createRadialGradient(0, -4 * sc, 2, 0, -4 * sc, 54 * sc);
  g1.addColorStop(0, 'rgba(255,232,168,0.82)');
  g1.addColorStop(0.38, 'rgba(255,192,98,0.28)');
  g1.addColorStop(1, 'rgba(255,176,72,0)');
  ctx.fillStyle = g1;
  ctx.beginPath(); ctx.arc(0, -4 * sc, 54 * sc, 0, Math.PI * 2); ctx.fill();
  // Ngọn lửa giọt nước
  const fg = ctx.createLinearGradient(0, -18 * sc, 0, 4 * sc);
  fg.addColorStop(0, '#FFF6CC'); fg.addColorStop(0.55, '#FFB74D'); fg.addColorStop(1, '#E65100');
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.moveTo(0, -19 * sc);
  ctx.bezierCurveTo(7 * sc, -8 * sc, 6 * sc, 3 * sc, 0, 5 * sc);
  ctx.bezierCurveTo(-6 * sc, 3 * sc, -7 * sc, -8 * sc, 0, -19 * sc);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.ellipse(0, -3 * sc, 2.3 * sc, 5.5 * sc, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function drawPleatedCurtain(ctx, x, y, w, h, baseHex, side) {
  ctx.save();
  const folds = 9;
  const fw = w / folds;
  const sh = mixHex(baseHex, '#261916', 0.28);
  const hi = mixHex(baseHex, '#FFFFFF', 0.38);
  for (let i = 0; i < folds; i++) {
    const fx = x + i * fw;
    const swayTop = side === 'l' ? (i / folds) * 18 : -((folds - i) / folds) * 18;
    const swayBot = side === 'l' ? -Math.sin((i / folds) * Math.PI) * 14 : Math.sin((i / folds) * Math.PI) * 14;
    const g = ctx.createLinearGradient(fx, 0, fx + fw, 0);
    g.addColorStop(0, sh);
    g.addColorStop(0.32, hi);
    g.addColorStop(0.68, baseHex);
    g.addColorStop(1, sh);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(fx, y);
    ctx.lineTo(fx + fw + 1.5, y);
    ctx.quadraticCurveTo(fx + fw + swayTop * 0.5, y + h * 0.5, fx + fw + 1.5 + swayBot, y + h);
    ctx.lineTo(fx + swayBot, y + h);
    ctx.quadraticCurveTo(fx + swayTop * 0.5, y + h * 0.5, fx, y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
function drawChandelier(ctx, cx, cy, sc, goldHex) {
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(sc, sc);
  const glow = ctx.createRadialGradient(0, 40, 8, 0, 40, 145);
  glow.addColorStop(0, 'rgba(255,238,194,0.58)');
  glow.addColorStop(0.5, 'rgba(255,214,142,0.18)');
  glow.addColorStop(1, 'rgba(255,214,142,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 40, 145, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = mixHex(goldHex, '#FFF3D0', 0.45);
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, 62); ctx.stroke();
  // Tầng pha lê rủ
  const tiers = [[74, 18], [52, 42], [28, 62]];
  tiers.forEach(([w, ty]) => {
    ctx.strokeStyle = mixHex(goldHex, '#FFF7DE', 0.5); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, ty, w, 9, 0, 0, Math.PI * 2); ctx.stroke();
    for (let x = -w + 6; x <= w - 6; x += 11) {
      const len = 18 + (1 - Math.abs(x) / w) * 14;
      ctx.strokeStyle = 'rgba(255,250,235,0.68)'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(x, ty + 4); ctx.lineTo(x, ty + len); ctx.stroke();
      ctx.fillStyle = '#FFFDF5';
      ctx.beginPath(); ctx.arc(x, ty + len, 2.2, 0, Math.PI * 2); ctx.fill();
    }
  });
  for (const bx of [-58, -28, 0, 28, 58]) {
    ctx.fillStyle = '#FFFBEA';
    ctx.beginPath(); ctx.arc(bx, 12, 3.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// Vẽ tên cô dâu & chú rể xếp tầng cân đối trong khung vòm (tự co cỡ chữ nếu vượt maxWidth)
function drawCoupleNamesStacked(ctx, bride, groom, cx, cy, {
  size = 42, ampSize = 24, gap = 36, maxWidth = 336,
  nameColor, ampColor, shadow = false
}) {
  const fitSize = (txt, base) => {
    let s = base;
    ctx.font = `italic 600 ${s}px "Playfair Display",Georgia,serif`;
    const w = ctx.measureText(txt).width;
    if (w > maxWidth) s = Math.max(18, Math.floor(base * (maxWidth / w)));
    return s;
  };
  const s = Math.min(fitSize(bride, size), fitSize(groom, size));
  const lineIn = Math.round(ampSize * 0.72), lineOut = Math.round(ampSize * 1.75);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (shadow) {
    ctx.shadowColor = 'rgba(30,18,14,0.16)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
  }
  ctx.fillStyle = nameColor;
  ctx.font = `italic 600 ${s}px "Playfair Display",Georgia,serif`;
  ctx.fillText(bride, cx, cy - gap);
  ctx.fillText(groom, cx, cy + gap);
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = ampColor;
  ctx.font = `italic 500 ${ampSize}px "Playfair Display",Georgia,serif`;
  ctx.fillText('&', cx, cy + 1);
  ctx.strokeStyle = rgbaHex(ampColor, 0.42);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - lineOut, cy); ctx.lineTo(cx - lineIn, cy);
  ctx.moveTo(cx + lineIn, cy); ctx.lineTo(cx + lineOut, cy);
  ctx.stroke();
  ctx.restore();
}

