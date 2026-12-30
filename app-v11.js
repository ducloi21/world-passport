/* ==================== WORLD PASSPORT v1.1 ==================== */
(function () {
  'use strict';

  const APP_PUBLIC_URL = 'https://ducloi21.github.io/world-passport/';

  // 0. v1.1 Safety Patches: remove default 112/911 fallback & remove hardcoded 6-month passport rule
  const UNVERIFIED_EMG_MSG = 'Chưa lưu số xác minh — vui lòng tra cứu số hỗ trợ địa phương chính thức';
  if (typeof EMERGENCY_NUMS === 'object' && EMERGENCY_NUMS) {
    window.getEmergencyText = function (destId) {
      if (EMERGENCY_NUMS[destId]) return EMERGENCY_NUMS[destId];
      return UNVERIFIED_EMG_MSG;
    };
  }
  if (typeof CHECKLIST_TEMPLATES === 'object' && CHECKLIST_TEMPLATES) {
    const checklistOverrides = {
      th: 'Kiểm tra thời hạn hộ chiếu theo quy định nhập cảnh Thái Lan với quốc tịch của bạn (một số trường hợp yêu cầu từ 6 tháng, rà soát 12/2026)',
      sg: 'Kiểm tra thời hạn hộ chiếu theo quy định nhập cảnh Singapore với quốc tịch của bạn (rà soát 12/2026)',
      my: 'Kiểm tra thời hạn hộ chiếu theo quy định nhập cảnh Malaysia với quốc tịch của bạn (rà soát 12/2026)',
      id: 'Kiểm tra thời hạn hộ chiếu theo quy định nhập cảnh Indonesia với quốc tịch của bạn (rà soát 12/2026)',
      kh: 'Kiểm tra thời hạn hộ chiếu theo quy định nhập cảnh Campuchia với quốc tịch của bạn (rà soát 12/2026)',
      la: 'Kiểm tra thời hạn hộ chiếu theo quy định nhập cảnh Lào với quốc tịch của bạn (rà soát 12/2026)'
    };
    Object.keys(checklistOverrides).forEach((k) => {
      if (CHECKLIST_TEMPLATES[k] && Array.isArray(CHECKLIST_TEMPLATES[k].docs) && CHECKLIST_TEMPLATES[k].docs.length > 0) {
        if (CHECKLIST_TEMPLATES[k].docs[0].includes('trên 6 tháng')) {
          CHECKLIST_TEMPLATES[k].docs[0] = checklistOverrides[k];
        }
      }
    });
  }
  if (typeof renderRescueCard === 'function') {
    try { renderRescueCard(); } catch (e) {}
  }
  if (typeof renderChecklist === 'function') {
    try { renderChecklist(); } catch (e) {}
  }

  // 1. Register Service Worker (PWA Offline v1.1)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
    });
  }

  // 2. Nationality selector (Tab Trước bay)
  const natSel = document.getElementById('selectNationality');
  if (natSel) {
    natSel.value = state.nationality || 'VN';
    natSel.addEventListener('change', (e) => {
      state.nationality = e.target.value || 'VN';
      saveState();
      if (typeof renderCountryGrid === 'function') renderCountryGrid();
      if (typeof renderTripStatus === 'function') renderTripStatus();
      showToast(state.nationality === 'VN'
        ? 'Đã chọn quốc tịch Việt Nam (nhãn tham khảo 12/2026)'
        : 'Đã đổi quốc tịch — không áp quy định cứng của hộ chiếu Việt Nam');
    });
  }

  // 3. JSON Backup & Restore (Tab Khám phá)
  const btnExportBackup = document.getElementById('btnExportBackup');
  const inputImportBackup = document.getElementById('inputImportBackup');

  if (btnExportBackup) {
    btnExportBackup.addEventListener('click', () => {
      try {
        const payload = {
          app: 'world-passport',
          schemaVersion: '1.1',
          exportedAt: new Date().toISOString(),
          data: state
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const dateStr = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = `world-passport-backup-${dateStr}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        showToast('Đã xuất file sao lưu JSON thành công');
      } catch (err) {
        showToast('Không thể xuất file sao lưu — vui lòng thử lại');
      }
    });
  }

  if (inputImportBackup) {
    inputImportBackup.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          const candidate = parsed && parsed.app === 'world-passport' && parsed.data && typeof parsed.data === 'object'
            ? parsed.data
            : (parsed && typeof parsed === 'object' && parsed.countries && typeof parsed.countries === 'object' ? parsed : null);

          if (!candidate || typeof candidate !== 'object') {
            throw new Error('INVALID_SCHEMA');
          }

          state = {
            appLang: candidate.appLang || 'vi',
            activeTab: candidate.activeTab || 'map',
            watermarkOn: typeof candidate.watermarkOn === 'boolean' ? candidate.watermarkOn : true,
            travelerName: candidate.travelerName || 'Traveler',
            nationality: candidate.nationality || 'VN',
            onboarded: true,
            includeAppLink: typeof candidate.includeAppLink === 'boolean' ? candidate.includeAppLink : false,
            storyFooter: typeof candidate.storyFooter === 'string' && candidate.storyFooter.trim()
              ? candidate.storyFooter.trim()
              : DEFAULT_STORY_FOOTER,
            countries: candidate.countries && typeof candidate.countries === 'object' ? candidate.countries : {},
            visitedDates: candidate.visitedDates && typeof candidate.visitedDates === 'object' ? candidate.visitedDates : {},
            rescueByCountry: candidate.rescueByCountry && typeof candidate.rescueByCountry === 'object' ? candidate.rescueByCountry : {},
            stampMemories: candidate.stampMemories && typeof candidate.stampMemories === 'object' ? candidate.stampMemories : {},
            timeCapsule: candidate.timeCapsule && typeof candidate.timeCapsule === 'object' ? candidate.timeCapsule : null,
            savedPhrases: Array.isArray(candidate.savedPhrases) ? candidate.savedPhrases : [],
            activeLang: candidate.activeLang || 'zh',
            trip: {
              destId: candidate.trip?.destId || '156',
              departDate: candidate.trip?.departDate || '',
              passportExp: candidate.trip?.passportExp || ''
            },
            checklistsByCountry: candidate.checklistsByCountry && typeof candidate.checklistsByCountry === 'object'
              ? candidate.checklistsByCountry
              : {}
          };
          saveState();
          if (natSel) natSel.value = state.nationality;
          if (typeof applyI18n === 'function') applyI18n();
          if (typeof renderHeroStatsAndRanks === 'function') renderHeroStatsAndRanks();
          if (typeof renderCountryGrid === 'function') renderCountryGrid();
          if (typeof renderTripStatus === 'function') renderTripStatus();
          if (typeof renderChecklist === 'function') renderChecklist();
          if (typeof renderRescueCard === 'function') renderRescueCard();
          if (typeof renderTimeCapsule === 'function') renderTimeCapsule();
          if (typeof drawGlobe === 'function') drawGlobe();
          const nCount = Object.values(state.countries).filter((c) => c && c.status === 'visited').length;
          showToast(`Khôi phục thành công (${nCount} quốc gia đã đi)`);
        } catch (err) {
          showToast('File sao lưu không hợp lệ — hãy chọn đúng file .json của World Passport');
        } finally {
          inputImportBackup.value = '';
        }
      };
      reader.readAsText(file);
    });
  }

  // 4. Onboarding 10 seconds
  const ONB_COUNTRIES = [
    { id: '704', flag: '🇻🇳', name: 'Việt Nam' },
    { id: '156', flag: '🇨🇳', name: 'Trung Quốc' },
    { id: '392', flag: '🇯🇵', name: 'Nhật Bản' },
    { id: '410', flag: '🇰🇷', name: 'Hàn Quốc' },
    { id: '764', flag: '🇹🇭', name: 'Thái Lan' },
    { id: '702', flag: '🇸🇬', name: 'Singapore' },
    { id: '458', flag: '🇲🇾', name: 'Malaysia' },
    { id: '158', flag: '🇹🇼', name: 'Đài Loan' },
    { id: '250', flag: '🇫🇷', name: 'Pháp' },
    { id: '840', flag: '🇺🇸', name: 'Mỹ' },
    { id: '036', flag: '🇦🇺', name: 'Úc' },
    { id: '826', flag: '🇬🇧', name: 'Anh' }
  ];
  const onbSelected = new Set();
  const onbModal = document.getElementById('onboardingModal');
  const onbGrid = document.getElementById('onbFlagGrid');
  const onbDoneBtn = document.getElementById('onbDoneBtn');
  const onbSkipBtn = document.getElementById('onbSkipBtn');

  function renderOnboardingGrid() {
    if (!onbGrid) return;
    onbGrid.innerHTML = ONB_COUNTRIES.map((c) => `
      <button type="button" class="onb-flag-btn${onbSelected.has(c.id) ? ' selected' : ''}" data-onb-id="${c.id}">
        <span class="onb-flag-emoji">${c.flag}</span>
        <span class="onb-flag-name">${c.name}</span>
      </button>
    `).join('');
    onbGrid.querySelectorAll('.onb-flag-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.onbId;
        if (onbSelected.has(cid)) onbSelected.delete(cid);
        else onbSelected.add(cid);
        btn.classList.toggle('selected');
        if (onbDoneBtn) {
          onbDoneBtn.textContent = onbSelected.size > 0
            ? `Hoàn tất (${onbSelected.size} nước) & Mở quả cầu`
            : 'Hoàn tất & Mở quả cầu';
        }
      });
    });
  }

  function finishOnboarding(skipped) {
    state.onboarded = true;
    if (!skipped && onbSelected.size > 0) {
      const yr = String(new Date().getFullYear());
      onbSelected.forEach((cid) => {
        if (!state.countries[cid]) {
          state.countries[cid] = { status: 'visited', note: '', regions: {}, customRegions: [] };
        } else {
          state.countries[cid].status = 'visited';
        }
        if (!state.visitedDates[cid]) state.visitedDates[cid] = { year: yr, month: '' };
      });
    }
    saveState();
    if (onbModal) onbModal.classList.remove('open');
    if (typeof renderHeroStatsAndRanks === 'function') renderHeroStatsAndRanks();
    if (typeof renderCountryGrid === 'function') renderCountryGrid();
    if (typeof drawGlobe === 'function') drawGlobe();

    if (!skipped && onbSelected.size > 0) {
      const rankEl = document.getElementById('heroRankTitle');
      const rankText = rankEl ? rankEl.textContent : '';
      showToast(`Đã thắp sáng ${onbSelected.size} quốc gia · Huy hiệu: ${rankText}`);
    }
  }

  if (onbDoneBtn) onbDoneBtn.addEventListener('click', () => finishOnboarding(false));
  if (onbSkipBtn) onbSkipBtn.addEventListener('click', () => finishOnboarding(true));

  const hasAnyMarked = Object.values(state.countries || {}).some((c) => c && (c.status === 'visited' || c.status === 'want'));
  if (!state.onboarded && !hasAnyMarked && onbModal) {
    renderOnboardingGrid();
    onbModal.classList.add('open');
  }

  // 5. Unified 1-door "Xuất & Chia sẻ" Share Hub + Optional App Link/QR footer
  const shareHubModal = document.getElementById('shareHubModal');
  const shareHubImg = document.getElementById('shareHubPreviewImg');
  const shareHubEmpty = document.getElementById('shareHubEmpty');
  const shareHubDownload = document.getElementById('shareHubDownload');
  const shareHubShareBtn = document.getElementById('shareHubShareBtn');
  const shareHubQrToggle = document.getElementById('shareHubQrToggle');
  const shareHubClose = document.getElementById('shareHubClose');
  const shareHubCloseBtn = document.getElementById('shareHubCloseBtn');
  const shareHubOpenBtn = document.getElementById('btnOpenShareHub');
  const shareHubOpenToolBtn = document.getElementById('shareHubOpenToolBtn');

  let activeShareTab = 'story';
  let activeShareDataUrl = '';
  let activeShareFilename = 'world-passport-story-9x16.png';

  function drawDeterministicMiniMatrix(ctx, x, y, size, seedStr) {
    const cells = 7;
    const step = size / cells;
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    ctx.fillStyle = '#0b0f19';
    ctx.fillRect(x, y, size, size);
    ctx.fillStyle = '#f3d98b';
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const isCorner = (r < 2 && c < 2) || (r < 2 && c >= cells - 2) || (r >= cells - 2 && c < 2);
        const bit = ((h >>> ((r * cells + c) % 31)) & 1) === 1;
        if (isCorner || bit) {
          ctx.fillRect(x + c * step + 1, y + r * step + 1, step - 2, step - 2);
        }
      }
    }
  }

  function applyAppLinkFooter(sourceDataUrl, cb) {
    if (!sourceDataUrl || !state.includeAppLink) {
      cb(sourceDataUrl);
      return;
    }
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width;
      c.height = img.height;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);

      // Subtle neutral badge at bottom (never Zalo/phone)
      const bw = Math.min(c.width - 120, 620);
      const bh = 74;
      const bx = (c.width - bw) / 2;
      const by = c.height - 96;

      ctx.save();
      ctx.fillStyle = 'rgba(11, 15, 25, 0.9)';
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.65)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 18);
      ctx.fill();
      ctx.stroke();

      drawDeterministicMiniMatrix(ctx, bx + 14, by + 11, 52, APP_PUBLIC_URL);

      ctx.fillStyle = '#f3d98b';
      ctx.font = '700 21px -apple-system, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('WORLD PASSPORT · MỞ BẢN ĐỒ 3D', bx + 80, by + 33);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 18px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText('ducloi21.github.io/world-passport', bx + 80, by + 58);
      ctx.restore();

      cb(c.toDataURL('image/png'));
    };
    img.onerror = () => cb(sourceDataUrl);
    img.src = sourceDataUrl;
  }

  function refreshShareHubTab(tab) {
    activeShareTab = tab;
    document.querySelectorAll('.share-tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.shareTab === tab);
    });
    if (!shareHubImg || !shareHubEmpty || !shareHubDownload || !shareHubOpenToolBtn) return;

    let rawUrl = '';
    if (tab === 'story') {
      activeShareFilename = 'world-passport-story-9x16.png';
      if (typeof generateStoryPNG === 'function') {
        try { generateStoryPNG(); } catch (e) {}
      }
      rawUrl = document.getElementById('storyPreviewImg')?.src || '';
      shareHubOpenToolBtn.style.display = 'inline-flex';
      shareHubOpenToolBtn.textContent = 'Sửa tên / chân ảnh';
    } else if (tab === 'receipt') {
      activeShareFilename = 'memory-receipt-9x16.png';
      if (typeof generateReceiptPNG === 'function') {
        try { generateReceiptPNG(); } catch (e) {}
      }
      rawUrl = document.getElementById('receiptPreviewImg')?.src || '';
      shareHubOpenToolBtn.style.display = 'none';
    } else if (tab === 'stamps') {
      activeShareFilename = 'world-passport-stamps-9x16.png';
      if (typeof generateStampPNG === 'function') {
        try { generateStampPNG(); } catch (e) {}
      }
      rawUrl = document.getElementById('stampPreviewImg')?.src || '';
      shareHubOpenToolBtn.style.display = 'inline-flex';
      shareHubOpenToolBtn.textContent = 'Sửa tem & kỷ niệm';
    } else if (tab === 'duel') {
      activeShareFilename = 'world-passport-duel-9x16.png';
      rawUrl = document.getElementById('duelPreviewImg')?.src || '';
      shareHubOpenToolBtn.style.display = 'inline-flex';
      shareHubOpenToolBtn.textContent = 'Dán mã bạn bè để so sánh';
    }

    if (!rawUrl || !rawUrl.startsWith('data:image')) {
      shareHubImg.style.display = 'none';
      shareHubEmpty.style.display = 'block';
      shareHubEmpty.textContent = tab === 'duel'
        ? 'Hãy bấm "Dán mã bạn bè để so sánh" để tạo thẻ Duel Card 9:16 trước.'
        : 'Chưa có đủ dữ liệu để tạo ảnh này — hãy đánh dấu ít nhất 1 quốc gia đã đi nhé.';
      activeShareDataUrl = '';
      shareHubDownload.style.display = 'none';
      if (shareHubShareBtn) shareHubShareBtn.disabled = true;
      return;
    }

    applyAppLinkFooter(rawUrl, (finalUrl) => {
      activeShareDataUrl = finalUrl;
      shareHubEmpty.style.display = 'none';
      shareHubImg.style.display = 'block';
      shareHubImg.src = finalUrl;
      shareHubDownload.href = finalUrl;
      shareHubDownload.download = activeShareFilename;
      shareHubDownload.style.display = 'inline-flex';
      if (shareHubShareBtn) shareHubShareBtn.disabled = false;
    });
  }

  function openShareHub(defaultTab) {
    if (!shareHubModal) return;
    if (shareHubQrToggle) shareHubQrToggle.checked = !!state.includeAppLink;
    shareHubModal.classList.add('open');
    refreshShareHubTab(defaultTab || 'story');
  }

  function closeShareHub() {
    if (shareHubModal) shareHubModal.classList.remove('open');
  }

  if (shareHubOpenBtn) shareHubOpenBtn.addEventListener('click', () => openShareHub('story'));
  if (shareHubClose) shareHubClose.addEventListener('click', closeShareHub);
  if (shareHubCloseBtn) shareHubCloseBtn.addEventListener('click', closeShareHub);
  if (shareHubModal) {
    shareHubModal.addEventListener('click', (e) => {
      if (e.target === shareHubModal) closeShareHub();
    });
  }

  document.querySelectorAll('.share-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => refreshShareHubTab(btn.dataset.shareTab));
  });

  if (shareHubQrToggle) {
    shareHubQrToggle.addEventListener('change', (e) => {
      state.includeAppLink = !!e.target.checked;
      saveState();
      refreshShareHubTab(activeShareTab);
    });
  }

  if (shareHubOpenToolBtn) {
    shareHubOpenToolBtn.addEventListener('click', () => {
      closeShareHub();
      if (activeShareTab === 'story') document.getElementById('btnStoryExport')?.click();
      else if (activeShareTab === 'stamps') document.getElementById('btnOpenStamps')?.click();
      else if (activeShareTab === 'duel') document.getElementById('btnOpenDuel')?.click();
    });
  }

  if (shareHubShareBtn) {
    shareHubShareBtn.addEventListener('click', async () => {
      if (!activeShareDataUrl) return;
      try {
        const res = await fetch(activeShareDataUrl);
        const blob = await res.blob();
        const file = new File([blob], activeShareFilename, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'Hộ Chiếu Số Thế Giới',
            text: state.includeAppLink ? APP_PUBLIC_URL : ''
          });
          return;
        }
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
      // Fallback: download PNG
      const a = document.createElement('a');
      a.href = activeShareDataUrl;
      a.download = activeShareFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Thiết bị không hỗ trợ chia sẻ trực tiếp — đã tải ảnh PNG');
    });
  }
})();
