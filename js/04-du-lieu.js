// ---------- Cấu trúc dữ liệu ----------
const O = {
  trang_thai: ['Chưa làm', 'Đang làm', 'Đã xong'], uu_tien: ['Cao', 'Trung bình', 'Thấp'],
  ben_chi: ['Chưa chi', 'Đã cọc', 'Đã chi', 'Bố mẹ lo'], moi: ['Chưa mời', 'Đã mời'],
  hinh_thuc: ['Mời thiệp', 'Gọi điện/Online'], xac_nhan: ['Chắc chắn', 'Dự kiến', 'Không đi'],
  xe: ['Không', 'Có'], ben: ['Nhà trai', 'Nhà gái'],
  'Vendor.trang_thai': ['Đang ngắm', 'Đã hỏi giá', 'Ưng nhất', 'Đã chốt', 'Loại'],
};
const F = {
  Checklist: [['noi_dung', 'Nội dung công việc', 'area'], ['giai_doan', 'Giai đoạn', 'list'], ['hang_muc', 'Hạng mục', 'list'], ['phu_trach', 'Người phụ trách', 'list'], ['uu_tien', 'Ưu tiên', 'sel'], ['deadline', 'Deadline', 'dateflex'], ['trang_thai', 'Trạng thái', 'sel'], ['luu_y', 'Lưu ý & kinh nghiệm', 'area']],
  ChiPhi: [['hang_muc', 'Hạng mục chi tiết'], ['nhom', 'Nhóm chi phí', 'list'], ['ben_chi', 'Trạng thái / Bên chi', 'sel'], ['moc_chi', 'Mốc chi', 'dateflex'], ['du_kien', 'Dự kiến chi', 'money'], ['thuc_chi', 'Thực chi', 'money'], ['da_tra', 'Đã thanh toán', 'money'], ['vendor', 'Thông tin vendor', 'area'], ['ghi_chu', 'Ghi chú', 'area']],
  Khach: [['ten', 'Họ và tên'], ['ben', 'Bên', 'sel'], ['nhom', 'Nhóm khách', 'list'], ['sdt', 'Số điện thoại', 'tel'], ['so_nguoi', 'Số người dự', 'num'], ['xac_nhan', 'Xác nhận đi', 'sel'], ['moi', 'Trạng thái mời', 'sel'], ['hinh_thuc', 'Hình thức mời', 'sel'], ['xe', 'Cần xe đưa đón?', 'sel'], ['ghi_chu', 'Ghi chú (đi cùng, ăn chay…)', 'area']],
  LichTrinh: [['ngay', 'Ngày', 'list'], ['gio', 'Khung giờ'], ['dia_diem', 'Địa điểm'], ['hoat_dong', 'Hoạt động chính', 'area'], ['phu_trach', 'Người phụ trách'], ['sdt', 'SĐT liên hệ', 'tel'], ['ghi_chu', 'Ghi chú an toàn / hậu cần', 'area']],
  XeCo: [['loai_xe', 'Loại xe'], ['tuyen', 'Tuyến đường'], ['nha_xe', 'Nhà xe / Tài xế'], ['bien_so', 'Biển số & số chỗ'], ['truong_xe', 'Trưởng xe phụ trách'], ['sdt', 'SĐT tài xế', 'tel'], ['trang_thai', 'Trạng thái / Ghi chú']],
  KhachSan: [['dau_cau', 'Đầu cầu', 'list'], ['muc_dich', 'Mục đích'], ['ten_dia_chi', 'Tên khách sạn & địa chỉ', 'area'], ['ngay', 'Ngày check-in / out'], ['so_phong', 'Số phòng'], ['sdt', 'SĐT lễ tân', 'tel'], ['trang_thai', 'Trạng thái cọc / Ghi chú']],
  SoMung: [['ten', 'Tên người mừng'], ['ben', 'Bên', 'sel', ['Nhà trai', 'Nhà gái', 'Chung']], ['so_tien', 'Số tiền', 'money'], ['ghi_chu', 'Ghi chú']],
  Vendor: [['ten', 'Tên quán / nhà cung cấp'], ['hang_muc', 'Hạng mục', 'list'], ['khu_vuc', 'Khu vực', 'list'], ['trang_thai', 'Trạng thái', 'sel'], ['anh', 'Hình ảnh mẫu (hoa, tráp, không gian…)', 'photos'], ['gia_tham_khao', 'Giá tham khảo (vd: 1.5tr, 4tr/mâm…)'], ['sdt', 'SĐT / Zalo liên hệ', 'tel'], ['dia_chi', 'Địa chỉ'], ['link', 'Link Facebook / TikTok / Google Maps', 'area'], ['ghi_chu', 'Ghi chú & đánh giá của 2 vợ chồng', 'area']],
};
const tone = v => ({ 'Đã xong': 'g', 'Đã chi': 'g', 'Chắc chắn': 'g', 'Đã mời': 'g', 'Đã chốt': 'g', 'Đang làm': 'a', 'Đã cọc': 'a', 'Dự kiến': 'a', 'Bố mẹ lo': 'b', 'Đã hỏi giá': 'b', 'Cao': 'r', 'Ưng nhất': 'r' }[v] || '');
const pill = (sheet, r, f) => `<button class="pill ${tone(r[f])}" data-cycle="${sheet}|${esc(r.id)}|${f}">${esc(r[f] || '—')}</button>`;

