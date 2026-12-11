// ---------- Xếp mâm (tab Khách mời) ----------
// Mỗi dòng Khach gán vào mâm qua cột `mam`: "3" hoặc "3,4" (hộ đông hơn 1 mâm). Tên mâm / mâm chay lưu ở CaiDat `xep_mam`.
const mamOf = s => [...new Set(String(s || '').split(/[,\s]+/).map(Number).filter(n => Number.isInteger(n) && n > 0))].sort((a, b) => a - b);
const isVeg = r => /chay/i.test(r.ghi_chu || '');
const seatN = r => Math.max(1, num(r.so_nguoi));
const seatColOk = () => !D.Khach.length || D.Khach.some(r => 'mam' in r);
const mamMeta = () => getJsonCfg('xep_mam', {});
// Chia n người của 1 hộ vào các mâm đã gán: lấp đầy từng mâm, phần dư dồn vào mâm cuối
const spread = (nos, n, per) => nos.map((no, i) => { const k = i === nos.length - 1 ? n : Math.min(per, n); n -= k; return [no, k]; });

// Xếp tự động các hộ chưa có mâm; giữ nguyên hộ đã xếp. Trả về [{ id, mam }]
function planSeats(rows, per, chay = new Set()) {
  const occ = {}, use = (no, n, g) => { const o = occ[no] ||= { n: 0, g: new Set() }; o.n += n; o.g.add(g); };
  for (const r of rows) spread(mamOf(r.mam), seatN(r), per).forEach(([no, k]) => use(no, k, r.nhom || ''));
  const minT = Math.ceil(sum(rows, seatN) / per);
  const order = sortByPreferredOrder([...new Set(rows.map(r => r.nhom || ''))], DEF_OPTS['Khach.nhom'] || [], '');
  const todo = rows.filter(r => !mamOf(r.mam).length)
    .sort((a, b) => order.indexOf(a.nhom || '') - order.indexOf(b.nhom || '') || seatN(b) - seatN(a));
  const free = no => per - (occ[no]?.n || 0);
  // k mâm trống có số nhỏ nhất, chừa mâm chay cho khách ăn chay
  const fresh = (k, veg) => { const out = []; for (let no = 1; out.length < k; no++) if (!occ[no]?.n && (veg || !chay.has(no))) out.push(no); return out; };
  const out = [];
  for (const r of todo) {
    const n = seatN(r), g = r.nhom || '', veg = isVeg(r);
    let nos;
    if (n > per) nos = fresh(Math.ceil(n / per), veg);
    else {
      const busy = Object.keys(occ).map(Number).sort((a, b) => a - b).filter(no => occ[no].n && free(no) >= n && (veg || !chay.has(no)));
      const pick = (veg && [...chay].sort((a, b) => a - b).find(no => free(no) >= n))
        || busy.find(no => occ[no].g.has(g))
        || (Object.values(occ).filter(o => o.n).length >= minT && busy[0]) // đã đủ số mâm dự tính thì ghép vào chỗ còn trống
        || fresh(1, veg)[0];
      nos = [pick];
    }
    spread(nos, n, per).forEach(([no, k]) => use(no, k, g));
    out.push({ id: r.id, mam: nos.join(',') });
  }
  return out;
}

