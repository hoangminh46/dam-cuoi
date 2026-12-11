// ---------- Giao diện ----------
// Icon nét: Lucide (ISC) như plancuoi dùng. Icon 3D: Microsoft Fluent Emoji (MIT), không dùng ảnh/mascot của plancuoi
const IC = {
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  viec: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  chi: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  khach: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  lich: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  bed: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
  prev: '<path d="m15 18-6-6 6-6"/>',
  next: '<path d="m9 18 6-6-6-6"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  link: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  img: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  cam: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  list: '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
  scale: '<rect width="8" height="14" x="2" y="5" rx="2"/><rect width="8" height="14" x="14" y="5" rx="2"/>',
  dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  spark: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  unlock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  cup: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
};
const icon = (k, c = 'i') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
// Ảnh 3D + mascot tải từ plancuoi.com về thư mục img/
const IMG = n => `img/${n}.webp`;
const tile = n => `<span class="tile"><img src="${IMG(n)}" alt="" loading="lazy"></span>`;
const empty = (msg, m = 'sleep') => `<div class="empty"><img src="${IMG('mascot/' + m)}" alt="" loading="lazy">${msg}</div>`;
// Icon 3D theo tên nhóm chi phí / hạng mục vendor
const GI = [[/pháp lý|sức khỏe/i, 'board'], [/tiệc|nhà hàng/i, 'venue'], [/tân hôn|phòng|khách sạn/i, 'house'], [/dự phòng/i, 'coin'],
  [/dạm ngõ/i, 'meetup'], [/quay|video/i, 'video'], [/ảnh|chụp|studio/i, 'studio'], [/vàng|kỷ vật|nhẫn/i, 'ring'], [/chú rể|vest/i, 'suit'],
  [/váy|cô dâu/i, 'dress'], [/bố mẹ|áo dài/i, 'aodai'], [/ăn hỏi|tráp|trầu cau/i, 'mamqua'], [/trang trí|gia tiên/i, 'lantern'],
  [/xe|cưới xa/i, 'honeymoon'], [/thiệp/i, 'invitation'], [/hoa/i, 'bouquet'], [/makeup|trang điểm|làm đẹp/i, 'makeup']];
const gIcon = (g, def = 'coin') => (GI.find(([re]) => re.test(g)) || [, def])[1];
// Lối tắt trang chủ: [icon, nhãn, tab, khoá S cần đặt, giá trị]
const QG = [['todo', 'Checklist', 'viec'], ['coin', 'Chi phí', 'chi', 'csub', 'Chi phí'], ['bouquet', 'Vendor & Mẫu', 'chi', 'csub', 'Vendor & Mẫu'],
  ['guests', 'Khách mời', 'khach', 'ksub', 'Khách mời'], ['envelope', 'Sổ mừng', 'khach', 'ksub', 'Sổ mừng'],
  ['calendar', 'Lịch âm dương', 'lich', 'lsub', 'Lịch'], ['honeymoon', 'Xe cộ', 'lich', 'lsub', 'Xe cộ'], ['house', 'Khách sạn', 'lich', 'lsub', 'Khách sạn']];
