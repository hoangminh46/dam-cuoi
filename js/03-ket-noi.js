// ---------- Kết nối ----------
// URL Apps Script không phải bí mật: không có KEY thì API từ chối
const API_URL = 'https://script.google.com/macros/s/AKfycbxWM6d5Ah1cOFAOm5klHtNKr6ifoXb8hW4xM1HkOLeCWJTfc12dNrNU1eBlIj5bcaPvDw/exec';
localStorage.wd_api = API_URL;
// Link Cloudflare Worker gửi thông báo Bé Hoa Hồng (xem push-worker/HUONG-DAN.md). Để trống = ẩn tính năng thông báo
const PUSH_URL = 'https://be-hoa-hong.minhhc0406.workers.dev';
// Link chia sẻ: .../#key=<mã> -> lưu vào máy rồi xoá khỏi thanh địa chỉ (chỉ xử lý khi đã mở ở chế độ app / máy tính)
const H = new URLSearchParams(location.hash.slice(1));
const isStandaloneBoot = () => window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches || window.navigator.standalone === true || document.referrer.startsWith('android-app://');
const isMobileUA = () => /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '') || (/Macintosh/i.test(navigator.userAgent || '') && navigator.maxTouchPoints > 1);
if (H.get('key') && (!isMobileUA() || isStandaloneBoot())) { localStorage.wd_key = H.get('key'); history.replaceState(null, '', location.pathname + location.search); }
const SHEETS = ['CaiDat', 'Checklist', 'ChiPhi', 'Khach', 'LichTrinh', 'XeCo', 'KhachSan', 'SoMung', 'Vendor'];
const normD = d => { if (!d || typeof d !== 'object') return null; for (const k of SHEETS) if (!Array.isArray(d[k])) d[k] = []; return d; };
let D = normD(JSON.parse(localStorage.wd_data || 'null'));
let Q = Promise.resolve(); // hàng đợi ghi: giữ đúng thứ tự khi bấm nhanh liên tục
let syncing = 0, loading = false, rev = 0, undoFn = null;
function updSync() {
  const b = $('[data-act="reload"]'), s = $('#sync');
  if (b) b.classList.toggle('spin', loading || syncing > 0);
  if (s) s.textContent = loading ? 'Đang tải…' : syncing > 0 ? 'Đang lưu…' : '';
}

async function api(body, keyOverride) {
  const r = await fetch(localStorage.wd_api, { method: 'POST', body: JSON.stringify({ ...body, key: keyOverride ?? localStorage.wd_key }) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j;
}
const persist = () => localStorage.wd_data = JSON.stringify(D);
let lastLoadAt = 0;
// quiet: đồng bộ ngầm (mở lại app từ nền / mở Bé Hoa Hồng) — không báo toast, mất mạng thì im lặng dùng dữ liệu cũ
async function load(force = false, quiet = false) {
  if (!localStorage.wd_key) {
    if (!getRole() && !location.search.includes('test')) return renderRoleWelcome();
    return getRole() === 'chong' ? (renderRoleWelcome(), openGroomCodePrompt()) : setup();
  }
  loading = true; updSync();
  try {
    if (!force && syncing > 0) await Q;
    const r0 = rev;
    const data = await api({ action: 'all' });
    // Nếu người dùng vừa thao tác lưu cục bộ trong lúc đang tải, không ghi đè mất dữ liệu mới
    if (!force && rev !== r0) return;
    D = normD(data); persist(); render(); lastLoadAt = Date.now();
    if (!quiet) toast('Đã đồng bộ dữ liệu');
    window.refreshRoseSheet?.('');
    window.checkUnseenRoseMilestone?.();
  }
  catch (e) {
    if (quiet && D) return;
    toast('Không tải được: ' + e.message, 'err');
    if (!D) {
      if (getRole() === 'chong') { renderRoleWelcome(); openGroomCodePrompt(e.message); }
      else setup(e.message);
    }
  }
  finally { loading = false; updSync(); }
}
// PWA trên điện thoại hay "ngủ" ở nền: quay lại app thì kéo dữ liệu mới để thấy ngay người kia vừa chăm bé / trả lời
const syncIfStale = (ms = 45e3) => { if (localStorage.wd_key && D && !loading && Date.now() - lastLoadAt > ms) load(false, true); };
document.addEventListener('visibilitychange', () => { if (!document.hidden) syncIfStale(); });
function save(sheet, row, silent = false) {
  const pk = PK(sheet), list = D[sheet], i = list.findIndex(r => r[pk] == row[pk]);
  i < 0 ? list.push(row) : list[i] = row;
  rev++; persist(); if (!silent) render();
  syncing++; updSync();
  Q = Q.then(() => api({ action: 'save', sheet, row })).catch(e => { toast('Lỗi lưu: ' + e.message, 'err'); setTimeout(() => load(true), 0); }).finally(() => { syncing = Math.max(0, syncing - 1); updSync(); });
}
function del(sheet, id) {
  D[sheet] = D[sheet].filter(r => r.id != id);
  rev++; persist(); render();
  syncing++; updSync();
  Q = Q.then(() => api({ action: 'del', sheet, id })).catch(e => { toast('Lỗi xoá: ' + e.message, 'err'); setTimeout(() => load(true), 0); }).finally(() => { syncing = Math.max(0, syncing - 1); updSync(); });
}
const cfg = k => (D?.CaiDat?.find(r => r.key === k) || {}).value;

