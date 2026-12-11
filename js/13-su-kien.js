// ---------- Sự kiện ----------
let mbTapId = '', mbTapAt = 0, mbTapTimer = 0;
document.addEventListener('click', e => {
  const el = e.target.closest('[data-dlg-ok],[data-dlg-no],[data-rg-pick],[data-undo],[data-cel-close],[data-cel-undo],[data-ml-hero],[data-ml-close],[data-ml-next],[data-ml-inbox],[data-ml-shuffle],[data-ml-rtread],[data-ml-ow],[data-ml-react],[data-ml-nnew],[data-ml-nopen],[data-ml-nedit],[data-ml-cnew],[data-ml-cap],[data-ml-cmanage],[data-ml-cedit],[data-mb-pic],[data-clrq],[data-fold-t],[data-kstat],[data-cstat],[data-vstat],[data-mstat],[data-tset],[data-lb],[data-vvote],[data-vcmp],[data-dnew],[data-dedit],[data-dstory],[data-pal-sc],[data-stage-tpl],[data-pal-fs],[data-pal-snap],[data-pal-presets-open],[data-pal-surprise],[data-pal-rotate],[data-pal-mv],[data-pal-extract],[data-pal-dresscard],[data-pal-refview],[data-pal-refsave],[data-pal-refclr],[data-pal-preset],[data-pal-det-toggle],[data-pal-add],[data-pal-del],[data-pal-save],[data-pal-copy],[data-pal-share],[data-pal-tag],[data-copy-hex],[data-mnew],[data-medit],[data-mfav],[data-msug],[data-mcopy],[data-qfill],[data-pk-add],[data-mben],[data-gp-n],[data-done],[data-pk-s],[data-pick-val],[data-pk-close],[data-dp-m],[data-calpick],[data-cal],[data-day],[data-tab],[data-go],[data-step],[data-set],[data-cycle],[data-edit],[data-new],[data-act],[data-close],[data-amt]');
  if (!el) { if (e.target.id === 'dlg') closeConfirm(false); else if (e.target.id === 'mailModal') closeMailModal(); else if (e.target.id === 'celebrate') closeCelebrate(); else if (e.target.id === 'picker') closePicker(); else if (e.target.id === 'sheet') closeSheet(); return; }
  const d = el.dataset;
  if (d.dlgOk !== undefined) closeConfirm(true);
  else if (d.dlgNo !== undefined) closeConfirm(false);
  else if (d.rgPick) chooseRole(d.rgPick);
  else if (d.undo !== undefined) { if (undoFn) { const fn = undoFn; undoFn = null; $('#toast').classList.remove('show'); fn(); } }
  else if (d.mlHero !== undefined) openHeroMailbox();
  else if (d.mlClose !== undefined) closeMailModal();
  else if (d.mlNext !== undefined) {
    mailSlotOffset++;
    const rt = getRealtimeLetter(new Date(), mailSlotOffset);
    openMailModal({
      kicker: rt.kicker, title: rt.t, body: rt.b, meta: rt.timeText, sign: '— Từ chồng yêu ♥',
      sealImg: 'invitation', sealTone: 'gold', readId: rt.id, reactId: rt.id,
      actionsHtml: `<button type="button" class="btn o" data-ml-next>Lời nhắn khác</button>`,
    });
  }
  else if (d.mlInbox !== undefined) { closeMailModal(true); S.tab = 'kyniem'; S.msub = 'Hộp thư'; S.q = ''; render(); scrollTo(0, 0); }
  else if (d.mlShuffle !== undefined) { mailSlotOffset++; playSfx('paper'); render(); }
  else if (d.mlRtread !== undefined) {
    const rt = getRealtimeLetter(new Date(), mailSlotOffset);
    openMailModal({
      kicker: rt.kicker, title: rt.t, body: rt.b, meta: rt.timeText, sign: '— Từ chồng yêu ♥',
      sealImg: rt.special ? 'bouquet' : 'invitation', sealTone: rt.special ? '' : 'gold', celebrate: Boolean(rt.special), readId: rt.id, reactId: rt.id,
      actionsHtml: `<button type="button" class="btn o" data-ml-next>Lời nhắn khác</button>`,
    });
  }
  else if (d.mlOw) openOpenWhen(d.mlOw, el);
  else if (d.mlReact) {
    const [mid, code] = d.mlReact.split('|');
    reactMail(mid, code, e, el);
  }
  else if (d.mlNnew !== undefined) openLoveNoteForm({}, true);
  else if (d.mlNopen) openNoteReader(d.mlNopen);
  else if (d.mlNedit) {
    closeMailModal(true);
    const row = getLoveNotes().find(x => String(x.id) === String(d.mlNedit));
    if (row) openLoveNoteForm(row, false);
  }
  else if (d.mlCnew !== undefined) openCapsuleForm({}, true);
  else if (d.mlCap) openCapsuleReader(d.mlCap);
  else if (d.mlCmanage) {
    e.stopPropagation();
    const row = getCapsules().find(x => String(x.id) === String(d.mlCmanage));
    if (!row) return;
    if (!isMyRole(row.from)) return toast('Lá thư này của người thương viết, để nguyên vậy nhé ♥', 'err');
    openCapsuleForm(row, false);
  }
  else if (d.mlCedit) {
    closeMailModal(true);
    const row = getCapsules().find(x => String(x.id) === String(d.mlCedit));
    if (!row) return;
    if (!isMyRole(row.from)) return toast('Lá thư này của người thương viết, để nguyên vậy nhé ♥', 'err');
    openCapsuleForm(row, false);
  }
  else if (d.mbPic) {
    e.stopPropagation();
    const vid = d.mbPic, now = Date.now(), hasImg = d.mbHasimg === '1';
    if (mbTapId === vid && now - mbTapAt < 280) {
      clearTimeout(mbTapTimer); mbTapTimer = 0; mbTapId = ''; mbTapAt = 0;
      const pop = document.createElement('span');
      pop.className = 'mb-heart-pop'; pop.textContent = '♥';
      el.appendChild(pop);
      setTimeout(() => pop.remove(), 760);
      const who = getRole() === 'chong' ? 'c' : 'v';
      const pt = pointFromEvt(e, el);
      toggleVote(vid, who, pt, true);
    } else {
      mbTapId = vid; mbTapAt = now;
      clearTimeout(mbTapTimer);
      mbTapTimer = setTimeout(() => {
        mbTapId = ''; mbTapTimer = 0;
        const row = D.Vendor?.find(x => String(x.id) === String(vid));
        if (!row) return;
        if (hasImg) openLightbox(parseImgs(row.anh), 0, row.ten || 'Ảnh tham khảo');
        else openForm('Vendor', row, false);
      }, 240);
    }
  }
  else if (d.celClose !== undefined) closeCelebrate();
  else if (d.celUndo !== undefined) { const fn = celUndoFn; closeCelebrate(); if (fn) fn(); }
  else if (d.clrq !== undefined) { const i = $('[data-q]'); S.q = ''; if (i) { i.value = ''; i.focus(); } el.hidden = true; render(true); }
  else if (d.foldT) {
    const set = S['fold' + d.foldT];
    const opening = set.has(d.foldK);
    opening ? set.delete(d.foldK) : set.add(d.foldK);
    if (opening) FX.justOpenGrp = `${d.foldT}|${d.foldK}`;
    haptic(6);
    render(d.foldT !== 'L');
  }
  else if (d.kstat) { S.kf = S.kf === d.kstat ? 'Tất cả' : d.kstat; render(); }
  else if (d.cstat) { S.cf = S.cf === d.cstat ? 'Tất cả' : d.cstat; render(); }
  else if (d.vstat) { S.vf = S.vf === d.vstat ? 'Tất cả' : d.vstat; render(); }
  else if (d.mstat) { S.mf = S.mf === d.mstat ? 'Tất cả' : d.mstat; render(); }
  else if (d.tset) { const [k, v] = d.tset.split('|'); S[k] = S[k] === v ? 'Tất cả' : v; render(); }
  else if (d.lb) {
    e.stopPropagation();
    const [sheet, id, idx] = d.lb.split('|');
    if (sheet === 'Diary') {
      const row = getDiary().find(x => String(x.id) === String(id));
      if (row) openLightbox(parseImgs(row.anh), Number(idx) || 0, row.tieu_de || row.moc || 'Ảnh kỷ niệm');
    } else {
      const row = D[sheet]?.find(x => x.id == id);
      if (row) openLightbox(parseImgs(row.anh), Number(idx) || 0, row.ten || 'Ảnh tham khảo');
    }
  }
  else if (d.dnew !== undefined) {
    const [moc, tieu_de] = String(d.dnew).split('|');
    openDiaryForm({ ...(moc ? { moc } : {}), ...(tieu_de ? { tieu_de } : {}) }, true);
  }
  else if (d.dedit) {
    const row = getDiary().find(x => String(x.id) === String(d.dedit));
    if (row) openDiaryForm(row, false);
  }
  else if (d.dstory) {
    e.stopPropagation();
    openStoryCard(d.dstory);
  }
  else if (d.palSc) {
    S.palScene = d.palSc;
    playSfx('tap'); haptic(8);
    render();
  }
  else if (d.stageTpl) setStageTpl(d.stageTpl);
  else if (d.palFs !== undefined) { e.stopPropagation(); openPalFullscreen(); }
  else if (d.palSnap !== undefined) { e.stopPropagation(); downloadPalMockup(); }
  else if (d.palPresetsOpen !== undefined) openPalPresetsSheet();
  else if (d.palDetToggle !== undefined) {
    flushPalAutoSave();
    S.palDetOpen = !S.palDetOpen;
    haptic(6);
    render();
  }
  else if (d.palSurprise !== undefined) {
    const curName = getPalDraft().name;
    const pool = PALETTE_PRESETS.filter(p => p.name !== curName);
    const pick = pool[Math.floor(Math.random() * pool.length)] || PALETTE_PRESETS[0];
    const prevRef = getPalDraft().refImg;
    palDraft = JSON.parse(JSON.stringify(pick));
    if (prevRef) palDraft.refImg = prevRef;
    const pt = pointFromEvt(e, el);
    spawnSparkBurst(pt.x, pt.y, 'gold');
    playSfx('chime'); haptic(10);
    if (el.closest('#sheet')) closeSheet();
    cancelPalAutoSave();
    saveJsonCfg('wedding_palette', palDraft);
    spawnPalCanvasBurst(540, 320);
    toast(`Đang thử gu màu: "${pick.name}" ♥`);
  }
  else if (d.palRotate !== undefined) {
    const pal = getPalDraft();
    if (pal.colors.length >= 2) {
      pal.colors.push(pal.colors.shift());
      const pt = pointFromEvt(e, el);
      spawnSparkBurst(pt.x, pt.y, 'heart');
      playSfx('paper'); haptic(10);
      cancelPalAutoSave();
      saveJsonCfg('wedding_palette', pal);
      spawnPalCanvasBurst(540, 320);
      toast('Đã đảo vai trò màu — xem thử bối cảnh phía trên nhé!');
    }
  }
  else if (d.palMv !== undefined) {
    const idx = Number(d.palMv), pal = getPalDraft();
    if (idx > 0 && idx < pal.colors.length) {
      [pal.colors[idx - 1], pal.colors[idx]] = [pal.colors[idx], pal.colors[idx - 1]];
      haptic(8);
      cancelPalAutoSave();
      saveJsonCfg('wedding_palette', pal);
    }
  }
  else if (d.palExtract !== undefined) {
    $('#palImgFile')?.click();
  }
  else if (d.palDresscard !== undefined) {
    openDresscodeCard();
  }
  else if (d.palRefview !== undefined) {
    const pal = getPalDraft(), u = pal.refImg || palTempImg;
    if (u) openLightbox([u], 0, 'Ảnh cảm hứng · ' + (pal.name || 'Bảng màu cưới'));
  }
  else if (d.palRefsave !== undefined) {
    if (!palTempFile) return;
    el.disabled = true; el.textContent = 'Đang tải…';
    compressImage(palTempFile).then(c => api({ action: 'upload', name: c.name, mime: c.mime, data: c.data })).then(res => {
      if (!res.url) throw new Error('Không nhận được link ảnh');
      const pal = getPalDraft();
      pal.refImg = res.url;
      palTempImg = ''; palTempFile = null;
      saveJsonCfg('wedding_palette', pal);
      toast('Đã lưu ảnh cảm hứng lên Drive ♥');
    }).catch(err => {
      toast('Lỗi tải ảnh: ' + err.message, 'err');
      render();
    });
  }
  else if (d.palRefclr !== undefined) {
    const pal = getPalDraft();
    delete pal.refImg;
    palTempImg = ''; palTempFile = null;
    saveJsonCfg('wedding_palette', pal);
    toast('Đã bỏ ảnh cảm hứng');
  }
  else if (d.palPreset !== undefined) {
    const p = PALETTE_PRESETS[Number(d.palPreset)];
    if (!p) return;
    const prevRef = getPalDraft().refImg;
    palDraft = JSON.parse(JSON.stringify(p));
    if (prevRef) palDraft.refImg = prevRef;
    const pt = pointFromEvt(e, el);
    spawnSparkBurst(pt.x, pt.y, 'gold');
    playSfx('chime'); haptic(10);
    if (el.closest('#sheet')) closeSheet();
    cancelPalAutoSave();
    saveJsonCfg('wedding_palette', palDraft);
    spawnPalCanvasBurst(540, 320);
    toast('Đã chọn bảng màu "' + p.name + '" ♥');
  }
  else if (d.palAdd !== undefined) {
    const pal = getPalDraft();
    if (pal.colors.length < 5) {
      pal.colors.push({ hex: '#D8B4A0', label: 'Màu phụ ' + (pal.colors.length + 1) });
      cancelPalAutoSave();
      saveJsonCfg('wedding_palette', pal);
      toast('Đã thêm màu phụ — chạm ô màu để đổi sắc nhé ♥');
    }
  }
  else if (d.palDel !== undefined) {
    e.stopPropagation();
    const pal = getPalDraft();
    if (pal.colors.length > 3) {
      pal.colors.splice(Number(d.palDel), 1);
      cancelPalAutoSave();
      saveJsonCfg('wedding_palette', pal);
    }
  }
  else if (d.palSave !== undefined) {
    const pal = getPalDraft();
    cancelPalAutoSave();
    saveJsonCfg('wedding_palette', pal);
    spawnGateHearts();
    toast('Đã lưu bảng màu ngày cưới ♥');
  }
  else if (d.palCopy !== undefined) {
    flushPalAutoSave();
    copyText(buildPalBriefText(getPalDraft()), 'Đã copy bảng màu (kèm tỉ lệ & HEX) gửi Zalo ♥', 'Bảng màu cưới');
  }
  else if (d.palShare !== undefined) {
    flushPalAutoSave();
    const pal = getPalDraft(), txt = buildPalBriefText(pal);
    if (navigator.share) {
      navigator.share({ title: `Bảng màu cưới: ${pal.name || 'Gu cưới'}`, text: txt }).catch(err => {
        if (err?.name !== 'AbortError') copyText(txt, 'Đã copy bảng màu để gửi bên trang trí ♥', 'Bảng màu cưới');
      });
    } else {
      copyText(txt, 'Đã copy bảng màu (kèm tỉ lệ & HEX) gửi Zalo ♥', 'Bảng màu cưới');
    }
  }
  else if (d.palTag) {
    togglePalNoteTag(d.palTag);
  }
  else if (d.copyHex) {
    e.stopPropagation();
    const hex = d.copyHex.toUpperCase();
    const pt = pointFromEvt(e, el);
    spawnSparkBurst(pt.x, pt.y, 'gold');
    playSfx('tap'); haptic(8);
    copyText(hex, 'Đã copy mã màu ' + hex, 'Mã màu HEX');
  }
  else if (d.mnew !== undefined) {
    openSongForm({ phan_doan: d.mnew || MUSIC_PARTS[0] }, true);
  }
  else if (d.medit) {
    const song = getMusic().find(x => String(x.id) === String(d.medit));
    if (song) openSongForm(song, false);
  }
  else if (d.mfav) {
    e.stopPropagation();
    toggleSongFav(d.mfav, pointFromEvt(e, el));
  }
  else if (d.msug !== undefined) {
    openSongSuggestions();
  }
  else if (d.mcopy !== undefined) {
    const all = getMusic();
    const parts = [...new Set([...MUSIC_PARTS, ...all.map(s => s.phan_doan || 'Khác')])].filter(p => all.some(s => (s.phan_doan || 'Khác') === p));
    const txt = '🎵 PLAYLIST NHẠC ĐÁM CƯỚI\n\n' + parts.map(p => {
      const rows = all.filter(s => (s.phan_doan || 'Khác') === p);
      return `【${p}】\n` + rows.map((s, i) => `${i + 1}. ${s.fav ? '♥ ' : ''}${s.ten_bai}${s.ca_si ? ' – ' + s.ca_si : ''}${s.ghi_chu ? ' (' + s.ghi_chu + ')' : ''}${s.link ? '\n   ' + s.link : ''}`).join('\n');
    }).join('\n\n');
    copyText(txt, 'Đã copy Playlist gửi MC / Âm thanh ♥', 'Playlist nhạc đám cưới');
  }
  else if (d.vvote) {
    e.stopPropagation();
    const [vid, who] = d.vvote.split('|');
    toggleVote(vid, who, pointFromEvt(e, el));
  }
  else if (d.vcmp) {
    e.stopPropagation();
    const id = String(d.vcmp);
    const i = S.vcmp.indexOf(id);
    if (i >= 0) S.vcmp.splice(i, 1);
    else if (S.vcmp.length < 2) S.vcmp.push(id);
    else { S.vcmp.shift(); S.vcmp.push(id); }
    render();
    if (S.vcmp.length === 2) openCompare(S.vcmp[0], S.vcmp[1]);
  }
  else if (d.qfill) { const [k, v] = d.qfill.split('|'), inp = el.form?.elements[k]; if (inp) { inp.value = v; inp.focus(); } }
  else if (d.pkAdd !== undefined) {
    const inp = $('#picker [data-pk-new]'), val = inp?.value.trim();
    if (!val) { inp?.focus(); return; }
    if (pkTarget) {
      const btn = pkTarget.btn;
      btn.previousElementSibling.value = val;
      btn.querySelector('span').textContent = val;
      btn.classList.remove('ph-txt');
    }
    closePicker();
  }
  else if (d.mben) {
    S.mungBen = d.mben;
    const f = $('#quickMung');
    if (f) { f.ben.value = d.mben; f.querySelectorAll('[data-mben]').forEach(b => b.classList.toggle('on', b.dataset.mben === d.mben)); }
  }
  else if (d.gpN !== undefined) {
    const f = $('#quickMung');
    if (f) {
      f.ten.value = d.gpN;
      if (d.gpB) { S.mungBen = d.gpB; f.ben.value = d.gpB; f.querySelectorAll('[data-mben]').forEach(b => b.classList.toggle('on', b.dataset.mben === d.gpB)); }
      f.so_tien?.focus();
    }
    closePicker();
  }
  else if (d.done) {
    e.stopPropagation();
    const r = D.Checklist.find(x => x.id == d.done);
    if (!r) return;
    const prev = { ...r }, next = r.trang_thai === 'Đã xong' ? 'Chưa làm' : 'Đã xong';
    const upd = { ...r, trang_thai: next };
    const pt = pointFromEvt(e, el);
    if (next === 'Đã xong') FX.justDoneId = r.id;
    save('Checklist', upd);
    if (next === 'Đã xong') celebrateTask(upd, prev, pt);
    else { playSfx('tap'); haptic(8); toast('Đã mở lại việc', () => { save('Checklist', prev); toast('Đã hoàn tác'); }); }
  }
  else if (d.pkS) openPicker(d.pkS, d.pkK, d.pkT, el);
  else if (d.dpM) openDatePicker({ mode: d.dpM, key: d.dpK, title: d.dpT, value: el.previousElementSibling.value, btn: el });
  else if (d.calpick !== undefined) openDatePicker({ mode: 'cal', title: 'Chọn tháng / năm', onPick: cm => { setCalMonth(cm); render(); } });
  else if (d.pickVal !== undefined) {
    if (pkTarget) {
      const btn = pkTarget.btn;
      btn.previousElementSibling.value = d.pickVal;
      btn.querySelector('span').textContent = d.pickVal;
      btn.classList.remove('ph-txt');
    }
    closePicker();
  }
  else if (d.pkClose !== undefined) closePicker();
  else if (d.cal) {
    if (d.cal === 'today') { S.cm = nowIdx(); S.cd = iso(new Date()); }
    else if (d.cal === 'wd') { const wd = isoOf(cfg('ngay_cuoi')); if (wd) { S.cm = dl(wd); S.cd = wd; } }
    else setCalMonth(S.cm + Number(d.cal));
    render();
  }
  else if (d.day) { S.cd = d.day; const dd = new Date(d.day + 'T00:00'); S.cm = dd.getFullYear() * 12 + dd.getMonth(); render(); }
  else if (d.tab) { haptic(6); flushPalAutoSave(); S.tab = d.tab; S.q = ''; S.vcmpMode = false; S.vcmp = []; palDraft = null; render(); scrollTo(0, 0); }
  else if (d.go !== undefined) {
    const [t, k, v] = d.go.split('|');
    if (!t) return settings();
    if (k) S[k] = v;
    if (t === 'khach' && k === 'kf') {
      S.ksub = 'Khách mời';
      if (v === 'Cần xe' && guests(S.ben).car === 0) {
        const other = S.ben === 'Nhà trai' ? 'Nhà gái' : 'Nhà trai';
        if (guests(other).car > 0) S.ben = other;
      }
    }
    flushPalAutoSave(); S.tab = t; S.q = ''; S.vcmpMode = false; S.vcmp = []; palDraft = null; render(); scrollTo(0, 0);
  }
  else if (d.step) { const [k, n] = d.step.split('|'), i = el.form.elements[k]; i.value = Math.max(0, num(i.value) + Number(n)); }
  else if (d.set) { const [k, v] = d.set.split('|'); if (k === 'msub') flushPalAutoSave(); S[k] = v; if (k === 'lsub' || k === 'ksub' || k === 'csub' || k === 'msub') { S.q = ''; S.vcmpMode = false; S.vcmp = []; if (k === 'msub') palDraft = null; } render(); }
  else if (d.cycle) {
    e.stopPropagation();
    const [sheet, id, f] = d.cycle.split('|'), r = D[sheet]?.find(x => x.id == id);
    if (!r) return;
    const opts = O[sheet + '.' + f] || O[f], prev = { ...r }, next = opts[(opts.indexOf(r[f]) + 1) % opts.length];
    const upd = { ...r, [f]: next };
    if (sheet === 'ChiPhi' && f === 'ben_chi' && next === 'Đã chi' && !num(r.da_tra)) {
      const est = num(r.thuc_chi) || num(r.du_kien);
      if (est) upd.da_tra = est;
    }
    const pt = pointFromEvt(e, el);
    FX.justCycleKey = d.cycle;
    save(sheet, upd);
    const isWin = (sheet === 'Vendor' && next === 'Đã chốt') || (sheet === 'ChiPhi' && next === 'Đã chi') || (sheet === 'Khach' && next === 'Chắc chắn');
    if (isWin) { spawnSparkBurst(pt.x, pt.y, 'gold'); playSfx('chime'); haptic([10, 24, 14]); }
    else { playSfx('tick'); haptic(8); }
    toast(next === 'Đã chốt' ? 'Chốt đơn thành công ♥' : next === 'Đã chi' ? 'Đã thanh toán gọn gàng ♥' : 'Đã đổi: ' + next, () => { save(sheet, prev); toast('Đã hoàn tác'); });
  }
  else if (d.edit) { const [sheet, id] = d.edit.split('|'), row = D[sheet]?.find(x => x.id == id); if (row) openForm(sheet, row, false); }
  else if (d.new) openForm(d.new, { id: uid(), ...JSON.parse(d.def) }, true);
  else if (d.close !== undefined) closeSheet();
  else if (d.amt) {
    const f = $('#quickMung'), inp = f?.so_tien;
    if (inp) {
      inp.value = d.amt;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      f.querySelectorAll('[data-amt]').forEach(b => b.classList.toggle('on', b === el));
    }
  }
  else if (d.act === 'toggleCmp') {
    if (D.Vendor.length < 2) return toast('Cần ít nhất 2 mẫu để so sánh nhé', 'err');
    S.vcmpMode = !S.vcmpMode;
    if (!S.vcmpMode) S.vcmp = [];
    render();
  }
  else if (d.act === 'runCmp') { if (S.vcmp.length === 2) openCompare(S.vcmp[0], S.vcmp[1]); }
  else if (d.act === 'cancelCmp') { S.vcmpMode = false; S.vcmp = []; render(); }
  else if (d.act === 'story') openStoryCard();
  else if (d.act === 'pickGuest') openGuestPick();
  else if (d.act === 'toggleMung') { S.mungOpen = !S.mungOpen; render(); }
  else if (d.act === 'reload') { palDraft = null; load(); }
  else if (d.act === 'settings') settings();
  else if (d.act === 'setwd') {
    const sd = new Date(S.cd + 'T00:00'), h = hoangDao(sd), k = kimLau(sd, cfg('sinh_co_dau'));
    const tags = [
      [h.good ? 'g' : 'a', `${h.good ? 'Ngày hoàng đạo' : 'Ngày hắc đạo'} · ${h.than}`],
      ...(k ? [[k.kl ? 'a' : 'g', k.kl ? `Cô dâu phạm ${k.kl}` : 'Không phạm Kim Lâu']] : []),
    ];
    openConfirm({
      title: `Đặt ngày cưới ${dmy(sd)}?`,
      msg: `${wdLong(sd)} · ${alStr(sd)}`,
      tags,
      okText: 'Chọn ngày này ♥',
      cancelText: 'Xem lại',
      img: 'ring',
      tone: 'gold',
    }).then(ok => {
      if (!ok) return;
      save('CaiDat', { key: 'ngay_cuoi', value: S.cd });
      toast('Đã đặt ngày cưới ' + dmy(sd));
    });
  }
  else if (d.act === 'share') {
    const link = location.origin + location.pathname + '#key=' + encodeURIComponent(localStorage.wd_key);
    copyText(link, 'Đã copy link chia sẻ', 'Link sổ cưới');
  }
  else if (d.act === 'logout') {
    openConfirm({
      title: 'Ngắt kết nối máy này?',
      msg: 'Dữ liệu trên Google Sheets vẫn được giữ nguyên, lần sau vào lại chỉ cần nhập mã truy cập.',
      okText: 'Ngắt kết nối',
      cancelText: 'Ở lại',
      danger: true,
      img: 'mascot/think',
    }).then(ok => {
      if (!ok) return;
      ['wd_key', 'wd_data', 'wd_api', 'wd_role'].forEach(k => localStorage.removeItem(k));
      location.reload();
    });
  }
});
document.addEventListener('input', e => {
  if (e.target.hasAttribute('data-q')) {
    S.q = e.target.value;
    const clr = e.target.parentElement?.querySelector('[data-clrq]');
    if (clr) clr.hidden = !S.q;
    render(true);
  }
  if (e.target.hasAttribute('data-money')) { const n = e.target.value.replace(/\D/g, ''), s = document.querySelector(`[data-fmt="${e.target.name}"]`); if (s) s.textContent = n ? vnd(n) : ''; }
  if (e.target.hasAttribute('data-pal-color')) {
    const idx = Number(e.target.dataset.palColor), pal = getPalDraft();
    if (pal.colors[idx]) {
      const hex = e.target.value;
      pal.colors[idx].hex = hex;
      const rowSw = $(`[data-pal-row-sw="${idx}"]`);
      if (rowSw) {
        rowSw.style.background = hex;
        const ri = rowSw.querySelector('input[type="color"]');
        if (ri && ri !== e.target) ri.value = hex;
      }
      const lbl = $(`[data-pal-hex-lbl="${idx}"]`);
      if (lbl) {
        lbl.textContent = hex.toUpperCase();
        lbl.dataset.copyHex = hex.toUpperCase();
      }
      syncPalPreviewDOM();
      schedulePalAutoSave();
    }
  }
  if (e.target.hasAttribute('data-pal-lbl')) {
    const idx = Number(e.target.dataset.palLbl), pal = getPalDraft();
    if (pal.colors[idx]) { pal.colors[idx].label = e.target.value; if (S.palScene === 'dress') syncPalPreviewDOM(); schedulePalAutoSave(); }
  }
  if (e.target.hasAttribute('data-pal-name')) { getPalDraft().name = e.target.value; syncPalPreviewDOM(); schedulePalAutoSave(); }
  if (e.target.hasAttribute('data-pal-note')) {
    getPalDraft().note = e.target.value;
    autoGrowPalNote(e.target);
    syncPalNoteTags(e.target.value);
    syncPalPreviewDOM();
    schedulePalAutoSave();
  }
});
let palTempFile = null;
document.addEventListener('change', e => {
  if (e.target.hasAttribute('data-pal-color')) { flushPalAutoSave(); return; }
  if (e.target.id !== 'palImgFile') return;
  const f = e.target.files?.[0];
  e.target.value = '';
  if (!f) return;
  palTempFile = f;
  extractColorsFromImage(f, 4).then(({ colors, dataUrl }) => {
    const pal = getPalDraft();
    pal.colors = colors;
    pal.name = 'Tách màu từ ảnh mẫu';
    delete pal.refImg;
    palTempImg = dataUrl;
    cancelPalAutoSave();
    saveJsonCfg('wedding_palette', pal);
    spawnGateHearts();
    toast('Đã hút 4 sắc màu chủ đạo từ ảnh mẫu ♥');
  }).catch(err => toast('Không tách được màu: ' + err.message, 'err'));
});
document.addEventListener('visibilitychange', () => { if (document.hidden) flushPalAutoSave(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#dlg').hidden) closeConfirm(false); else if (!$('#mailModal').hidden) closeMailModal(); else if (!$('#celebrate').hidden) closeCelebrate(); else if (!$('#lightbox').hidden) closeLightbox(); else if (!$('#picker').hidden) closePicker(); else if (!$('#sheet').hidden) closeSheet(); } });
// Vuốt trái/phải đổi tháng trên lịch
let sx = 0, sy = 0;
document.addEventListener('touchstart', e => { if (e.target.closest('#calBox')) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } else sx = 0; }, { passive: true });
document.addEventListener('touchend', e => {
  if (!sx) return;
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  sx = 0;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) { setCalMonth(S.cm + (dx < 0 ? 1 : -1)); render(); }
}, { passive: true });
document.addEventListener('submit', e => {
  if (e.target.id !== 'quickMung') return;
  e.preventDefault();
  const f = e.target, amt = Number(f.so_tien.value.replace(/\D/g, ''));
  if (!amt) return toast('Vui lòng nhập số tiền', 'err');
  S.mungBen = f.ben.value;
  if (S.mf !== 'Tất cả' && S.mf !== f.ben.value) S.mf = 'Tất cả';
  if (f.ben.value !== 'Chung') S.ben = f.ben.value;
  save('SoMung', { id: uid(), ten: f.ten.value.trim(), ben: f.ben.value, so_tien: amt, ghi_chu: '' });
  toast('Đã ghi ' + vnd(amt));
  $('#quickMung [name="ten"]')?.focus();
});

// Tự kiểm tra: mở trang với ?test rồi xem Console
if (location.search.includes('test')) {
  console.assert(dl('07/2027') === 2027 * 12 + 6, 'dl thường');
  console.assert(dl('11–12/2027') === 2027 * 12 + 11, 'dl khoảng tháng');
  console.assert(dl('') === Infinity, 'dl rỗng');
  console.assert(dl('15/07/2027') === 2027 * 12 + 6 && dayKey('15/7/2027') === '2027-07-15' && dayKey('07/2027') === null, 'dayKey');
  const al = (d, m, y) => { const L = lunar(new Date(y, m - 1, d)); return `${L.d}/${L.m}/${L.y}${L.leap ? 'n' : ''}`; };
  console.assert(al(7, 12, 2026) === '29/10/2026' && al(6, 2, 2027) === '1/1/2027' && al(20, 1, 1999) === '4/12/1998' && al(22, 3, 2023) === '1/2/2023n', 'âm lịch');
  const kl = (d, b) => (kimLau(new Date(d + 'T00:00'), b) || {}).kl;
  console.assert(kl('2027-11-20', '1999-01-20') === 'Kim Lâu Thê' && !kl('2027-01-20', '1999-01-20') && !kl('2028-11-20', '1999-01-20') && kimLau(new Date(), '') === null, 'kim lâu');
  console.assert(yearName(2027) === 'Đinh Mùi' && dayName(jdn(1, 1, 2000)) === 'Mậu Ngọ', 'can chi');
  const keep = D; D = { CaiDat: [{ key: 'ngan_sach', value: 100 }, { key: 'mam_gai', value: 6 }], SoMung: [],
    ChiPhi: [{ du_kien: 50, thuc_chi: '', da_tra: 20, ben_chi: 'Chưa chi' }, { du_kien: 30, thuc_chi: 40, da_tra: 40, ben_chi: 'Bố mẹ lo' }, { du_kien: 10, thuc_chi: 12, da_tra: 0, ben_chi: 'Đã cọc' }],
    Khach: [{ ben: 'Nhà gái', so_nguoi: 4, xac_nhan: 'Chắc chắn' }, { ben: 'Nhà gái', so_nguoi: 3, xac_nhan: 'Không đi' }, { ben: 'Nhà gái', so_nguoi: 3, xac_nhan: 'Dự kiến', hinh_thuc: 'Mời thiệp' }] };
  const m = money(), g = guests('Nhà gái');
  console.assert(m.con === 30 + 0 + 12 && m.bm === 40 && m.vcDk === 60 && m.vcTc === 12 && m.vcEst === 62 && m.left === 38, 'money', m);
  console.assert(g.people === 7 && g.tables === 2 && g.cards === 1, 'guests', g);
  console.assert(driveId('https://lh3.googleusercontent.com/d/abc_123-X') === 'abc_123-X', 'driveId lh3');
  console.assert(driveId('https://drive.google.com/file/d/xyz987/view') === 'xyz987', 'driveId file');
  console.assert(imgThumb('https://lh3.googleusercontent.com/d/abc_123') === 'https://lh3.googleusercontent.com/d/abc_123=w480', 'imgThumb');
  console.assert(safeUrl('javascript:alert(1)') === '' && safeUrl('fb.com/shophoa') === 'https://fb.com/shophoa', 'safeUrl');
  console.assert(parseLinks('fb.com/abc\nhttps://maps.app.goo.gl/xyz').map(x => x.label).join(',') === 'Facebook,Maps', 'parseLinks');
  console.assert(isLightHex('#FAF7F2') === true && isLightHex('#3D2C28') === false, 'isLightHex');
  console.assert(songPlayUrl({ ten_bai: 'Ngày Đầu Tiên', ca_si: 'Đức Phúc', link: '' }).includes('youtube.com/results'), 'songPlayUrl fallback');
  console.assert(songPlayUrl({ ten_bai: 'Test', link: 'youtu.be/abc' }) === 'https://youtu.be/abc', 'songPlayUrl direct');
  console.assert(getPalette().colors.length === 4, 'getPalette default');
  console.assert(mixHex('#000000', '#FFFFFF', 0.5) === '#808080', 'mixHex');
  console.assert(colorNameEn('#FAF7F2') === 'ivory cream' && colorNameEn('#6B7F5E').includes('green'), 'colorNameEn');
  console.assert(pinterestUrlForPalette(PALETTE_PRESETS[1]).includes('pinterest.com/search/pins/?q='), 'pinterestUrl');
  console.assert(typeof drawPalSceneCanvas === 'function' && Object.keys(PAL_TPLS).length === 4 && PAL_TPLS.stage.length === 4 && PAL_TPLS.table.length === 3 && PAL_TPLS.invite.length === 3 && PAL_TPLS.dress.length === 3, 'drawPalSceneCanvas & PAL_TPLS');
  console.assert(typeof PWA === 'object' && typeof renderInstallGate === 'function', 'PWA install gate');
  console.assert(getTimeSlotLetter(new Date(2027, 4, 10, 8, 15)).slot === 'morning', 'mail morning');
  console.assert(getTimeSlotLetter(new Date(2027, 4, 10, 12, 30)).slot === 'noon', 'mail noon');
  console.assert(getTimeSlotLetter(new Date(2027, 4, 10, 15, 0)).slot === 'afternoon', 'mail afternoon');
  console.assert(getTimeSlotLetter(new Date(2027, 4, 10, 20, 0)).slot === 'evening', 'mail evening');
  console.assert(getTimeSlotLetter(new Date(2027, 4, 10, 23, 30)).slot === 'night', 'mail night');
  console.assert(getSpecialOccasionLetter(new Date(2027, 1, 14, 10, 0))?.id === 'rt-val-2027', 'mail valentine');
  console.assert(getSpecialOccasionLetter(new Date(2027, 2, 8, 10, 0))?.id === 'rt-83-2027', 'mail 8/3');
  D.CaiDat.push({ key: 'sinh_co_dau', value: '1999-05-12' }, { key: 'ngay_cuoi', value: '2027-11-20' });
  console.assert(getSpecialOccasionLetter(new Date(2027, 4, 12, 9, 0))?.id === 'rt-bd-2027', 'mail bride birthday');
  console.assert(getSpecialOccasionLetter(new Date(2027, 10, 19, 21, 0))?.id === 'rt-wd-1', 'mail wedding eve');
  console.assert(capsuleStatus({ unlockMode: 'wedding' }, new Date(2027, 10, 10)).locked === true, 'capsule locked');
  console.assert(capsuleStatus({ unlockMode: 'wedding' }, new Date(2027, 10, 20)).locked === false, 'capsule unlocked');
  console.assert(brideJourneyStage(0).img === 'heart' && brideJourneyStage(50).img === 'bouquet' && brideJourneyStage(95).img === 'ring', 'brideJourneyStage');
  console.assert(homeMascotMood(new Date(2027, 4, 10, 23, 0), 100, 0) === 'sleep' && homeMascotMood(new Date(2027, 4, 10, 10, 0), 100, 2) === 'alert' && homeMascotMood(new Date(2027, 4, 10, 10, 0), null, 0) === 'think', 'homeMascotMood');
  console.assert(GATE_QUEST_STEPS.length === 3 && _hk('03062017') === GATE_QUEST_STEPS[1].hash && _hk('17032024') === GATE_QUEST_STEPS[2].hash && GATE_QUEST_STEPS[2].promptTag === 'Chồng hỏi vợ câu cuối', 'bride 3-step quest');
  D = keep; console.log('self-test xong');
}