function seatLayout(ben) {
  const g = guests(ben), per = g.per, meta = mamMeta();
  const rows = g.rows.filter(r => r.xac_nhan !== 'Không đi');
  const byNo = {};
  let maxNo = 0;
  for (const r of rows) {
    const nos = mamOf(r.mam);
    spread(nos, seatN(r), per).forEach(([no, k]) => (byNo[no] ||= []).push({ r, k }));
    if (nos.length) maxNo = Math.max(maxNo, nos[nos.length - 1]);
  }
  const named = Object.keys(meta).filter(k => k.startsWith(ben + '|')).map(k => Number(k.split('|')[1]));
  const count = Math.max(g.tables, maxNo, ...named);
  const tables = Array.from({ length: count }, (_, i) => {
    const no = i + 1, m = meta[`${ben}|${no}`] || {}, list = byNo[no] || [];
    return { no, ten: m.ten || '', chay: !!m.chay, list, people: sum(list, x => x.k) };
  });
  const todo = rows.filter(r => !mamOf(r.mam).length);
  const groups = sortByPreferredOrder([...new Set(rows.map(r => r.nhom || ''))], DEF_OPTS['Khach.nhom'] || [], '');
  const col = r => r.nhom ? SM_PAL[groups.indexOf(r.nhom) % SM_PAL.length] : '#998f88';
  return { per, tables, todo, rows, groups, col, total: sum(rows, seatN), seated: sum(rows.filter(r => mamOf(r.mam).length), seatN), hasChay: tables.some(t => t.chay) };
}

// Đang "cầm" hộ khách nào (chạm chip rồi chạm mâm để đặt), mâm vừa được đặt khách
let smSel = '', smPop = 0;
const SM_PAL = ['#be2646', '#2563eb', '#b45309', '#2f7d4e', '#7c3aed', '#0e7490', '#c2410c', '#be185d'];
const ini = r => (String(r.ten || '').trim().split(/\s+/).pop()[0] || '?').toUpperCase();

function seatChip(r, k, t, L) {
  const veg = isVeg(r), warn = veg && L.hasChay && !(t && t.chay);
  const n = seatN(r);
  return `<button type="button" class="sm-g ${warn ? 'warn' : ''} ${String(r.id) === smSel ? 'on' : ''}" data-sm-g="${esc(r.id)}" style="--c:${L.col(r)}"><i class="sm-gd"></i>${veg ? '<i class="sm-leaf">chay</i>' : ''}<span class="sm-gn">${esc(r.ten || '(chưa có tên)')}</span><small>${k !== n ? `${k}/${n}` : n}</small></button>`;
}
// Mâm cỗ nhìn từ trên xuống (SVG, toạ độ -60..60): món cố định ở giữa, mỗi chỗ 1 bộ bát đũa, ghế đôn quanh mâm
// Món giữa mâm: gà luộc (mâm chay: đậu rán), xôi gấc, nem, bát canh, chén nước chấm
const SM_DISH = veg => `<circle cx="-7" cy="-6" r="8.5" fill="#fff" stroke="#e6d6bb"/>` + (veg
  ? `<rect x="-12" y="-10" width="4.6" height="4.6" rx="1" fill="#e8b94f"/><rect x="-6.6" y="-10" width="4.6" height="4.6" rx="1" fill="#dba640"/><rect x="-9.3" y="-4.8" width="4.6" height="4.6" rx="1" fill="#e8b94f"/>`
  : `<ellipse cx="-7" cy="-6" rx="5.8" ry="4.3" fill="#eab64a"/><ellipse cx="-8.4" cy="-7.2" rx="2.6" ry="1.6" fill="#f6d68a"/><path d="M-2 -4.5l3 1.6" stroke="#d99a2b" stroke-width="1.6" stroke-linecap="round"/>`) +
  `<circle cx="8" cy="-5" r="7.5" fill="#fff" stroke="#e6d6bb"/><circle cx="8" cy="-5" r="5.2" fill="#d8443a"/><circle cx="6.4" cy="-6.6" r="1.4" fill="#ee7a6c"/><circle cx="9.6" cy="-3.6" r=".9" fill="#f2b05e"/>` +
  `<circle cx="-6" cy="9" r="7.5" fill="#fff" stroke="#e6d6bb"/><g fill="#c7873a" stroke="#a96a26" stroke-width=".5"><rect x="-10.5" y="5.4" width="9" height="2.4" rx="1.2"/><rect x="-10.5" y="8.2" width="9" height="2.4" rx="1.2"/><rect x="-10.5" y="11" width="9" height="2.4" rx="1.2"/></g>` +
  `<circle cx="8" cy="9" r="7" fill="#fff" stroke="#e6d6bb"/><circle cx="8" cy="9" r="5.3" fill="${veg ? '#9cc97a' : '#a9c97f'}"/><circle cx="6.6" cy="7.8" r="1.3" fill="#e9f3dc"/><circle cx="9.6" cy="10.2" r="1" fill="#e46a4f"/>` +
  `<circle cx="1" cy="1.5" r="2.8" fill="#fff" stroke="#e6d6bb"/><circle cx="1" cy="1.5" r="1.8" fill="#f0b23f"/>`;