const defaultBen = () => localStorage.wd_role === 'vo' ? 'Nhà gái' : 'Nhà trai';
const S = {
  tab: 'home', viec: 'Chưa xong', vp: 'Tất cả', csub: 'Chi phí', cf: 'Tất cả', vf: 'Tất cả',
  vmode: 'list', vcmpMode: false, vcmp: [],
  ben: defaultBen(), kf: 'Tất cả', ksub: 'Khách mời', mf: 'Tất cả', mungBen: defaultBen(), mungOpen: true,
  lsub: 'Lịch', ltf: 'Tất cả', xf: 'Tất cả', ksf: 'Tất cả',
  msub: 'Nhật ký', df: 'Tất cả', muf: 'Tất cả', qaf: 'Tất cả', palScene: 'stage',
  stageTpl: ['vom', 'songhy', 'rap', 'anhoi'].includes(localStorage.wd_stage_tpl) ? localStorage.wd_stage_tpl : 'vom',
  palTpls: {
    stage: ['vom', 'songhy', 'rap', 'anhoi'].includes(localStorage.wd_stage_tpl) ? localStorage.wd_stage_tpl : 'vom',
    table: ['mamco', 'tiectoi', 'bantra'].includes(localStorage.wd_table_tpl) ? localStorage.wd_table_tpl : 'mamco',
    invite: ['thiepsonghy', 'thiepmythuat', 'thieplua'].includes(localStorage.wd_invite_tpl) ? localStorage.wd_invite_tpl : 'thiepsonghy',
    dress: ['aodai', 'tiectoi_dc', 'betrap'].includes(localStorage.wd_dress_tpl) ? localStorage.wd_dress_tpl : 'aodai',
  },
  q: '', cm: nowIdx(), cd: iso(new Date()),
  foldV: new Set(), foldC: new Set(), foldVd: new Set(), foldK: new Set(), foldL: new Set(), foldLT: new Set(), foldH: new Set(),
};
const TABS = [['home', 'Tổng quan'], ['viec', 'Checklist'], ['chi', 'Chi phí'], ['khach', 'Khách mời'], ['lich', 'Lịch']];
const seg = (key, opts) => `<div class="seg">${opts.map(o => `<button data-set="${key}|${o}" class="${S[key] === o ? 'on' : ''}">${o}</button>`).join('')}</div>`;
const pillbar = (key, opts) => `<div class="pillbar">${opts.map(([v, l]) => `<button data-set="${key}|${v}" class="${S[key] === v ? 'on' : ''}">${l ?? v}</button>`).join('')}</div>`;
const chips = (key, opts, cls = '') => `<div class="chips ${cls}">${opts.map(([v, l]) => `<button class="chip ${S[key] === v ? 'on' : ''}" data-set="${key}|${v}">${l ?? v}</button>`).join('')}</div>`;
const search = ph => `<div class="sbox"><input class="search" type="search" placeholder="${ph}" value="${esc(S.q)}" data-q><button type="button" class="sclr" data-clrq aria-label="Xoá tìm kiếm" ${S.q ? '' : 'hidden'}>✕</button></div>`;
const match = r => !S.q || Object.values(r).join(' ').toLowerCase().includes(S.q.toLowerCase());
const fab = (sheet, def = {}) => `<button class="fab" data-new="${sheet}" data-def='${esc(JSON.stringify(def))}' aria-label="Thêm mới">${icon('plus')}</button>`;
const tel = s => s ? `<a class="tel" href="tel:${esc(String(s).replace(/[^\d+]/g, ''))}" onclick="event.stopPropagation()">${icon('phone', 'i s')}${esc(s)}</a>` : '';
// Xử lý link ảnh Google Drive & đường dẫn tham khảo của Vendor
const safeUrl = u => {
  const s = String(u || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(s)) return 'https://' + s;
  return '';
};
const parseImgs = s => String(s || '').split(/[\r\n]+/).map(safeUrl).filter(Boolean);
const driveId = u => {
  const s = String(u || '');
  const m = /lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/.exec(s)
    || /drive\.google\.com\/(?:file\/d\/|thumbnail\?id=|open\?id=|uc\?(?:[^#]*&)?id=)([a-zA-Z0-9_-]+)/.exec(s);
  return m ? m[1] : '';
};
const imgThumb = u => { const id = driveId(u); return id ? `https://lh3.googleusercontent.com/d/${id}=w480` : u; };
const imgFull = u => { const id = driveId(u); return id ? `https://lh3.googleusercontent.com/d/${id}=w1600` : u; };
const imgFallback = u => { const id = driveId(u); return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1000` : ''; };
const imgTag = (u, full = false) => {
  const src = full ? imgFull(u) : imgThumb(u), fb = imgFallback(u);
  return `<img src="${esc(src)}" alt="" loading="lazy"${fb ? ` onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='${esc(fb)}'}"` : ''}>`;
};
const linkLabel = u => {
  try {
    const h = new URL(u).hostname.replace(/^www\./, '').toLowerCase(), p = new URL(u).pathname.toLowerCase();
    if (/facebook|fb\./.test(h)) return 'Facebook';
    if (/tiktok/.test(h)) return 'TikTok';
    if (/instagram|instagr\.am/.test(h)) return 'Instagram';
    if (/maps\./.test(h) || (/google\./.test(h) && p.startsWith('/maps')) || /goo\.gl/.test(h)) return 'Maps';
    if (/zalo/.test(h)) return 'Zalo';
    if (/youtube|youtu\.be/.test(h)) return 'YouTube';
    if (/drive\.google|photos\.google/.test(h)) return 'Album ảnh';
    return h.length > 22 ? h.slice(0, 20) + '…' : h;
  } catch { return 'Link'; }
};
const parseLinks = s => {
  const tokens = String(s || '').split(/[\r\n\s]+/).map(t => t.replace(/[),;]+$/, ''));
  return [...new Set(tokens.map(safeUrl).filter(Boolean))].map(url => ({ url, label: linkLabel(url) }));
};
const LIST = {
  viec: () => viecList(),
  chi: () => S.csub === 'Vendor & Mẫu' ? vendorList() : chiList(),
  khach: () => S.ksub === 'Sổ mừng' ? soMungList() : S.ksub === 'Xếp mâm' ? mamList() : khachList(),
  lich: () => S.lsub === 'Lịch' ? '' : lichList(),
  kyniem: () => S.msub === 'Nhật ký' ? diaryList() : S.msub === 'Hỏi đáp' ? qaListHtml() : S.msub === 'Nhạc cưới' ? musicList() : '',
};

