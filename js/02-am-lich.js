// ---------- Âm lịch Việt Nam (thuật toán Hồ Ngọc Đức, múi giờ +7) ----------
const INT = Math.floor, DR = Math.PI / 180, TZ = 7;
function jdn(dd, mm, yy) {
  const a = INT((14 - mm) / 12), y = yy + 4800 - a, m = mm + 12 * a - 3;
  return dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
}
function newMoonDay(k) {
  const T = k / 1236.85, T2 = T * T, T3 = T2 * T;
  let jd = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * DR);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mp = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  const s = x => Math.sin(x * DR);
  const C1 = (0.1734 - 0.000393 * T) * s(M) + 0.0021 * s(2 * M) - 0.4068 * s(Mp) + 0.0161 * s(2 * Mp) - 0.0004 * s(3 * Mp)
    + 0.0104 * s(2 * F) - 0.0051 * s(M + Mp) - 0.0074 * s(M - Mp) + 0.0004 * s(2 * F + M) - 0.0004 * s(2 * F - M)
    - 0.0006 * s(2 * F + Mp) + 0.0010 * s(2 * F - Mp) + 0.0005 * s(2 * Mp + M);
  const dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3 : -0.000278 + 0.000265 * T + 0.000262 * T2;
  return INT(jd + C1 - dt + 0.5 + TZ / 24);
}
function sunSector(day) { // kinh độ mặt trời, chia 12 cung (mỗi cung 30°)
  const T = (day - 0.5 - TZ / 24 - 2451545) / 36525, T2 = T * T;
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  let L = (280.46645 + 36000.76983 * T + 0.0003032 * T2 + (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(DR * M)
    + (0.019993 - 0.000101 * T) * Math.sin(DR * 2 * M) + 0.00029 * Math.sin(DR * 3 * M)) * DR;
  L -= Math.PI * 2 * INT(L / (Math.PI * 2));
  return INT(L / Math.PI * 6);
}
function month11(yy) { const k = INT((jdn(31, 12, yy) - 2415021) / 29.530588853), nm = newMoonDay(k); return sunSector(nm) >= 9 ? newMoonDay(k - 1) : nm; }
function leapOffset(a11) {
  const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last, i = 1, arc = sunSector(newMoonDay(k + i));
  do { last = arc; i++; arc = sunSector(newMoonDay(k + i)); } while (arc !== last && i < 14);
  return i - 1;
}
// Date -> { d, m, y, leap, jd } âm lịch
function lunar(date) {
  const yy = date.getFullYear(), day = jdn(date.getDate(), date.getMonth() + 1, yy), k = INT((day - 2415021.076998695) / 29.530588853);
  let start = newMoonDay(k + 1); if (start > day) start = newMoonDay(k);
  let a11 = month11(yy), b11 = a11, y;
  if (a11 >= start) { y = yy; a11 = month11(yy - 1); } else { y = yy + 1; b11 = month11(yy + 1); }
  const diff = INT((start - a11) / 29);
  let m = diff + 11, leap = false;
  if (b11 - a11 > 365) { const lo = leapOffset(a11); if (diff >= lo) { m = diff + 10; leap = diff === lo; } }
  if (m > 12) m -= 12;
  if (m >= 11 && diff < 4) y--;
  return { d: day - start + 1, m, y, leap, jd: day };
}
const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'], CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
const yearName = y => CAN[(y + 6) % 10] + ' ' + CHI[(y + 8) % 12];
const dayName = jd => CAN[(jd + 9) % 10] + ' ' + CHI[(jd + 1) % 12];
const alStr = date => { const L = lunar(date); return `${L.d}/${L.m}${L.leap ? ' nhuận' : ''} ÂL`; };
// Ngày hoàng đạo: thần trực ngày theo tháng âm. Thanh Long bắt đầu ở chi Tý (tháng 1, 7), Dần (2, 8)… Tuất (6, 12)
const THAN = ['Thanh Long', 'Minh Đường', 'Thiên Hình', 'Chu Tước', 'Kim Quỹ', 'Kim Đường', 'Bạch Hổ', 'Ngọc Đường', 'Thiên Lao', 'Huyền Vũ', 'Tư Mệnh', 'Câu Trận'];
const hoangDao = date => { const L = lunar(date), i = ((L.jd + 1) % 12 - ((L.m - 1) % 6) * 2 + 12) % 12; return { than: THAN[i], good: [0, 1, 4, 5, 7, 10].includes(i) }; };
// Kim Lâu theo tuổi mụ cô dâu: năm âm lúc cưới − năm âm lúc sinh + 1, chia 9 dư 1/3/6/8 là phạm
const KL = { 1: 'Kim Lâu Thân', 3: 'Kim Lâu Thê', 6: 'Kim Lâu Tử', 8: 'Kim Lâu Lục Súc' };
const kimLau = (date, birth) => { const bd = parseDate(birth); if (!bd) return null; const age = lunar(date).y - lunar(bd).y + 1; return { age, kl: KL[age % 9] }; };
// Nhãn ngắn cho 1 ngày: hoàng đạo/hắc đạo + Kim Lâu (nếu đã nhập ngày sinh cô dâu)
const xemNgay = date => { const h = hoangDao(date), k = kimLau(date, cfg('sinh_co_dau'));
  return `<span class="badge ${h.good ? 'g' : ''}">${h.good ? 'Hoàng đạo' : 'Hắc đạo'} · ${h.than}</span>` +
    (k ? `<span class="badge ${k.kl ? 'r' : 'g'}">Cô dâu ${k.age} tuổi mụ · ${k.kl ? 'phạm ' + k.kl : 'không phạm Kim Lâu'}</span>` : `<button class="badge act" data-act="settings">Nhập ngày sinh cô dâu để xem Kim Lâu</button>`); };
const wdLong = date => date.toLocaleDateString('vi-VN', { weekday: 'long' }).replace(/^./, c => c.toUpperCase());

