// ---------- Form sửa / thêm ----------
const DEF_OPTS = {
  'Checklist.phu_trach': ['2 Vợ chồng', 'Chú rể', 'Cô dâu', 'Nhà trai', 'Nhà gái', '2 Gia đình', 'Bố mẹ + 2 VC'],
  'Khach.nhom': ['Họ hàng / Bố mẹ', 'Họ hàng nhà gái', 'Bạn công ty', 'Bạn đại học', 'Bạn thân'],
  'KhachSan.dau_cau': ['TP. Hà Giang', 'Hải Phòng'],
  'Vendor.hang_muc': ['Nhà hàng tiệc cưới', 'Hoa cưới', 'Tráp & Trầu cau', 'Trang trí gia tiên', 'Váy cưới & Áo dài', 'Vest chú rể', 'Chụp ảnh & Quay phim', 'Makeup & Làm đẹp', 'Thiệp cưới', 'Nhẫn & Vàng cưới', 'Xe cộ & Khách sạn', 'Khác'],
  'Vendor.khu_vuc': ['Hải Phòng', 'TP. Hà Giang', 'Hà Nội', 'Online / Toàn quốc'],
};
let pkTarget = null;
function closeLightbox() {
  const lb = $('#lightbox');
  if (!lb || lb.hidden) return;
  lb.onclick = null; lb.ontouchstart = null; lb.ontouchmove = null; lb.ontouchend = null;
  closeOverlaySmooth(lb, () => {
    lb.style.background = '';
    lb.innerHTML = '';
    syncBodyLock();
  });
}
function openLightbox(urls, idx = 0, title = '') {
  if (!urls || !urls.length) return;
  let i = Math.max(0, Math.min(idx, urls.length - 1));
  let zoom = 1, px = 0, py = 0, lastTap = 0;
  const lb = $('#lightbox');
  cancelCloseSmooth(lb);
  const applyTf = (panning = false) => {
    const img = lb.querySelector('.lb-stage img');
    if (!img) return;
    img.classList.toggle('lb-pan', panning);
    img.style.transform = zoom > 1 ? `translate3d(${px}px,${py}px,0) scale(${zoom})` : (py ? `translate3d(0,${py}px,0) scale(${Math.max(0.84, 1 - Math.abs(py) / 900)})` : '');
    const zb = lb.querySelector('[data-lb-zoom]');
    if (zb) zb.textContent = zoom > 1 ? '1x' : '2x';
  };
  const resetZoom = () => { zoom = 1; px = 0; py = 0; applyTf(false); };
  const toggleZoom = () => {
    zoom = zoom > 1 ? 1 : 2.2;
    px = 0; py = 0;
    applyTf(false);
    haptic(8);
  };
  const draw = (anim = false) => {
    zoom = 1; px = 0; py = 0;
    const u = urls[i];
    lb.innerHTML = `<div class="lb-top"><b class="sp">${esc(title || 'Ảnh tham khảo')}</b><span style="font-size:13px;opacity:.85;white-space:nowrap">${i + 1} / ${urls.length}</span><button type="button" class="ib" data-lb-zoom style="font-size:12px;font-weight:700" title="Phóng to / Thu nhỏ" aria-label="Phóng to">2x</button><button type="button" class="ib" data-lb-close aria-label="Đóng">${icon('x')}</button></div>
      <div class="lb-stage">${urls.length > 1 ? `<button type="button" class="lb-nav p" data-lb-nav="-1" aria-label="Ảnh trước">${icon('prev')}</button>` : ''}${imgTag(u, true)}${urls.length > 1 ? `<button type="button" class="lb-nav n" data-lb-nav="1" aria-label="Ảnh sau">${icon('next')}</button>` : ''}</div>
      <div class="lb-ft"><span>${urls.length > 1 ? 'Vuốt đổi ảnh · Chạm đúp để zoom' : 'Chạm đúp để zoom · Vuốt xuống để đóng'}</span><a href="${esc(imgFull(u))}" target="_blank" rel="noopener">Mở ảnh gốc ↗</a></div>`;
    if (anim) lb.querySelector('.lb-stage img')?.classList.add('lb-in');
  };
  lb.onclick = e => {
    const nav = e.target.closest('[data-lb-nav]');
    if (nav) { i = (i + Number(nav.dataset.lbNav) + urls.length) % urls.length; draw(true); return; }
    if (e.target.closest('[data-lb-zoom]')) { toggleZoom(); return; }
    if (e.target.closest('[data-lb-close]') || e.target === lb || e.target.classList.contains('lb-stage')) { closeLightbox(); return; }
    if (e.target.matches('.lb-stage img')) {
      const now = Date.now();
      if (now - lastTap < 280) { lastTap = 0; toggleZoom(); }
      else lastTap = now;
    }
  };
  let sx = 0, sy = 0, bpx = 0, bpy = 0, mode = '';
  lb.ontouchstart = e => {
    if (e.touches.length !== 1) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    bpx = px; bpy = py; mode = '';
  };
  lb.ontouchmove = e => {
    if (!sx || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
    if (zoom > 1) {
      e.preventDefault();
      const maxX = window.innerWidth * 0.65, maxY = window.innerHeight * 0.55;
      px = Math.max(-maxX, Math.min(maxX, bpx + dx));
      py = Math.max(-maxY, Math.min(maxY, bpy + dy));
      applyTf(true);
      return;
    }
    if (!mode && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
      mode = Math.abs(dy) > Math.abs(dx) && dy > 0 ? 'down' : 'horiz';
    }
    if (mode === 'down') {
      e.preventDefault();
      py = Math.max(0, dy);
      lb.style.background = `rgba(9,9,11,${Math.max(0.28, 0.94 - py / 420).toFixed(2)})`;
      applyTf(true);
    }
  };
  lb.ontouchend = e => {
    if (!sx) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    sx = 0; sy = 0;
    if (zoom > 1) { applyTf(false); return; }
    if (mode === 'down') {
      mode = '';
      if (dy > 85) { closeLightbox(); return; }
      py = 0; lb.style.background = ''; applyTf(false); return;
    }
    mode = '';
    if (urls.length >= 2 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      i = (i + (dx < 0 ? 1 : -1) + urls.length) % urls.length;
      draw(true);
    }
  };
  draw(true);
  lb.hidden = false;
  document.body.classList.add('lock');
}
// Nén ảnh trên máy trước khi gửi lên Google Drive (tối đa 1280px, JPEG 80% ~ 120–250KB)
function compressImage(file, maxSide = 1280, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không đọc được ảnh'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Định dạng ảnh không hỗ trợ'));
      img.onload = () => {
        let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
        if (Math.max(w, h) > maxSide) {
          const r = maxSide / Math.max(w, h);
          w = Math.round(w * r); h = Math.round(h * r);
        }
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        const dataUrl = cv.toDataURL('image/jpeg', quality);
        const base = (file.name || 'anh').replace(/\.[^.]+$/, '');
        resolve({ name: base + '.jpg', mime: 'image/jpeg', data: dataUrl.split(',')[1] });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
function bindSwipeDismiss(overlay, panel, onClose) {
  if (!overlay || !panel) return;
  let sy = 0, sx = 0, t0 = 0, dy = 0, active = false;
  panel.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    const onHdl = Boolean(e.target.closest('.hdl'));
    if (!onHdl && panel.scrollTop > 2) return;
    if (!onHdl && e.target.closest('input,textarea,select,button,[type="range"]')) return;
    sy = e.touches[0].clientY; sx = e.touches[0].clientX; t0 = performance.now(); dy = 0; active = false;
  }, { passive: true });
  panel.addEventListener('touchmove', e => {
    if (!sy || e.touches.length !== 1) return;
    const dY = e.touches[0].clientY - sy, dX = e.touches[0].clientX - sx;
    if (!active) {
      if (dY < 8 || Math.abs(dX) > dY) { if (dY < -6 || Math.abs(dX) > 12) sy = 0; return; }
      active = true;
      panel.classList.add('dragging');
    }
    if (active) {
      dy = Math.max(0, dY);
      e.preventDefault();
      panel.style.transform = `translate3d(0,${dy}px,0)`;
      overlay.style.background = `rgba(24,24,27,${Math.max(0.14, 0.5 - dy / 620).toFixed(2)})`;
    }
  }, { passive: false });
  const end = () => {
    if (!sy) return;
    sy = 0;
    if (!active) return;
    active = false;
    panel.classList.remove('dragging');
    const vy = dy / Math.max(1, performance.now() - t0);
    if (dy > 88 || (vy > 0.6 && dy > 36)) {
      panel.style.transition = 'transform .18s ease-in,opacity .18s ease';
      panel.style.transform = 'translate3d(0,110%,0)';
      panel.style.opacity = '0.4';
      overlay.style.background = 'rgba(24,24,27,0)';
      setTimeout(() => { panel.style.transform = ''; panel.style.transition = ''; panel.style.opacity = ''; overlay.style.background = ''; onClose(true); }, 175);
    } else {
      panel.style.transition = 'transform .22s cubic-bezier(.22,1,.36,1)';
      panel.style.transform = '';
      overlay.style.background = '';
      setTimeout(() => { panel.style.transition = ''; }, 230);
    }
  };
  panel.addEventListener('touchend', end, { passive: true });
  panel.addEventListener('touchcancel', end, { passive: true });
}
function closePicker(instant = false) {
  const pk = $('#picker');
  if (!pk || pk.hidden) { pkTarget = null; return; }
  const finish = () => { pk.onclick = null; pk.innerHTML = ''; pkTarget = null; syncBodyLock(); };
  if (instant) { pk.hidden = true; pk.classList.remove('closing'); finish(); return; }
  closeOverlaySmooth(pk, finish);
}
function closeSheet(instant = false) {
  closePicker(true);
  const sh = $('#sheet');
  if (!sh || sh.hidden) return;
  const finish = () => { sh.innerHTML = ''; syncBodyLock(); };
  if (instant) { sh.hidden = true; sh.classList.remove('closing'); finish(); return; }
  closeOverlaySmooth(sh, finish);
}
function openSheet(html) {
  const sh = $('#sheet');
  cancelCloseSmooth(sh);
  sh.innerHTML = html;
  sh.hidden = false;
  document.body.classList.add('lock');
  const form = sh.querySelector('form');
  if (form) bindSwipeDismiss(sh, form, closeSheet);
  return sh;
}
function dateDisp(v, mode) {
  if (!v) return '';
  if (mode === 'dateiso') { const d = parseDate(v); return d ? `${dmy(d)} · ${alStr(d)}` : v; }
  const dk = dayKey(v);
  if (dk) { const d = new Date(dk + 'T00:00'); return `${dmy(d)} · ${alStr(d)}`; }
  const m = /^(\d{1,2})\/(\d{4})$/.exec(v);
  return m ? `Tháng ${pad(m[1])}/${m[2]}` : v;
}
function dateField(k, label, v, mode) {
  v = v ?? '';
  const disp = dateDisp(v, mode), ph = 'Chọn ' + label.replace(/\s*\(.*/, '').toLowerCase() + '…';
  return `<label>${label}</label><input type="hidden" name="${k}" value="${esc(v)}"><button type="button" class="selbox ${disp ? '' : 'ph-txt'}" data-dp-m="${mode}" data-dp-k="${k}" data-dp-t="${esc(label)}"><span class="sp">${esc(disp || ph)}</span>${icon('lich')}</button>`;
}
function openDatePicker({ mode, key, title, value, btn, onPick }) {
  const pk = $('#picker'), now = new Date(), today = iso(now), nowY = now.getFullYear(), nowM = now.getMonth();
  let selIso = '', selMo = -1, y = nowY, mo = nowM, sub = 'day', view = 'day', hd = key === 'ngay_cuoi';
  if (mode === 'cal') {
    y = INT(S.cm / 12); mo = S.cm % 12; selMo = S.cm; sub = 'month'; view = 'month';
  } else if (mode === 'dateiso') {
    const k = isoOf(value);
    if (k) { selIso = k; const [yy, mm] = k.split('-').map(Number); y = yy; mo = mm - 1; }
    else if (key === 'sinh_co_dau') { y = 1998; mo = 0; view = 'year'; }
  } else {
    const dk = dayKey(value);
    if (dk) { selIso = dk; const [yy, mm] = dk.split('-').map(Number); y = yy; mo = mm - 1; sub = 'day'; view = 'day'; }
    else if (dl(value) < Infinity) { const cm = dl(value); y = INT(cm / 12); mo = cm % 12; selMo = cm; sub = 'month'; view = 'month'; }
  }
  let yPage = Math.floor(y / 12) * 12;
  const commit = val => {
    if (onPick) onPick(val);
    else if (btn) {
      btn.previousElementSibling.value = val;
      const disp = dateDisp(val, mode), ph = 'Chọn ' + title.replace(/\s*\(.*/, '').toLowerCase() + '…';
      btn.querySelector('span').textContent = disp || ph;
      btn.classList.toggle('ph-txt', !disp);
    }
    closePicker();
  };
  const draw = () => {
    let body = '';
    if (view === 'day') {
      const lead = (new Date(y, mo, 1).getDay() + 6) % 7, n = new Date(y, mo + 1, 0).getDate();
      const L1 = lunar(new Date(y, mo, 1)), L2 = lunar(new Date(y, mo, n));
      const cells = Array.from({ length: Math.ceil((lead + n) / 7) * 7 }, (_, i) => {
        const d = new Date(y, mo, i - lead + 1), k = iso(d), L = lunar(d);
        const cls = [d.getMonth() !== mo && 'out', d.getDay() === 0 && 'cn', L.d === 1 && 'l1', k === today && 'now', k === selIso && 'sel', hd && hoangDao(d).good && 'hd'].filter(Boolean).join(' ');
        return `<button type="button" class="${cls}" data-dp-day="${k}"><b>${d.getDate()}</b><small>${L.d === 1 ? `${L.d}/${L.m}${L.leap ? 'n' : ''}` : L.d}</small></button>`;
      }).join('');
      body = `<div class="dp-nav"><button type="button" class="ib" data-dp-pm aria-label="Tháng trước">${icon('prev')}</button>
          <button type="button" class="dp-ttl" data-dp-v="month">Tháng ${mo + 1} / ${y} ▾<small>ÂL tháng ${L1.m}${L1.m !== L2.m ? '–' + L2.m : ''} · năm ${yearName(L2.y)}</small></button>
          <button type="button" class="ib" data-dp-nm aria-label="Tháng sau">${icon('next')}</button></div>
        <div class="cg">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((w, i) => `<span class="wd ${i === 6 ? 'cn' : ''}">${w}</span>`).join('')}${cells}</div>`;
    } else if (view === 'month') {
      body = `<div class="dp-nav"><button type="button" class="ib" data-dp-py aria-label="Năm trước">${icon('prev')}</button>
          <button type="button" class="dp-ttl" data-dp-v="year">Năm ${y} ▾</button>
          <button type="button" class="ib" data-dp-ny aria-label="Năm sau">${icon('next')}</button></div>
        <div class="dp-grid">${Array.from({ length: 12 }, (_, m) => {
          const cm = y * 12 + m, isOn = (selMo === cm) || (selIso && selIso.startsWith(`${y}-${pad(m + 1)}-`));
          return `<button type="button" class="dp-cell ${isOn ? 'on' : ''} ${y === nowY && m === nowM ? 'now' : ''}" data-dp-mo="${m}">Thg ${m + 1}</button>`;
        }).join('')}</div>`;
    } else {
      body = `<div class="dp-nav"><button type="button" class="ib" data-dp-yp="-12" aria-label="12 năm trước">${icon('prev')}</button>
          <div class="dp-ttl" style="cursor:default">${yPage} – ${yPage + 11}</div>
          <button type="button" class="ib" data-dp-yp="12" aria-label="12 năm sau">${icon('next')}</button></div>
        <div class="dp-grid">${Array.from({ length: 12 }, (_, i) => {
          const yy = yPage + i;
          return `<button type="button" class="dp-cell ${yy === y ? 'on' : ''} ${yy === nowY ? 'now' : ''}" data-dp-yr="${yy}">${yy}</button>`;
        }).join('')}</div>`;
    }
    const modeBar = mode === 'dateflex' ? `<div class="pillbar" style="margin-top:8px"><button type="button" class="${sub === 'day' ? 'on' : ''}" data-dp-sub="day">Chọn ngày cụ thể</button><button type="button" class="${sub === 'month' ? 'on' : ''}" data-dp-sub="month">Chỉ chọn tháng</button></div>
      <div class="dp-hint">${sub === 'day' ? 'Ngày cụ thể sẽ hiện chấm trên tab Lịch' : 'Chỉ chọn tháng sẽ hiện ở mục hạn trong tháng'}</div>` : '';
    const ftBtns = mode === 'cal' ? `<button type="button" class="btn o" data-dp-today>Tháng hiện tại</button>`
      : `${value ? `<button type="button" class="btn d" data-dp-clr>Xoá ngày</button>` : ''}${key !== 'sinh_co_dau' ? `<button type="button" class="btn o" data-dp-today>Hôm nay</button>` : ''}`;
    const ft = ftBtns ? `<div class="dp-ft">${ftBtns}</div>` : '';
    pk.innerHTML = `<div class="pk-box"><div class="hdl"></div><div class="row"><b class="sp sh-t">${esc(title)}</b><button type="button" class="ib" data-pk-close aria-label="Đóng">${icon('x')}</button></div>${modeBar}${body}${ft}</div>`;
    const box = pk.querySelector('.pk-box');
    if (box) bindSwipeDismiss(pk, box, closePicker);
  };
  pk.onclick = e => {
    const el = e.target.closest('[data-dp-day],[data-dp-mo],[data-dp-yr],[data-dp-v],[data-dp-sub],[data-dp-pm],[data-dp-nm],[data-dp-py],[data-dp-ny],[data-dp-yp],[data-dp-today],[data-dp-clr]');
    if (!el) return;
    e.stopPropagation();
    const d = el.dataset;
    if (d.dpDay) commit(mode === 'dateiso' ? d.dpDay : dmy(new Date(d.dpDay + 'T00:00')));
    else if (d.dpMo !== undefined) {
      mo = Number(d.dpMo);
      if (mode === 'cal') commit(y * 12 + mo);
      else if (mode === 'dateflex' && sub === 'month') commit(`${pad(mo + 1)}/${y}`);
      else { view = 'day'; draw(); }
    } else if (d.dpYr !== undefined) { y = Number(d.dpYr); yPage = Math.floor(y / 12) * 12; view = 'month'; draw(); }
    else if (d.dpV) { view = d.dpV; if (view === 'year') yPage = Math.floor(y / 12) * 12; draw(); }
    else if (d.dpSub) { sub = d.dpSub; view = sub; draw(); }
    else if (d.dpPm !== undefined) { mo--; if (mo < 0) { mo = 11; y--; } draw(); }
    else if (d.dpNm !== undefined) { mo++; if (mo > 11) { mo = 0; y++; } draw(); }
    else if (d.dpPy !== undefined) { y--; draw(); }
    else if (d.dpNy !== undefined) { y++; draw(); }
    else if (d.dpYp) { yPage += Number(d.dpYp); draw(); }
    else if (d.dpToday !== undefined) {
      if (mode === 'cal') commit(nowIdx());
      else if (mode === 'dateflex' && sub === 'month') commit(`${pad(nowM + 1)}/${nowY}`);
      else commit(mode === 'dateiso' ? today : dmy(now));
    } else if (d.dpClr !== undefined) commit('');
  };
  draw();
  cancelCloseSmooth(pk);
  pk.hidden = false;
  document.body.classList.add('lock');
}
function openPicker(sheet, key, title, btn) {
  const cur = btn.previousElementSibling.value;
  const defs = DEF_OPTS[sheet + '.' + key] || [];
  let vals = [...new Set([...defs, ...D[sheet].map(r => r[key]).filter(Boolean)])];
  if (cur && !vals.includes(cur)) vals = [cur, ...vals];
  if ((sheet === 'Checklist' && key === 'giai_doan') || (sheet === 'ChiPhi' && key === 'nhom')) {
    vals = sortOrderedGroups(vals);
  } else if (sheet === 'LichTrinh' && key === 'ngay') {
    vals = [...vals].sort((a, b) => { const [ad, ap] = ltKey({ ngay: a }), [bd, bp] = ltKey({ ngay: b }); return ad - bd || ap - bp; });
  } else if (defs.length) {
    vals = sortByPreferredOrder(vals, defs);
  }
  pkTarget = { btn, vals, cur };
  const pk = $('#picker');
  pk.onclick = null;
  const renderOpts = (q = '') => {
    const f = q ? vals.filter(o => o.toLowerCase().includes(q.toLowerCase())) : vals;
    return f.length ? f.map(o => `<button type="button" class="pk-opt ${o === cur ? 'on' : ''}" data-pick-val="${esc(o)}"><span class="sp">${esc(o)}</span>${o === cur ? '<b>✓</b>' : ''}</button>`).join('')
      : `<div class="empty" style="margin:8px">Không tìm thấy lựa chọn phù hợp</div>`;
  };
  pk.innerHTML = `<div class="pk-box"><div class="hdl"></div><div class="row"><b class="sp sh-t">${esc(title)}</b><button type="button" class="ib" data-pk-close aria-label="Đóng">${icon('x')}</button></div>
    ${vals.length > 10 ? `<div class="sbox" style="margin:10px 0 2px"><input type="search" class="search" placeholder="Tìm nhanh…" data-pk-q></div>` : ''}
    <div class="pk-list" id="pkList">${renderOpts()}</div>
    <div class="pk-add"><input type="text" placeholder="Hoặc nhập mới…" data-pk-new class="sp"><button type="button" class="btn sm" data-pk-add>Chọn</button></div></div>`;
  cancelCloseSmooth(pk);
  const box = pk.querySelector('.pk-box');
  if (box) bindSwipeDismiss(pk, box, closePicker);
  pk.hidden = false;
  document.body.classList.add('lock');
  pk.querySelector('[data-pk-q]')?.addEventListener('input', e => { $('#pkList').innerHTML = renderOpts(e.target.value.trim()); });
  pk.querySelector('[data-pk-new]')?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); pk.querySelector('[data-pk-add]')?.click(); } });
  pk.querySelector('.pk-opt.on')?.scrollIntoView({ block: 'nearest' });
}
function photosField(k, label, v) {
  const imgs = parseImgs(v);
  return `<label>${label}</label><div class="up-wrap" data-up="${k}">
    <input type="hidden" name="${k}" value="${esc(imgs.join('\n'))}">
    <input type="file" accept="image/*" multiple hidden data-up-file>
    <div class="up-grid" data-up-grid></div>
    <div class="up-st" data-up-st hidden></div>
    <div class="up-url"><input type="url" placeholder="Hoặc dán link ảnh (https://…)" data-up-urlin class="sp"><button type="button" class="btn o sm" data-up-addurl>+ Link</button></div>
  </div>`;
}
function openLinkChiPhi(v) {
  const pk = $('#picker');
  pk.onclick = null;
  const info = [v.ten, v.sdt, v.dia_chi].filter(Boolean).join(' · ');
  const kws = `${v.hang_muc || ''} ${v.ten || ''}`.toLowerCase().split(/[\s/&,+()-]+/).filter(w => w.length > 2);
  const score = cp => { const t = `${cp.nhom} ${cp.hang_muc}`.toLowerCase(); return kws.reduce((n, w) => n + (t.includes(w) ? 1 : 0), 0); };
  const sorted = D.ChiPhi.slice().sort((a, b) => {
    const ds = score(b) - score(a);
    if (ds) return ds;
    const ga = groupOrderKey(a.nhom, 'Chưa phân nhóm'), gb = groupOrderKey(b.nhom, 'Chưa phân nhóm');
    if (ga !== gb) return ga - gb;
    const da = deadlineSortKey(a.moc_chi), db = deadlineSortKey(b.moc_chi);
    return da === db ? 0 : da - db;
  });
  const renderOpts = (q = '') => {
    const f = q ? sorted.filter(r => `${r.hang_muc} ${r.nhom} ${r.vendor}`.toLowerCase().includes(q.toLowerCase())) : sorted;
    return f.length ? f.map(r => `<button type="button" class="pk-opt" data-cp-id="${esc(r.id)}"><span class="sp">${esc(r.hang_muc)}<small style="display:block;font-size:12px;color:var(--ink3)">${esc(r.nhom)}${r.vendor ? ' · Đã có: ' + esc(r.vendor).slice(0, 28) : ''}</small></span></button>`).join('')
      : `<div class="empty" style="margin:8px">Không tìm thấy khoản chi phù hợp</div>`;
  };
  pk.innerHTML = `<div class="pk-box"><div class="hdl"></div><div class="row"><b class="sp sh-t">Chốt vào mục Chi phí</b><button type="button" class="ib" data-pk-close aria-label="Đóng">${icon('x')}</button></div>
    <div class="sbox" style="margin:10px 0 2px"><input type="search" class="search" placeholder="Tìm khoản chi…" data-pk-q></div>
    <div class="pk-list" id="pkList">${renderOpts()}</div>
    <div class="dp-ft"><button type="button" class="btn o" data-cp-new>${icon('plus', 'i s')}Tạo khoản chi mới</button></div></div>`;
  cancelCloseSmooth(pk);
  const box = pk.querySelector('.pk-box');
  if (box) bindSwipeDismiss(pk, box, closePicker);
  pk.hidden = false;
  document.body.classList.add('lock');
  pk.querySelector('[data-pk-q]')?.addEventListener('input', e => { $('#pkList').innerHTML = renderOpts(e.target.value.trim()); });
  pk.onclick = e => {
    const pick = e.target.closest('[data-cp-id]');
    if (pick) {
      e.stopPropagation();
      const cp = D.ChiPhi.find(x => x.id == pick.dataset.cpId);
      if (!cp) return;
      const prevCp = { ...cp }, prevV = { ...v };
      save('ChiPhi', { ...cp, vendor: info });
      save('Vendor', { ...v, trang_thai: 'Đã chốt' });
      closeSheet();
      toast('Đã chốt vào: ' + cp.hang_muc, () => { save('ChiPhi', prevCp); save('Vendor', prevV); toast('Đã hoàn tác'); });
      return;
    }
    if (e.target.closest('[data-cp-new]')) {
      e.stopPropagation();
      save('Vendor', { ...v, trang_thai: 'Đã chốt' });
      closePicker();
      openForm('ChiPhi', { id: uid(), hang_muc: v.hang_muc ? `${v.hang_muc} — ${v.ten}` : v.ten, ben_chi: 'Chưa chi', vendor: info, ghi_chu: v.gia_tham_khao ? `Giá tham khảo: ${v.gia_tham_khao}` : '' }, true);
    }
  };
}
const QUICK_FILL = {
  'XeCo.trang_thai': ['Chưa đặt', 'Đã cọc', 'Đã đặt', 'Phối hợp nhà gái'],
  'KhachSan.trang_thai': ['Chưa đặt', 'Đã cọc', 'Đã đặt', 'Đặt sớm'],
};
function field([k, label, type, opts], v, sheet, row) {
  v = v ?? '';
  const lbl = sheet === 'Khach' && k === 'xe' ? `<label data-xelbl>${row?.ben === 'Nhà gái' ? 'Đi đưa dâu xuống HP?' : 'Cần xe đưa đón?'}</label>` : `<label>${label}</label>`;
  if (type === 'sel') { const os = opts || O[sheet + '.' + k] || O[k], cur = os.includes(v) ? v : os[0];
    return `${lbl}<div class="opts" role="radiogroup">${os.map(o => `<label><input type="radio" name="${k}" value="${esc(o)}" ${o === cur ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div>`; }
  if (type === 'photos') return photosField(k, label, v);
  if (type === 'area') return `${lbl}<textarea name="${k}">${esc(v)}</textarea>`;
  if (type === 'money') return `<label>${label} <span data-fmt="${k}">${v !== '' ? vnd(v) : ''}</span></label><input name="${k}" inputmode="numeric" value="${esc(v)}" data-money>`;
  if (type === 'num') return `${lbl}<div class="step"><button type="button" data-step="${k}|-1" aria-label="Bớt">−</button><input name="${k}" type="number" inputmode="numeric" min="0" value="${esc(v)}"><button type="button" data-step="${k}|1" aria-label="Thêm">+</button></div>`;
  if (type === 'dateflex' || type === 'dateiso') return dateField(k, label, v, type);
  if (type === 'list') {
    return `${lbl}<input type="hidden" name="${k}" value="${esc(v)}"><button type="button" class="selbox ${v ? '' : 'ph-txt'}" data-pk-s="${sheet}" data-pk-k="${k}" data-pk-t="${esc(label)}"><span class="sp">${esc(v || 'Chọn ' + label.toLowerCase() + '…')}</span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>`;
  }
  const qf = QUICK_FILL[sheet + '.' + k];
  return `${lbl}<input name="${k}" ${type === 'tel' ? 'type="tel"' : ''} value="${esc(v)}">${qf ? `<div class="qfill">${qf.map(o => `<button type="button" data-qfill="${k}|${esc(o)}">${esc(o)}</button>`).join('')}</div>` : ''}`;
}
function readForm(sheet, row, form) {
  const out = { ...row };
  for (const [k, , type] of F[sheet]) {
    const v = form.elements[k].value.trim();
    out[k] = type === 'money' ? (v.replace(/\D/g, '') === '' ? '' : Number(v.replace(/\D/g, ''))) : type === 'num' ? (v === '' ? '' : Number(v)) : v;
  }
  return out;
}
const REQ = {
  Checklist: ['noi_dung', 'Nội dung công việc'],
  ChiPhi: ['hang_muc', 'Hạng mục chi tiết'],
  Khach: ['ten', 'Họ và tên'],
  LichTrinh: ['hoat_dong', 'Hoạt động chính'],
  XeCo: ['loai_xe', 'Loại xe'],
  KhachSan: ['muc_dich', 'Mục đích'],
  SoMung: ['ten', 'Tên người mừng'],
  Vendor: ['ten', 'Tên quán / nhà cung cấp'],
};
function bindPhotoUpload(form, getTitle) {
  let uploading = 0;
  form.querySelectorAll('[data-up]').forEach(wrap => {
    const hid = wrap.querySelector('input[type="hidden"]');
    const fileInp = wrap.querySelector('[data-up-file]');
    const grid = wrap.querySelector('[data-up-grid]');
    const st = wrap.querySelector('[data-up-st]');
    const urlInp = wrap.querySelector('[data-up-urlin]');
    const getList = () => parseImgs(hid.value);
    const setList = arr => { hid.value = arr.join('\n'); drawGrid(); };
    const drawGrid = () => {
      const list = getList();
      grid.innerHTML = list.map((u, i) => `<div class="up-thumb" data-up-view="${i}">${imgTag(u)}<button type="button" class="up-del" data-up-del="${i}" aria-label="Bỏ ảnh">✕</button></div>`).join('')
        + `<button type="button" class="up-add" data-up-pick>${icon('cam')}<span>Chọn ảnh</span></button>`;
    };
    drawGrid();
    wrap.addEventListener('click', e => {
      const delBtn = e.target.closest('[data-up-del]');
      if (delBtn) { e.stopPropagation(); const a = getList(); a.splice(Number(delBtn.dataset.upDel), 1); setList(a); return; }
      const view = e.target.closest('[data-up-view]');
      if (view) { openLightbox(getList(), Number(view.dataset.upView), getTitle()); return; }
      if (e.target.closest('[data-up-pick]')) { fileInp.click(); return; }
      if (e.target.closest('[data-up-addurl]')) {
        const u = safeUrl(urlInp.value);
        if (!u) { toast('Link ảnh chưa hợp lệ', 'err'); urlInp.focus(); return; }
        setList([...getList(), u]);
        urlInp.value = '';
      }
    });
    urlInp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); wrap.querySelector('[data-up-addurl]')?.click(); } });
    fileInp.addEventListener('change', async () => {
      const files = [...(fileInp.files || [])];
      fileInp.value = '';
      if (!files.length) return;
      uploading++;
      st.hidden = false;
      try {
        let okN = 0;
        for (let i = 0; i < files.length; i++) {
          st.textContent = `Đang nén & tải ảnh ${i + 1}/${files.length} lên Drive…`;
          const c = await compressImage(files[i]);
          const res = await api({ action: 'upload', name: c.name, mime: c.mime, data: c.data });
          if (res.url) { setList([...getList(), res.url]); okN++; }
        }
        if (okN) toast(`Đã tải lên ${okN} ảnh`);
      } catch (err) {
        const msg = /Action không hợp lệ/i.test(err.message) ? 'Cần cập nhật Code.gs và triển khai phiên bản mới để tải ảnh' : err.message;
        toast('Lỗi tải ảnh: ' + msg, 'err');
      } finally {
        uploading = Math.max(0, uploading - 1);
        st.hidden = uploading === 0;
        st.textContent = '';
      }
    });
  });
  return () => uploading > 0;
}
function openForm(sheet, row, isNew) {
  const pushBtn = !isNew && sheet === 'Vendor' ? `<div class="v-push-box"><button type="button" class="btn o w" data-v-push>${icon('chi', 'i s')} Chốt vendor này sang mục Chi phí</button></div>` : '';
  const sh = openSheet(`<form><div class="hdl"></div><div class="row"><b class="sp sh-t">${isNew ? 'Thêm mới' : 'Sửa'}</b><button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button></div>
    ${F[sheet].map(f => field(f, row[f[0]], sheet, row)).join('')}${pushBtn}
    <div class="ft"><button class="btn w">Lưu</button>${isNew && sheet === 'Khach' ? `<button type="button" class="btn o" data-save-more>+ Lưu & thêm</button>` : ''}${isNew ? '' : `<button type="button" class="btn d" data-del>Xoá</button>`}</div></form>`);
  const form = sh.querySelector('form');
  const isUploading = bindPhotoUpload(form, () => form.elements.ten?.value || 'Ảnh mẫu');
  form.onsubmit = e => {
    e.preventDefault();
    if (isUploading()) { toast('Đang tải ảnh lên Drive, đợi chút nhé…', 'err'); return; }
    const out = readForm(sheet, row, form);
    const req = REQ[sheet];
    if (req && !out[req[0]]) { toast('Vui lòng nhập ' + req[1].toLowerCase(), 'err'); form.elements[req[0]]?.focus(); return; }
    if (sheet === 'SoMung' && !num(out.so_tien)) { toast('Vui lòng nhập số tiền', 'err'); form.elements.so_tien?.focus(); return; }
    // Nếu đánh dấu "Đã chi" mà để trống "Đã thanh toán", tự điền bằng Thực chi / Dự kiến để số liệu khớp
    if (sheet === 'ChiPhi' && out.ben_chi === 'Đã chi' && out.da_tra === '') {
      const est = num(out.thuc_chi) || num(out.du_kien);
      if (est) out.da_tra = est;
    }
    const prevChecklist = sheet === 'Checklist' ? { ...row } : null;
    closeSheet();
    save(sheet, out);
    if (sheet === 'Checklist' && prevChecklist?.trang_thai !== 'Đã xong' && out.trang_thai === 'Đã xong') {
      celebrateTask(out, prevChecklist);
    } else {
      toast(isNew ? 'Đã thêm mới thành công' : 'Đã lưu thay đổi');
    }
  };
  sh.querySelector('[data-v-push]')?.addEventListener('click', () => {
    if (isUploading()) { toast('Đang tải ảnh lên Drive, đợi chút nhé…', 'err'); return; }
    const out = readForm(sheet, row, form);
    if (!out.ten) { toast('Vui lòng nhập tên quán / nhà cung cấp', 'err'); form.elements.ten?.focus(); return; }
    openLinkChiPhi(out);
  });
  if (sheet === 'Khach') {
    form.addEventListener('change', e => {
      if (e.target.name === 'ben') {
        const l = form.querySelector('[data-xelbl]');
        if (l) l.textContent = e.target.value === 'Nhà gái' ? 'Đi đưa dâu xuống HP?' : 'Cần xe đưa đón?';
      }
    });
  }
  sh.querySelector('[data-save-more]')?.addEventListener('click', () => {
    const out = readForm(sheet, row, form);
    if (!out.ten) { toast('Vui lòng nhập họ và tên', 'err'); form.elements.ten.focus(); return; }
    save(sheet, out);
    toast('Đã thêm ' + out.ten);
    openForm('Khach', { id: uid(), ben: out.ben, nhom: out.nhom, so_nguoi: 1, moi: 'Chưa mời', hinh_thuc: out.hinh_thuc || 'Mời thiệp', xac_nhan: 'Dự kiến', xe: 'Không' }, true);
    $('#sheet form [name="ten"]')?.focus();
  });
  sh.querySelector('[data-del]')?.addEventListener('click', () => {
    openConfirm({ title: 'Xoá mục này?', msg: 'Bạn có thể bấm Hoàn tác ngay nếu lỡ tay xoá nhầm.', okText: 'Xoá', cancelText: 'Giữ lại', danger: true, img: 'mascot/think' }).then(ok => {
      if (!ok) return;
      const prev = { ...row };
      closeSheet();
      del(sheet, row.id);
      toast('Đã xoá mục', () => { save(sheet, prev); toast('Đã khôi phục'); });
    });
  });
}
function settings() {
  if (!D) return toast('Vui lòng nhập mã truy cập trước', 'err');
  const r = getRole();
  const roleBox = r ? `<div class="role-chip"><img src="${IMG(r === 'vo' ? 'dress' : 'suit')}" alt=""><div class="sp"><b>${r === 'vo' ? 'Cô dâu' : 'Chú rể'}</b><small>${r === 'vo' ? 'Sổ cưới trên máy của vợ' : 'Sổ cưới trên máy của chồng'}</small></div></div>` : '';
  const sfxOn = isSfxOn();
  const sh = openSheet(`<form><div class="hdl"></div><div class="row"><b class="sp sh-t">Cài đặt</b><button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button></div>
    ${roleBox}
    <div class="set-tog ${sfxOn ? 'on' : ''}" id="sfxToggle" role="switch" aria-checked="${sfxOn}" tabindex="0">
      <div class="sp"><b>Âm thanh tương tác dịu nhẹ</b><small>Tiếng chuông khẽ khi tick việc, thả tim & mở thư</small></div>
      <span class="sw-pill" aria-hidden="true"></span>
    </div>
    ${dateField('ngay_cuoi', 'Ngày cưới (ngày tiệc chính)', cfg('ngay_cuoi'), 'dateiso')}
    ${dateField('sinh_co_dau', 'Ngày sinh cô dâu (dương lịch, để xem Kim Lâu)', cfg('sinh_co_dau'), 'dateiso')}
    ${dateField('ngay_ky_niem', 'Ngày kỷ niệm của hai đứa (tuỳ chọn)', cfg('ngay_ky_niem'), 'dateiso')}
    <label>Ngân sách 2 vợ chồng (không tính phần bố mẹ lo) <span data-fmt="ngan_sach">${cfg('ngan_sach') ? vnd(cfg('ngan_sach')) : ''}</span></label><input name="ngan_sach" inputmode="numeric" data-money value="${esc(cfg('ngan_sach'))}">
    ${field(['mam_trai', 'Người / mâm nhà trai', 'num'], cfg('mam_trai'))}${field(['mam_gai', 'Người / mâm nhà gái', 'num'], cfg('mam_gai'))}
    <button class="btn w">Lưu</button>
    <button type="button" class="btn o w" data-act="share">${icon('copy', 'i s')} Copy link cho người ấy</button>
    <p class="m" style="font-size:12px;color:var(--mute)">Link chứa mã truy cập: ai có link đều xem & sửa được, chỉ gửi riêng cho nhau.</p>
    <button type="button" class="btn d w" data-act="logout">Ngắt kết nối máy này</button></form>`);
  const form = sh.querySelector('form');
  const tog = sh.querySelector('#sfxToggle');
  if (tog) {
    const flip = () => {
      const next = !isSfxOn();
      setSfxOn(next);
      tog.classList.toggle('on', next);
      tog.setAttribute('aria-checked', String(next));
      if (next) { playSfx('chime'); haptic(10); }
    };
    tog.addEventListener('click', flip);
    tog.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  }
  form.onsubmit = e => {
    e.preventDefault();
    for (const k of ['ngay_cuoi', 'sinh_co_dau', 'ngay_ky_niem', 'ngan_sach', 'mam_trai', 'mam_gai']) {
      let v = form.elements[k].value.trim();
      if (!['ngay_cuoi', 'sinh_co_dau', 'ngay_ky_niem'].includes(k)) v = v.replace(/\D/g, '') === '' ? '' : Number(v.replace(/\D/g, ''));
      if (String(v) !== String(cfg(k) ?? '')) save('CaiDat', { key: k, value: v });
    }
    closeSheet();
    toast('Đã lưu cài đặt');
  };
}
const BRIDE_QUEST_KEY = 'wd_bride_quest_done';
const isBrideQuestPending = () => localStorage.getItem(BRIDE_QUEST_KEY) !== '1';
const GATE = { fails: 0, hint: 0, show: false, tap: 0, busy: false, fx: null, step: 0, pendingKey: '', pendingData: null };
const GATE_HINTS = [
  'Mật mã chia làm đôi: <b>4 số của vợ</b> ♥ <b>4 số của chồng</b> — luôn ưu tiên vợ trước, chồng sau nhé.',
  'Hai cột mốc đặc biệt nhất mỗi năm mà tụi mình luôn nhớ để chúc mừng nhau đó vợ yêu.',
  'Vẫn chưa nhớ ra hả vợ? Thế là nợ chồng một ly trà sữa full topping rồi — nhắn chồng nhắc nhỏ cho nè.',
];
const GATE_FAILS = [
  'Suýt đúng rồi vợ ơi! Nhớ ưu tiên phần của vợ trước, của chồng sau nha.',
  'Ơ kìa, quên mật mã tình yêu của vợ chồng mình hả? Bấm gợi ý thử xem nào vợ.',
  'Chồng sắp dỗi nhẹ rồi đó nha — thử xem gợi ý hoặc nhắn hỏi chồng đi vợ yêu!',
];
const GATE_TAPS = [
  'Bí mật của riêng hai vợ chồng mình, không tiết lộ cho ai đâu nha.',
  'Nhập đủ 8 số là mở ra cả hành trình cưới của tụi mình liền đó.',
  'Hôm nay vợ xinh lắm, mở khóa vào xem kế hoạch ngày chung đôi thôi nào.',
];
const GATE_QUEST_STEPS = [
  {
    id: 'key',
    mode: 'couple',
    title: 'Mật mã tình yêu',
    defaultShow: false,
    bubble: 'Chào vợ yêu, nhập mật mã riêng của tụi mình để mở sổ cưới nha.',
    btnLabel: 'Mở sổ cưới',
    shortErr: 'Nhập đủ 8 chữ số đã vợ ơi (4 số của vợ + 4 số của chồng nhé).',
    wrongErr: 'Mật mã chưa đúng rồi vợ ơi — thử lại hoặc bấm gợi ý bên dưới nha.',
    hints: GATE_HINTS,
    fails: GATE_FAILS,
    taps: GATE_TAPS,
    winBubble: 'Vợ nhớ chuẩn không cần chỉnh luôn!',
    reveal: {
      img: 'heart',
      tone: '',
      kicker: 'Mật mã tình yêu',
      title: 'Chưa dễ thế đâu vợ ơi',
      msg: 'Qua ải đầu mượt quá ta, nhưng chồng còn muốn thử trí nhớ của vợ thêm chút nữa nè.',
      next: 'Chuyển sang câu tiếp theo…',
      delay: 4800,
    },
  },
  {
    id: 'chatible',
    mode: 'date',
    hash: 'zpo8g',
    title: 'Ngày mình bắt đầu',
    defaultShow: true,
    promptTag: 'Kỷ niệm tụi mình',
    prompt: 'Ngày đầu tiên vợ chồng mình quen nhau là ngày nào nhỉ?',
    bubble: 'Qua ải đầu mượt quá ta! Giờ thử trí nhớ vợ yêu chút nha ♥',
    btnLabel: 'Gửi đáp án cho chồng',
    shortErr: 'Nhập đủ 8 chữ số Ngày / Tháng / Năm đã vợ ơi (thêm số 0 ở trước nếu có nha).',
    wrongErr: 'Chưa đúng ngày đó rồi vợ ơi — nhớ thêm số 0 trước ngày/tháng hoặc xem gợi ý bên dưới nha.',
    hints: [
      'Nhập đủ <b>8 chữ số</b> dạng <b>Ngày / Tháng / Năm</b> (ví dụ ngày 9 thì nhập <b>09</b>) nha vợ yêu.',
      'Một ngày đầu hạ nhiều năm trước — khi hai đứa còn xa lạ mà lại bắt đầu câu chuyện từ dòng tin nhắn ngẫu nhiên trên <b>Chatible</b> đó.',
      'Vẫn chưa nhớ ra ngày mình quen nhau hả vợ? Vậy là ghi sổ nợ chồng một điều ước rồi nha — nhắn chồng nhắc nhỏ cho nè ♥',
    ],
    fails: [
      'Suýt trúng rồi vợ ơi! Nhớ lại hôm tụi mình nhắn tin ngẫu nhiên trên Chatible xem nào.',
      'Ơ kìa, thử kiểm tra xem vợ đã gõ đủ số 0 ở trước ngày và tháng chưa nha.',
      'Quên ngày đầu tiên quen chồng là chồng dỗi thật đó nha — bấm gợi ý đi vợ yêu!',
    ],
    taps: [
      'Nhờ dòng tin nhắn ngẫu nhiên ngày ấy mới có tụi mình hôm nay đó.',
      'Gõ 2 số ngày, 2 số tháng và 4 số năm nha vợ yêu.',
      'Cố lên nào vợ ơi, sắp mở được sổ cưới rồi đó!',
    ],
    winBubble: 'Trí nhớ vợ yêu đỉnh thật sự đó ♥',
    reveal: {
      img: 'envelope',
      tone: 'gold',
      kicker: 'Ngày mình bắt đầu',
      title: '03 · 06 · 2017',
      isDate: true,
      msg: 'Từ một dòng tin nhắn ngẫu nhiên ngày ấy, tụi mình đã nắm tay nhau đi tới tận hôm nay.',
      next: 'Chồng hỏi vợ câu cuối…',
      delay: 5200,
    },
  },
  {
    id: 'hanoi',
    mode: 'date',
    hash: '1bsqx30',
    isFinal: true,
    title: 'Ngày về bên nhau',
    defaultShow: true,
    promptTag: 'Chồng hỏi vợ câu cuối',
    prompt: 'Ngày đầu tiên anh lên Hà Nội, chính thức ở chung với em sau bao nhiêu năm yêu xa là ngày nào nhỉ?',
    bubble: 'Vợ trả lời đúng là mở sổ cưới luôn ♥',
    btnLabel: 'Mở sổ cưới của tụi mình',
    shortErr: 'Nhập đủ 8 chữ số Ngày / Tháng / Năm đã vợ ơi (thêm số 0 ở trước nếu có nha).',
    wrongErr: 'Chưa phải ngày này rồi vợ yêu ơi — thử nhớ lại hoặc xem gợi ý của chồng nha.',
    hints: [
      'Vẫn là <b>8 chữ số</b> dạng <b>Ngày / Tháng / Năm</b> — ngày tụi mình chính thức khép lại quãng thời gian yêu xa, về ở chung đó em.',
      'Một ngày xuân sau Tết chưa lâu — khi anh xách hành lý lên Hà Nội làm việc và bước vào hành trình ở gần em.',
      'Quên ngày đặc biệt này là chồng dỗi nhẹ đó nha vợ yêu — mau nhắn chồng để chồng bật mí nhỏ cho nè ♥',
    ],
    fails: [
      'Chưa đúng ngày này rồi vợ ơi — nhớ lại ngày anh chính thức lên Hà Nội ở chung với em xem nào.',
      'Gần lắm rồi đó vợ! Kiểm tra lại xem ngày và tháng đã gõ đủ 2 chữ số chưa nha.',
      'Quyết định đúng nhất đời anh mà vợ quên mất rồi hả? Bấm gợi ý bên dưới đi nè vợ yêu ♥',
    ],
    taps: [
      'Lên Hà Nội làm việc và ở gần em là quyết định đúng nhất của anh.',
      'Câu cuối rồi đó vợ yêu, nhập đúng là mở cánh cửa sổ cưới liền luôn!',
      'Từ bao năm yêu xa tới ngày sắp về chung một nhà — thương vợ nhiều lắm ♥',
    ],
    winBubble: 'Đúng chuẩn hết cả rồi, thương vợ nhiều lắm ♥',
    reveal: {
      img: 'house',
      tone: 'gold',
      kicker: 'Về chung một nhà',
      title: '17 · 03 · 2024',
      isDate: true,
      msg: 'Quyết định đúng nhất của anh khi lên Hà Nội làm việc và ở gần em.',
      next: 'Đang mở sổ cưới của tụi mình…',
      delay: 5000,
    },
  },
];

function setGateMood(mood, text) {
  const m = $('#gtMascot'), img = m?.querySelector('img'), b = $('#gtBubble');
  if (img) img.src = IMG('mascot/' + mood);
  if (m) {
    m.classList.remove('ok', 'err');
    void m.offsetWidth;
    if (mood === 'alert') m.classList.add('err');
    else if (mood === 'wave') m.classList.add('ok');
  }
  if (b && text) {
    b.textContent = text;
    b.style.animation = 'none';
    void b.offsetWidth;
    b.style.animation = '';
  }
}

function stopGateFx() {
  if (!GATE.fx) return;
  cancelAnimationFrame(GATE.fx.raf);
  window.removeEventListener('resize', GATE.fx.resize);
  GATE.fx = null;
}

function spawnGateHearts() {
  const host = document.createElement('div');
  host.className = 'gt-confetti';
  const colors = ['#be2646', '#dd5270', '#efb4c3', '#d4aa75', '#e8cba0'];
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('span');
    s.className = 'gt-cf';
    s.style.background = colors[i % colors.length];
    const ang = (Math.PI * 2 * i) / 26 + (Math.random() - 0.5) * 0.35;
    const dist = 75 + Math.random() * 145;
    s.style.setProperty('--dx', Math.round(Math.cos(ang) * dist) + 'px');
    s.style.setProperty('--dy', Math.round(Math.sin(ang) * dist - 36) + 'px');
    s.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 240) + 'deg');
    s.style.animationDelay = (Math.random() * 0.12).toFixed(2) + 's';
    host.appendChild(s);
  }
  document.body.appendChild(host);
  setTimeout(() => host.remove(), 1300);
}

function startGateFx(canvas) {
  stopGateFx();
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, dpr = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const petalColors = ['rgba(226,154,172,.52)', 'rgba(237,188,200,.62)', 'rgba(212,124,146,.42)', 'rgba(218,184,144,.48)'];
  const makePetal = randomY => ({
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -24 - Math.random() * 60,
    size: 7.5 + Math.random() * 7.5,
    vy: 0.28 + Math.random() * 0.42,
    vx: (Math.random() - 0.5) * 0.22,
    swayAmp: 0.25 + Math.random() * 0.45,
    swaySpd: 0.008 + Math.random() * 0.012,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.014,
    flip: Math.random() * Math.PI * 2,
    vflip: 0.014 + Math.random() * 0.018,
    color: petalColors[Math.floor(Math.random() * petalColors.length)],
  });
  const makeMote = () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1 + Math.random() * 1.8,
    vy: -0.1 - Math.random() * 0.18,
    phase: Math.random() * Math.PI * 2,
    spd: 0.018 + Math.random() * 0.02,
  });

  const petals = reduced ? [] : Array.from({ length: 13 }, () => makePetal(true));
  const motes = reduced ? [] : Array.from({ length: 18 }, makeMote);
  const bursts = [];

  const drawPetalShape = (s, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.9, -s * 0.65, s * 0.85, s * 0.55, 0, s);
    ctx.bezierCurveTo(-s * 0.85, s * 0.55, -s * 0.9, -s * 0.65, 0, -s);
    ctx.fill();
  };
  const drawHeartShape = (s, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(s * 0.55, -s * 0.45, s * 1.15, s * 0.15, 0, s);
    ctx.bezierCurveTo(-s * 1.15, s * 0.15, -s * 0.55, -s * 0.45, 0, s * 0.35);
    ctx.fill();
  };

  const burst = (x, y, mode = 'tap') => {
    const grand = mode === 'unlock';
    const celebrate = mode === 'step';
    canvas.classList.add('top');
    const count = grand ? 54 : celebrate ? 34 : 11;
    const colors = grand || celebrate
      ? ['#be2646', '#d84d6c', '#efb4c3', '#d4aa75', '#e8cba0', '#f7dce3']
      : ['#d85b77', '#efb7c4', '#d4aa75', '#e7c99f'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd = grand ? 2.8 + Math.random() * 5.4 : celebrate ? 2.1 + Math.random() * 4.2 : 1.1 + Math.random() * 2.2;
      bursts.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (grand ? 2.4 : celebrate ? 1.9 : 1.1),
        g: grand ? 0.075 : celebrate ? 0.062 : 0.045,
        drag: 0.978,
        size: grand ? 5.5 + Math.random() * 5.5 : celebrate ? 4.8 + Math.random() * 4.6 : 3.5 + Math.random() * 3.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.16,
        flip: Math.random() * Math.PI * 2,
        vflip: 0.08 + Math.random() * 0.1,
        life: 1,
        decay: grand ? 0.01 + Math.random() * 0.008 : celebrate ? 0.013 + Math.random() * 0.009 : 0.022 + Math.random() * 0.012,
        kind: (grand || celebrate) ? (i % 4 === 0 ? 'heart' : i % 3 === 0 ? 'foil' : i % 5 === 0 ? 'spark' : 'petal') : (i % 3 === 0 ? 'spark' : 'petal'),
        color: colors[i % colors.length],
      });
    }
  };

  const step = () => {
    if (!canvas.isConnected) { stopGateFx(); return; }
    ctx.clearRect(0, 0, w, h);

    for (const m of motes) {
      m.y += m.vy; m.phase += m.spd;
      if (m.y < -8) { m.y = h + 8; m.x = Math.random() * w; }
      const a = 0.12 + (Math.sin(m.phase) * 0.5 + 0.5) * 0.34;
      ctx.fillStyle = `rgba(197,155,109,${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const p of petals) {
      p.phase += p.swaySpd;
      p.x += p.vx + Math.sin(p.phase) * p.swayAmp;
      p.y += p.vy;
      p.rot += p.vrot;
      p.flip += p.vflip;
      if (p.y > h + 28) Object.assign(p, makePetal(false));
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(0.45 + 0.55 * Math.abs(Math.cos(p.flip)), 1);
      drawPetalShape(p.size, p.color);
      ctx.restore();
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.vx *= b.drag; b.vy = b.vy * b.drag + b.g;
      b.x += b.vx; b.y += b.vy;
      b.rot += b.vrot; b.flip += b.vflip;
      b.life -= b.decay;
      if (b.life <= 0) { bursts.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, b.life * 1.25));
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      if (b.kind === 'foil') {
        ctx.scale(Math.cos(b.flip), 1);
        ctx.fillStyle = b.color;
        ctx.fillRect(-b.size * 0.65, -b.size * 0.35, b.size * 1.3, b.size * 0.7);
      } else if (b.kind === 'heart') {
        drawHeartShape(b.size, b.color);
      } else if (b.kind === 'spark') {
        ctx.fillStyle = b.color;
        const s = b.size;
        ctx.beginPath();
        ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0);
        ctx.quadraticCurveTo(0, 0, 0, s); ctx.quadraticCurveTo(0, 0, -s, 0);
        ctx.quadraticCurveTo(0, 0, 0, -s);
        ctx.fill();
      } else {
        ctx.scale(0.4 + 0.6 * Math.abs(Math.cos(b.flip)), 1);
        drawPetalShape(b.size, b.color);
      }
      ctx.restore();
    }

    if (!bursts.length && canvas.classList.contains('top')) canvas.classList.remove('top');
    GATE.fx.raf = requestAnimationFrame(step);
  };

  GATE.fx = { raf: 0, resize, burst };
  step();
}