const smPt = (a, R) => [R * Math.sin(a * Math.PI / 180), -R * Math.cos(a * Math.PI / 180)].map(v => v.toFixed(2));
// SVG tự đủ (xmlns, chữ ghi thẳng thuộc tính) để dùng được cả trên trang lẫn khi vẽ vào ảnh xuất
function traySvg(t, L) {
  const seats = t.list.flatMap(x => Array(x.k).fill(x.r)), N = Math.max(L.per, seats.length), ang = i => i * 360 / N;
  // vòng cung nối các ghế liền nhau của cùng 1 hộ
  const arcs = [];
  for (let i = 0; i < seats.length;) {
    let j = i;
    while (j + 1 < seats.length && seats[j + 1] === seats[i]) j++;
    if (j > i) {
      const c = L.col(seats[i]), a0 = ang(i), a1 = ang(j);
      arcs.push(j - i + 1 === N ? `<circle r="48" fill="none" stroke="${c}" stroke-width="5" opacity=".3"/>`
        : `<path d="M${smPt(a0, 48)}A48 48 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${smPt(a1, 48)}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity=".3"/>`);
    }
    i = j + 1;
  }
  const places = Array.from({ length: N }, (_, i) => {
    const r = seats[i], a = ang(i).toFixed(1);
    // bát ngửa có cơm khi có người, bát úp khi ghế trống; đôi đũa đặt cạnh bát
    const bowl = r ? `<circle cy="-26" r="4.3" fill="#fff" stroke="#c9b08a" stroke-width=".8"/><circle cy="-26" r="2.6" fill="#fbf8f1"/>`
      : `<circle cy="-26" r="4.3" fill="#ebdfc9" stroke="#d3bf9c" stroke-width=".8"/><circle cy="-26" r="1.6" fill="none" stroke="#d3bf9c" stroke-width=".7"/>`;
    const seat = !r ? `<circle cy="-48" r="9" fill="#efe3cf" stroke="#d6bf98" stroke-width="1.2"/><circle cy="-48" r="5.5" fill="none" stroke="#e0ceb0" stroke-width="1"/>`
      : `<circle cy="-48" r="11.2" fill="#c9a274"/><circle cy="-48" r="9.6" fill="${i >= L.per ? '#be2646' : L.col(r)}" stroke="#fff" stroke-width="1.6"/>` +
        `<text y="-48" transform="rotate(${-a} 0 -48)">${esc(ini(r))}</text><title>${esc(r.ten || '')}</title>`;
    return `<g transform="rotate(${a})">${bowl}<path d="M5.6 -30.5v8.5M7.2 -30.5v8.5" stroke="#9b7247" stroke-width=".9" stroke-linecap="round"/>${seat}</g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" class="sm-svg" viewBox="-60 -60 120 120" aria-hidden="true">${arcs.join('')}
      <circle r="36" fill="${t.chay ? '#9fc7a8' : '#c8954a'}"/><circle r="34" fill="${t.chay ? '#dcefe0' : '#e9c98c'}"/><circle r="31" fill="${t.chay ? '#eef8f0' : '#f6e6c4'}" stroke="${t.chay ? '#c4e2cb' : '#e2c48f'}" stroke-width=".8"/>
      ${SM_DISH(t.chay)}<g font-family="'Be Vietnam Pro',Arial,sans-serif" font-size="9.5" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="central">${places}</g></svg>`;
}
function seatTray(t, L, sel) {
  let st = '';
  if (sel) {
    const n = seatN(sel), cur = mamOf(sel.mam).includes(t.no);
    st = cur ? 'cur' : (n > L.per ? !t.people : L.per - t.people >= n) && (isVeg(sel) || !t.chay) ? 'fit' : 'dim'; // mâm chay để dành cho khách ăn chay, như planSeats
  }
  const full = t.people === L.per;
  return `<button type="button" class="sm-tbl ${st}" data-sm-t="${t.no}" aria-label="Mâm ${t.no}${t.ten ? ', ' + esc(t.ten) : ''}${t.chay ? ', mâm chay' : ''}, ${t.people} trên ${L.per} người">
    <span class="sm-ring">${traySvg(t, L)}</span>
    <b>Mâm ${t.no}${t.chay ? ' <i class="sm-leaf">chay</i>' : ''}</b>${t.ten ? `<span class="sm-tn">${esc(t.ten)}</span>` : ''}<span class="sm-cap">${t.people}/${L.per}${full ? ' · đủ' : ''}</span></button>`;
}
function mamList() {
  const L = seatLayout(S.ben), q = S.q.trim().toLowerCase();
  const hit = r => match(r);
  const sel = L.rows.find(r => String(r.id) === smSel), groups = L.groups;
  if (!sel) smSel = '';
  const todo = L.todo.filter(hit);
  const tables = L.tables.filter(t => !q || t.list.some(x => hit(x.r)) || t.ten.toLowerCase().includes(q) || `mâm ${t.no}` === q);
  const pop = smPop; smPop = 0;
  const cards = tables.map(t => `<div class="sm-m ${t.people > L.per ? 'over' : ''} ${t.chay ? 'veg' : ''} ${pop === t.no ? 'pop' : ''}">${seatTray(t, L, sel)}</div>`).join('');
  const next = L.tables.length + 1;
  const add = sel && !q ? `<div class="sm-m"><button type="button" class="sm-tbl fit sm-new" data-sm-t="${next}"><span class="sm-ring"><span class="sm-plate">＋</span></span><b>Mâm mới</b><span class="sm-cap">Mâm ${next}</span></button></div>` : '';
  const legend = groups.length > 1 ? `<div class="sm-lg">${groups.map(g => `<span style="--c:${g ? SM_PAL[groups.indexOf(g) % SM_PAL.length] : '#998f88'}"><i></i>${esc(g || 'Chưa phân nhóm')}</span>`).join('')}</div>` : '';
  const dock = sel ? `<div class="sm-dock hold"><div class="sm-th"><span class="sm-gd" style="--c:${L.col(sel)}"></span><b class="sp">${esc(sel.ten || 'Khách')}</b>
      <button type="button" class="btn o sm" data-sm-pk>Danh sách</button><button type="button" class="btn o sm" data-sm-x>Huỷ</button></div>
      <div class="sm-hint">${seatN(sel)} người · chạm vào mâm sáng viền để đặt${seatN(sel) > L.per ? ` · cần ${Math.ceil(seatN(sel) / L.per)} mâm liền nhau` : ''}</div></div>`
    : todo.length ? `<div class="sm-dock"><div class="sm-th"><b>Chưa xếp mâm</b><span class="sm-cap">${todo.length} hộ · ${sum(todo, seatN)} người</span></div>
      <div class="sm-gs sm-scroll">${todo.map(r => seatChip(r, seatN(r), null, L)).join('')}</div></div>` : '';
  if (!L.rows.length) return empty('Chưa có khách nào (trừ khách "Không đi")');
  if (q && !todo.length && !tables.length) return empty('Không tìm thấy khách này');
  return `<div class="sm-stage">Sân khấu · ${esc(S.ben)}</div>${legend}<div class="sm-hall">${cards}${add}</div>${dock}`;
}
function xepMam() {
  const L = seatLayout(S.ben), gt = guests('Nhà trai'), gg = guests('Nhà gái');
  const warn = seatColOk() ? '' : `<div class="card sm-warn">${icon('alert', 'i s')} Sheet <b>Khach</b> chưa có cột <b>mam</b>. Mở Google Sheets, gõ <b>mam</b> vào ô trống đầu tiên của dòng tiêu đề (dòng 1) rồi bấm ⟳ để tải lại. Chưa có cột này thì xếp mâm sẽ không được lưu.</div>`;
  const pct = L.total ? Math.round(L.seated / L.total * 100) : 0;
  return seg('ksub', KSUB) +
    pillbar('ben', [['Nhà trai', `Nhà trai (${gt.people})`], ['Nhà gái', `Nhà gái (${gg.people})`]]) + warn + `
  <div class="card hero compact"><div class="row"><div class="sp"><small>Đã xếp chỗ</small><div class="big" style="font-size:30px">${L.seated}<span style="font-size:17px">/${L.total} người</span></div></div>
    <div style="text-align:right"><div class="big" style="font-size:28px">${L.tables.length}</div><small>mâm ${L.per}</small></div></div>
    <div class="sm-bar"><i style="width:${pct}%"></i></div>
    <div class="qa"><button type="button" class="btn o sm" data-sm-auto ${L.todo.length ? '' : 'disabled'}>${icon('spark', 'i s')} Xếp tự động${L.todo.length ? ` (${L.todo.length} hộ)` : ''}</button>
      <button type="button" class="btn o sm" data-sm-img ${L.seated ? '' : 'disabled'}>${icon('img', 'i s')} Xuất ảnh sơ đồ</button></div></div>` +
    search('Tìm khách: Bác X ngồi mâm nào?') +
    `<div id="list">${mamList()}</div>`;
}

// Chọn mâm cho 1 hộ khách
function openSeatPick(id) {
  const r = D.Khach.find(x => String(x.id) === String(id));
  if (!r) return;
  const L = seatLayout(r.ben), n = seatN(r), k = Math.ceil(n / L.per), cur = mamOf(r.mam);
  const next = L.tables.length + 1;
  const opt = (no, label, sub) => `<button type="button" class="pk-opt ${cur[0] === no ? 'on' : ''}" data-sm-pick="${no}"><span class="sp">${label}</span><span class="pk-sub">${sub}</span>${cur[0] === no ? '<b>✓</b>' : ''}</button>`;
  const pk = $('#picker');
  pk.onclick = null;
  pk.innerHTML = `<div class="pk-box"><div class="hdl"></div><div class="row"><b class="sp sh-t">${esc(r.ten || 'Khách')} · ${n} người</b><button type="button" class="ib" data-pk-close aria-label="Đóng">${icon('x')}</button></div>
    <div class="sm-pk-sub">${esc(r.nhom || 'Chưa phân nhóm')}${isVeg(r) ? ' · ăn chay' : ''}${k > 1 ? ` · cần ${k} mâm liền nhau, chọn mâm đầu tiên` : ''}</div>
    <div class="pk-list">${L.tables.map(t => opt(t.no, `Mâm ${t.no}${t.ten ? ' · ' + esc(t.ten) : ''}${t.chay ? ' · chay' : ''}`, `${t.people}/${L.per}`)).join('')}
      ${opt(next, `＋ Mâm mới (Mâm ${next}${k > 1 ? '–' + (next + k - 1) : ''})`, 'trống')}
      ${cur.length ? `<button type="button" class="pk-opt" data-sm-pick="0"><span class="sp" style="color:var(--red-d)">Bỏ ra khỏi mâm</span></button>` : ''}</div></div>`;
  cancelCloseSmooth(pk);
  bindSwipeDismiss(pk, pk.querySelector('.pk-box'), closePicker);
  pk.hidden = false;
  document.body.classList.add('lock');
  pk.onclick = e => {
    const b = e.target.closest('[data-sm-pick]');
    if (!b) return;
    closePicker();
    placeGuest(r, Number(b.dataset.smPick));
  };
}

// Đặt hộ khách vào mâm no (no = 0: bỏ ra khỏi mâm); hộ đông hơn 1 mâm thì chiếm luôn các mâm kế tiếp
function placeGuest(r, no) {
  const k = Math.ceil(seatN(r) / guests(r.ben).per), cur = mamOf(r.mam).join(',');
  const mam = no ? Array.from({ length: k }, (_, i) => no + i).join(',') : '';
  smSel = '';
  if (mam === cur) return render(true);
  const prev = { ...r };
  smPop = no;
  save('Khach', { ...r, mam });
  playSfx('tick'); haptic(8);
  toast(no ? `Đã xếp ${r.ten} vào mâm ${mam.replace(/,.*,|,/, '–')}` : `Đã bỏ ${r.ten} ra khỏi mâm`, () => { save('Khach', prev); toast('Đã hoàn tác'); });
}

// Đặt tên mâm / đánh dấu mâm chay
function openTableEdit(no) {
  const key = `${S.ben}|${no}`, m = mamMeta()[key] || {}, L = seatLayout(S.ben), t = L.tables.find(x => x.no === no);
  const pk = $('#picker');
  pk.onclick = null;
  pk.innerHTML = `<div class="pk-box"><div class="hdl"></div><div class="row"><b class="sp sh-t">Mâm ${no} · ${esc(S.ben)}</b><button type="button" class="ib" data-pk-close aria-label="Đóng">${icon('x')}</button></div>
    ${t ? `<div class="sm-od"><div class="sm-m ${t.people > L.per ? 'over' : ''} ${t.chay ? 'veg' : ''}">${seatTray(t, L)}</div>
      <div class="sm-gs">${t.list.length ? t.list.map(x => seatChip(x.r, x.k, t, L)).join('') : '<span class="sm-none">Mâm trống · chạm tên khách ở khay dưới rồi chạm vào mâm này</span>'}</div></div>
      ${t.list.length ? '<div class="sm-pk-sub">Chạm tên khách để chuyển sang mâm khác</div>' : ''}` : ''}
    <form id="smTForm" style="margin-top:12px">
      <input name="ten" value="${esc(m.ten || '')}" placeholder="Tên mâm (vd: Các cụ, Bạn chú rể…)" maxlength="40" style="width:100%">
      <label class="sm-chk"><input type="checkbox" name="chay" ${m.chay ? 'checked' : ''}> Mâm chay</label>
      <button class="btn w">Lưu</button></form></div>`;
  cancelCloseSmooth(pk);
  bindSwipeDismiss(pk, pk.querySelector('.pk-box'), closePicker);
  pk.hidden = false;
  document.body.classList.add('lock');
  pk.onclick = e => {
    const g = e.target.closest('[data-sm-g]');
    if (!g) return;
    e.stopPropagation(); // không để bộ bắt click chung chọn lại lần nữa (bỏ chọn)
    closePicker(); smSel = String(g.dataset.smG); render(true);
  };
  $('#smTForm').onsubmit = e => {
    e.preventDefault();
    const f = e.target, all = mamMeta(), ten = f.ten.value.trim(), chay = f.chay.checked;
    if (ten || chay) all[key] = { ...(ten ? { ten } : {}), ...(chay ? { chay } : {}) }; else delete all[key];
    closePicker();
    saveJsonCfg('xep_mam', all);
    toast('Đã lưu mâm ' + no);
  };
}

function autoSeat() {
  if (!seatColOk()) return toast('Thêm cột "mam" vào sheet Khach trước đã nhé', 'err');
  const L = seatLayout(S.ben);
  smSel = '';
  const plan = planSeats(L.rows, L.per, new Set(L.tables.filter(t => t.chay).map(t => t.no)));
  if (!plan.length) return;
  const prev = plan.map(p => ({ ...D.Khach.find(r => r.id === p.id) }));
  prev.forEach((r, i) => save('Khach', { ...r, mam: plan[i].mam }, true));
  render();
  spawnGateHearts(); playSfx('chime'); haptic([10, 24, 14]);
  toast(`Đã xếp ${plan.length} hộ theo nhóm khách`, () => { prev.forEach(r => save('Khach', r, true)); render(); toast('Đã hoàn tác'); });
}

// Xuất ảnh sơ đồ (gửi Zalo cho người đón khách / bưng mâm)
// Ảnh sơ đồ: lưới 3 cột, mỗi ô vẽ mâm cỗ giống trên trang, tên khách bên dưới
async function seatImage() {
  const L = seatLayout(S.ben), W = 1080, pad = 40, gap = 20, colW = (W - pad * 2 - gap * 2) / 3, TS = 220, lh = 30;
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  const font = (w, s) => `${w} ${s}px "Be Vietnam Pro", sans-serif`;
  const wrap = (txt, maxW) => {
    const out = [];
    let line = '';
    for (const w of txt.split(' ')) {
      const t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
    }
    return line ? [...out, line] : out;
  };
  const load = svg => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
  const blocks = await Promise.all(L.tables.filter(t => t.list.length).map(async t => {
    ctx.font = font(400, 21);
    const names = wrap(t.list.map(x => `${x.r.ten}${x.k > 1 ? ` (${x.k})` : ''}${isVeg(x.r) ? ' · chay' : ''}`).join(', '), colW - 28);
    return { t, names, img: await load(traySvg(t, L)), h: 14 + TS + 76 + names.length * lh + 14 };
  }));
  // chú thích màu nhóm khách, tự xuống dòng
  ctx.font = font(500, 22);
  const legend = [];
  let lx = pad, ly = 172;
  for (const g of L.groups.length > 1 ? L.groups : []) {
    const label = g || 'Chưa phân nhóm', w = 26 + ctx.measureText(label).width + 26;
    if (lx + w > W - pad) { lx = pad; ly += 34; }
    legend.push({ label, x: lx, y: ly, c: L.col({ nhom: g }) });
    lx += w;
  }
  const top = (legend.length ? ly + 30 : 160) + 10;
  const rows = [];
  for (let i = 0; i < blocks.length; i += 3) rows.push(blocks.slice(i, i + 3));
  const rowH = rows.map(r => Math.max(...r.map(b => b.h)));
  cv.width = W; cv.height = top + sum(rowH, h => h + gap) + pad;
  ctx.fillStyle = '#faf7f2'; ctx.fillRect(0, 0, W, cv.height);
  ctx.fillStyle = '#be2646'; ctx.font = font(700, 48); ctx.fillText(`Sơ đồ mâm · ${S.ben}`, pad, 86);
  ctx.fillStyle = '#6b625c'; ctx.font = font(400, 26); ctx.fillText(`${L.tables.length} mâm · ${L.seated}/${L.total} người đã xếp · ${dmy(new Date())}`, pad, 128);
  ctx.font = font(500, 22);
  for (const it of legend) {
    ctx.fillStyle = it.c; ctx.beginPath(); ctx.arc(it.x + 9, it.y - 7, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6b625c'; ctx.fillText(it.label, it.x + 26, it.y);
  }
  let y = top;
  rows.forEach((row, ri) => {
    row.forEach(({ t, names, img }, ci) => {
      const x = pad + ci * (colW + gap), cx = x + colW / 2, over = t.people > L.per;
      ctx.fillStyle = t.chay ? '#f1f8f3' : '#fffefb'; ctx.strokeStyle = over ? '#be2646' : '#ebe3d9'; ctx.lineWidth = 2;
      rrect(ctx, x, y, colW, rowH[ri], 20); ctx.fill(); ctx.stroke();
      ctx.drawImage(img, cx - TS / 2, y + 14, TS, TS);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#231f1d'; ctx.font = font(700, 27);
      ctx.fillText(`Mâm ${t.no}${t.ten ? ' · ' + t.ten : ''}`, cx, y + TS + 48, colW - 24);
      ctx.fillStyle = over ? '#be2646' : t.chay ? '#2f7d4e' : '#6b625c'; ctx.font = font(600, 21);
      ctx.fillText(`${t.chay ? 'chay · ' : ''}${t.people}/${L.per}${t.people === L.per ? ' · đủ' : ''}`, cx, y + TS + 78);
      ctx.fillStyle = '#3d322d'; ctx.font = font(400, 21);
      names.forEach((s, i) => ctx.fillText(s, cx, y + TS + 78 + (i + 1) * lh, colW - 24));
      ctx.textAlign = 'left';
    });
    y += rowH[ri] + gap;
  });
  cv.toBlob(blob => {
    const name = `so-do-mam-${S.ben === 'Nhà trai' ? 'nha-trai' : 'nha-gai'}.png`, file = new File([blob], name, { type: 'image/png' });
    const dl = () => {
      const a = document.createElement('a');
      a.download = name; a.href = URL.createObjectURL(blob); a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('Đã lưu ảnh sơ đồ mâm ♥');
    };
    if (!navigator.canShare?.({ files: [file] })) return dl();
    navigator.share({ files: [file], title: `Sơ đồ mâm ${S.ben}` }).catch(err => { if (err?.name !== 'AbortError') dl(); });
  }, 'image/png');
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-sm-g],[data-sm-t],[data-sm-pk],[data-sm-x],[data-sm-auto],[data-sm-img]');
  if (!el || el.closest('#picker')) return;
  const d = el.dataset;
  if (d.smG) {
    if (!seatColOk()) return toast('Thêm cột "mam" vào sheet Khach trước đã nhé', 'err');
    smSel = smSel === String(d.smG) ? '' : String(d.smG); haptic(6); render(true);
  } else if (d.smT) {
    const r = smSel && D.Khach.find(x => String(x.id) === smSel);
    if (r) placeGuest(r, Number(d.smT));
    else openTableEdit(Number(d.smT));
  }
  else if (d.smPk !== undefined) openSeatPick(smSel);
  else if (d.smX !== undefined) { smSel = ''; render(true); }
  else if (d.smAuto !== undefined) autoSeat();
  else if (d.smImg !== undefined) document.fonts.ready.then(seatImage).catch(() => toast('Không tạo được ảnh sơ đồ', 'err'));
});

if (location.search.includes('test')) {
  console.assert(mamOf('3, 4') + '' === '3,4' && mamOf('') + '' === '' && mamOf('x') + '' === '', 'mamOf');
  console.assert(JSON.stringify(spread([3, 4], 10, 6)) === '[[3,6],[4,4]]', 'spread');
  const rows = [{ id: 'a', so_nguoi: 4, nhom: 'A' }, { id: 'b', so_nguoi: 2, nhom: 'A' }, { id: 'c', so_nguoi: 3, nhom: 'B' }, { id: 'd', so_nguoi: 13, nhom: 'B' }, { id: 'e', so_nguoi: 2, nhom: 'B', mam: '1' }, { id: 'f', so_nguoi: 1, nhom: 'C', ghi_chu: 'ăn chay' }];
  const p = Object.fromEntries(planSeats(rows, 6, new Set([5])).map(x => [x.id, x.mam]));
  console.assert(p.e === undefined && p.a === '2' && p.b === '2' && p.d === '3,4,6' && p.c === '1' && p.f === '5', 'planSeats', p);
  const p2 = Object.fromEntries(planSeats([{ id: 'x', so_nguoi: 14, nhom: 'A' }, { id: 'y', so_nguoi: 2, nhom: 'B', ghi_chu: 'chay' }], 6, new Set([3])).map(x => [x.id, x.mam]));
  console.assert(p2.x === '1,2,4' && p2.y === '3', 'planSeats mâm chay phía sau', p2);
  console.log('self-test xếp mâm xong');
}
