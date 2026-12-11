const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = v => Number(v) || 0;
const vnd = n => num(n).toLocaleString('vi-VN') + 'đ';
const tr = n => (n = num(n), Math.abs(n) >= 1e6 ? (Math.round(n / 1e5) / 10).toLocaleString('vi-VN') + ' tr' : vnd(n));
const sum = (a, f) => a.reduce((s, r) => s + f(r), 0);
const PK = sheet => sheet === 'CaiDat' ? 'key' : 'id';
const uid = () => Math.random().toString(36).slice(2, 10);

// Deadline dạng "07/2027", "11–12/2027", "15/07/2027" hoặc ISO "2027-07-15" -> số tháng tuyệt đối (lấy tháng cuối)
const dl = s => {
  const isoM = /^(\d{4})-(\d{1,2})(?:-\d{1,2})?$/.exec(String(s || '').trim());
  if (isoM) return Number(isoM[1]) * 12 + (Number(isoM[2]) - 1);
  const m = /(\d{1,2})\/(\d{4})/.exec(s || '');
  return m ? m[2] * 12 + (m[1] - 1) : Infinity;
};
const nowIdx = () => { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); };
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; // theo giờ máy, không dùng toISOString (UTC)
const dmy = d => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
// "15/07/2027" hoặc "2027-07-15" -> "2027-07-15"; chỉ có tháng ("07/2027") thì null
const dayKey = s => {
  const isoM = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s || '').trim());
  if (isoM) return `${isoM[1]}-${pad(isoM[2])}-${pad(isoM[3])}`;
  const m = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s || '');
  return m ? `${m[3]}-${pad(m[2])}-${pad(m[1])}` : null;
};
const isoOf = s => dayKey(s) || '';
const parseDate = s => { const k = isoOf(s); if (!k) return null; const d = new Date(k + 'T00:00'); return isNaN(d) ? null : d; };
const isLate = s => { const k = dayKey(s); return k ? k < iso(new Date()) : dl(s) < nowIdx(); };