// ---------- Tính toán ----------
const chiCon = r => { const est = num(r.thuc_chi) || num(r.du_kien); return est ? Math.max(0, est - num(r.da_tra)) : 0; };
function money() {
  const t = { dk: 0, tc: 0, tra: 0, con: 0, bm: 0, vcDk: 0, vcTc: 0, vcEst: 0 };
  for (const r of D.ChiPhi) {
    const dk = num(r.du_kien), tc = num(r.thuc_chi), tra = num(r.da_tra), est = tc || dk;
    t.dk += dk; t.tc += tc; t.tra += tra;
    t.con += chiCon(r); // không cộng số âm khi trả vượt dự kiến
    if (r.ben_chi === 'Bố mẹ lo') t.bm += est; else { t.vcDk += dk; t.vcTc += tc; t.vcEst += est; }
  }
  t.budget = num(cfg('ngan_sach'));
  t.left = t.budget - t.vcEst;
  return t;
}
function guests(ben) {
  const rows = D.Khach.filter(r => r.ben === ben), per = num(cfg(ben === 'Nhà trai' ? 'mam_trai' : 'mam_gai')) || 10;
  const going = rows.filter(r => r.xac_nhan !== 'Không đi');
  const people = sum(going, r => num(r.so_nguoi));
  return { rows, people, per, tables: Math.ceil(people / per), cards: rows.filter(r => r.hinh_thuc === 'Mời thiệp').length,
    invited: rows.filter(r => r.moi === 'Đã mời').length, car: going.filter(r => r.xe === 'Có').length };
}
// Tách số thứ tự đầu tên nhóm ("GĐ 1: ...", "10. ...") để thứ tự nhóm không bị đảo khi sửa dòng đầu tiên
function groupOrderKey(label, fallback) {
  const s = String(label || '').trim();
  if (!s || s === fallback) return Infinity;
  const m = s.match(/^(?:G[ĐD]|Giai\s*đoạn)\s*(\d+)\b/i) || s.match(/^(\d+)\s*[.):\-]/);
  return m ? Number(m[1]) : Number.MAX_SAFE_INTEGER;
}
function sortOrderedGroups(groups, fallback = '') {
  return [...groups].sort((a, b) => {
    const ka = groupOrderKey(a, fallback), kb = groupOrderKey(b, fallback);
    return ka === kb ? 0 : ka - kb;
  });
}
// Khóa sắp xếp theo mốc thời gian: ngày cụ thể (YYYYMMDD) -> chỉ có tháng (YYYYMM32) -> chưa có hạn (Infinity)
function deadlineSortKey(s) {
  const dk = dayKey(s);
  if (dk) return Number(dk.replace(/-/g, ''));
  const mIdx = dl(s);
  if (!Number.isFinite(mIdx)) return Infinity;
  return Math.floor(mIdx / 12) * 10000 + ((mIdx % 12) + 1) * 100 + 32;
}
function sortByDeadline(rows, field = 'deadline') {
  return [...rows].sort((a, b) => {
    const ka = deadlineSortKey(a[field]), kb = deadlineSortKey(b[field]);
    return ka === kb ? 0 : ka - kb;
  });
}
// Sắp xếp nhóm/chip theo danh sách thứ tự chuẩn; mục tự thêm xếp sau danh sách chuẩn, fallback/'Khác' luôn nằm cuối
function sortByPreferredOrder(items, preferred = [], fallback = '') {
  const last = new Set([fallback, 'Khác'].filter(Boolean));
  const core = preferred.filter(x => !last.has(x));
  const rank = x => {
    if (!x || last.has(x)) return Infinity;
    const i = core.indexOf(x);
    return i >= 0 ? i : Number.MAX_SAFE_INTEGER;
  };
  return [...items].sort((a, b) => {
    const ka = rank(a), kb = rank(b);
    return ka === kb ? 0 : ka - kb;
  });
}

